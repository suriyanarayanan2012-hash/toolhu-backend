import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import multer from 'multer';
import sharp from 'sharp';
import rateLimit from 'express-rate-limit';

const require = createRequire(import.meta.url);
const archiver = require('archiver');

const router = Router();
const TEMP_DIR = path.join(os.tmpdir(), 'dailytools-uploads');
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
  'image/tiff',
]);
const FORMAT_EXT = { jpeg: 'jpg', jpg: 'jpg', png: 'png', webp: 'webp', avif: 'avif' };

await fs.mkdir(TEMP_DIR, { recursive: true });

async function cleanupFiles(files = []) {
  await Promise.all(
    files
      .filter((f) => f?.path)
      .map((f) => fs.unlink(f.path).catch(() => {})),
  );
}

async function sweepStaleTempFiles() {
  try {
    const entries = await fs.readdir(TEMP_DIR);
    const cutoff = Date.now() - 15 * 60 * 1000;
    await Promise.all(
      entries.map(async (name) => {
        const full = path.join(TEMP_DIR, name);
        const stat = await fs.stat(full).catch(() => null);
        if (stat && stat.mtimeMs < cutoff) await fs.unlink(full).catch(() => {});
      }),
    );
  } catch {
    // ignore cleanup errors
  }
}

sweepStaleTempFiles();
const sweepTimer = setInterval(sweepStaleTempFiles, 10 * 60 * 1000);
sweepTimer.unref?.();

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, TEMP_DIR),
    filename: (_req, _file, cb) => cb(null, `${crypto.randomUUID()}.tmp`),
  }),
  limits: { fileSize: MAX_FILE_BYTES, files: 20 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(Object.assign(new Error('Unsupported image type.'), { status: 400 }));
    }
    cb(null, true);
  },
});

const imageLimiter = rateLimit({
  windowMs: 60_000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: 'Too many image requests. Please wait a minute.' } },
});

function parsePositiveInt(val, min, max) {
  if (val === undefined || val === null || val === '') return undefined;
  const n = Number(val);
  if (!Number.isFinite(n) || n < min || n > max) return undefined;
  return Math.round(n);
}

function resolveFormat(requested, originalFormat) {
  const clean = String(requested || '').toLowerCase();
  if (clean === 'jpg' || clean === 'jpeg') return 'jpeg';
  if (clean === 'png' || clean === 'webp' || clean === 'avif') return clean;
  return originalFormat === 'png' ? 'webp' : 'jpeg';
}

async function transformBuffer(filePath, { quality, width, height, fit, format }) {
  const meta = await sharp(filePath).metadata();
  if (!meta.width || !meta.height) {
    throw Object.assign(new Error('Invalid or corrupted image file.'), { status: 400 });
  }
  const targetFormat = resolveFormat(format, meta.format);
  const q = parsePositiveInt(quality, 1, 100) ?? 80;
  const w = parsePositiveInt(width, 1, 10000);
  const h = parsePositiveInt(height, 1, 10000);

  let pipeline = sharp(filePath).rotate();
  if (w || h) {
    pipeline = pipeline.resize(w || null, h || null, {
      fit: fit === 'fill' ? 'fill' : 'inside',
      withoutEnlargement: fit !== 'fill',
    });
  }
  if (targetFormat === 'jpeg') {
    pipeline = pipeline.flatten({ background: '#ffffff' }).jpeg({ quality: q, mozjpeg: true });
  } else if (targetFormat === 'png') {
    pipeline = pipeline.png({ compressionLevel: 9, palette: q < 95 });
  } else if (targetFormat === 'avif') {
    pipeline = pipeline.avif({ quality: q });
  } else {
    pipeline = pipeline.webp({ quality: q });
  }

  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
  return { data, info, targetFormat };
}

router.use(imageLimiter);

router.post('/process', upload.single('file'), async (req, res, next) => {
  const files = req.file ? [req.file] : [];
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: { message: 'Choose an image file.' } });
    }
    const { data, info, targetFormat } = await transformBuffer(req.file.path, req.body || {});
    const ext = FORMAT_EXT[targetFormat] || 'jpg';
    const base = path.basename(req.file.originalname || 'image', path.extname(req.file.originalname || ''));
    const safeName = base.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60) || 'image';

    res.set({
      'Content-Type': `image/${targetFormat === 'jpg' ? 'jpeg' : targetFormat}`,
      'Content-Disposition': `attachment; filename="processed-${safeName}.${ext}"`,
      'X-Original-Size': String(req.file.size),
      'X-Output-Size': String(data.length),
      'X-Output-Width': String(info.width),
      'X-Output-Height': String(info.height),
      'Access-Control-Expose-Headers':
        'X-Original-Size, X-Output-Size, X-Output-Width, X-Output-Height, Content-Disposition',
    });
    res.send(data);
  } catch (err) {
    next(err);
  } finally {
    await cleanupFiles(files);
  }
});

router.post('/batch', upload.array('files', 20), async (req, res, next) => {
  const files = Array.isArray(req.files) ? req.files : [];
  try {
    if (files.length === 0) {
      return res
        .status(400)
        .json({ success: false, error: { message: 'Choose one or more image files.' } });
    }

    const usedNames = new Set();
    const processed = [];
    let originalTotal = 0;
    let outputTotal = 0;

    for (const file of files) {
      originalTotal += file.size;
      const { data, targetFormat } = await transformBuffer(file.path, req.body || {});
      outputTotal += data.length;
      const ext = FORMAT_EXT[targetFormat] || 'jpg';
      const base = path.basename(file.originalname || 'image', path.extname(file.originalname || ''));
      const safeBase = base.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60) || 'image';
      let name = `compressed-${safeBase}.${ext}`;
      let i = 1;
      while (usedNames.has(name)) name = `compressed-${safeBase}-${i++}.${ext}`;
      usedNames.add(name);
      processed.push({ name, data });
    }

    res.set({
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="dailytools-images.zip"',
      'X-Original-Size': String(originalTotal),
      'X-Output-Size': String(outputTotal),
      'X-Processed-Count': String(processed.length),
      'Access-Control-Expose-Headers':
        'X-Original-Size, X-Output-Size, X-Processed-Count, Content-Disposition',
    });

    const archive = archiver('zip', { zlib: { level: 6 } });
    archive.on('error', next);
    archive.pipe(res);
    for (const item of processed) archive.append(item.data, { name: item.name });
    await archive.finalize();
  } catch (err) {
    next(err);
  } finally {
    await cleanupFiles(files);
  }
});

export default router;
