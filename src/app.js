import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import authRoutes from './modules/auth/auth.routes.js';
import toolRoutes from './modules/tools/tool.routes.js';
import categoryRoutes from './modules/categories/category.routes.js';
import articleRoutes from './modules/articles/article.routes.js';
import analyticsRoutes from './modules/analytics/analytics.routes.js';
import feedbackRoutes from './modules/feedback/feedback.routes.js';
import userRoutes from './modules/users/user.routes.js';
import adminRoutes, {
  DEFAULT_AD_SETTINGS,
  DEFAULT_SEO_SETTINGS,
  DEFAULT_SITE_SETTINGS,
} from './modules/admin/admin.routes.js';
import Setting from './modules/admin/setting.model.js';
import imageRoutes from './modules/images/image.routes.js';
import ratesRoutes from './modules/rates/rates.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import mongoose from 'mongoose';
import { requireDatabase } from './middleware/database.js';
const allowedOrigins = new Set([
  env.frontendOrigin,
  env.adminOrigin,
  'https://toolhub-frontend-sigma.vercel.app',
  'https://toolhub-adminpanel.vercel.app',
]);
const app = express();
app.disable('x-powered-by');
if (env.nodeEnv === 'production') app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => callback(null, !origin || allowedOrigins.has(origin)),
    credentials: true,
  }),
);
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () =>
    console.info(`${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`),
  );
  next();
});
app.use('/api/', (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  next();
});
app.use(
  '/api/',
  rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }),
);
app.get('/health', (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({
    success: true,
    data: {
      status: connected ? 'ok' : 'degraded',
      database: connected ? 'connected' : 'disconnected',
    },
  });
});
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tools', requireDatabase, toolRoutes);
app.use('/api/v1/categories', requireDatabase, categoryRoutes);
app.use('/api/v1/articles', requireDatabase, articleRoutes);
app.use('/api/v1/analytics', requireDatabase, analyticsRoutes);
app.use(
  '/api/v1/feedback',
  rateLimit({ windowMs: 60 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false }),
  requireDatabase,
  feedbackRoutes,
);
app.use('/api/v1/users', requireDatabase, userRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/images', imageRoutes);
app.use('/api/v1/rates', ratesRoutes);
app.get('/api/v1/settings/public', async (_req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json({
      success: true,
      data: {
        site: DEFAULT_SITE_SETTINGS,
        seo: DEFAULT_SEO_SETTINGS,
        ads: DEFAULT_AD_SETTINGS,
      },
    });
  }
  try {
    const docs = await Setting.find({ key: { $in: ['site', 'seo', 'ads'] } }).lean();
    const map = Object.fromEntries(docs.map((d) => [d.key, d.value]));
    res.json({
      success: true,
      data: {
        site: { ...DEFAULT_SITE_SETTINGS, ...(map.site || {}) },
        seo: { ...DEFAULT_SEO_SETTINGS, ...(map.seo || {}) },
        ads: {
          ...DEFAULT_AD_SETTINGS,
          ...(map.ads || {}),
          placements: { ...DEFAULT_AD_SETTINGS.placements, ...(map.ads?.placements || {}) },
        },
      },
    });
  } catch {
    res.json({
      success: true,
      data: {
        site: DEFAULT_SITE_SETTINGS,
        seo: DEFAULT_SEO_SETTINGS,
        ads: DEFAULT_AD_SETTINGS,
      },
    });
  }
});
app.use(notFound);
app.use(errorHandler);
export default app;
