import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { createTool, updateTool, removeTool } from '../tools/tool.controller.js';
import { createCategory, updateCategory } from '../categories/category.controller.js';
import Tool from '../tools/tool.model.js';
import Category from '../categories/category.model.js';
import Article from '../articles/article.model.js';
import Feedback from '../feedback/feedback.model.js';
import ToolAnalytics from '../analytics/tool-analytics.model.js';
import AuditLog from './audit-log.model.js';
import Setting from './setting.model.js';
import { requireDatabase } from '../../middleware/database.js';
import { getRatesState, updateRatesConfig } from '../rates/rates.service.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));
router.use(requireDatabase);

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const articlePatchSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    slug: z.string().regex(slugPattern),
    category: z.string().max(100),
    featuredImage: z.string().max(500),
    relatedTools: z.array(z.string().max(100)).max(10),
    excerpt: z.string().trim().min(1).max(500),
    body: z.string().trim().min(1).max(100000),
    status: z.enum(['draft', 'published']),
    seo: z.object({
      title: z.string().max(200).optional(),
      description: z.string().max(500).optional(),
      canonical: z.string().max(500).optional(),
    }),
  })
  .partial();

export const DEFAULT_SITE_SETTINGS = {
  siteName: 'DailyTools Hub',
  description:
    'A free online tools platform with useful calculators, converters, image tools, text utilities and more.',
  contactEmail: '',
  logoUrl: '',
  faviconUrl: '/favicon.svg',
  ga4MeasurementId: '',
  searchConsoleCode: '',
  maintenanceMode: false,
  socialLinks: { youtube: '', facebook: '', x: '', pinterest: '' },
};

export const DEFAULT_SEO_SETTINGS = {
  defaultTitle: 'DailyTools Hub — Free online tools for everyday tasks',
  defaultDescription:
    'Fast, free tools for calculations, conversions, images, text and more. Private browser-based utilities with no signup required.',
  ogImage: '',
  robotsAllowIndexing: true,
  structuredDataEnabled: true,
  sitemapEnabled: true,
};

export const DEFAULT_AD_SETTINGS = {
  enabled: false,
  publisherId: '',
  placements: { banner: '', inArticle: '', sidebar: '', footer: '', result: '' },
};

router.use((req, res, next) => {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  res.on('finish', () => {
    if (res.statusCode < 400) {
      const segments = req.path.split('/').filter(Boolean);
      const targetType =
        segments[0] === 'settings' ? `settings:${segments[1] || ''}` : segments[0] || 'admin';
      const targetId = segments[1] && segments[0] !== 'settings' ? segments[1] : undefined;
      AuditLog.create({
        actorEmail: req.user.sub,
        action: req.method,
        targetType,
        targetId,
        metadata: { path: req.path },
      }).catch((error) => console.error('Could not save audit event:', error.message));
    }
  });
  next();
});

router.get('/dashboard', async (_req, res, next) => {
  try {
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 30);
    const [
      totalTools,
      publishedTools,
      featuredTools,
      totalCategories,
      totalArticles,
      publishedArticles,
      newFeedback,
      recentTools,
      topTools,
      siteSetting,
      adsSetting,
    ] = await Promise.all([
      Tool.countDocuments(),
      Tool.countDocuments({ isActive: true }),
      Tool.countDocuments({ isActive: true, featured: true }),
      Category.countDocuments(),
      Article.countDocuments(),
      Article.countDocuments({ status: 'published' }),
      Feedback.countDocuments({ status: 'new' }),
      Tool.find().sort({ createdAt: -1 }).limit(5).select('name slug isActive createdAt').lean(),
      ToolAnalytics.aggregate([
        { $match: { day: { $gte: since } } },
        { $group: { _id: '$toolSlug', count: { $sum: '$count' } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Setting.findOne({ key: 'site' }).lean(),
      Setting.findOne({ key: 'ads' }).lean(),
    ]);
    const totalEvents30d = topTools.reduce((sum, item) => sum + item.count, 0);
    res.json({
      success: true,
      data: {
        counts: {
          totalTools,
          publishedTools,
          featuredTools,
          totalCategories,
          totalArticles,
          publishedArticles,
          newFeedback,
          totalEvents30d,
        },
        recentTools,
        topTools,
        integrations: {
          ga4MeasurementId: siteSetting?.value?.ga4MeasurementId || '',
          adsEnabled: Boolean(adsSetting?.value?.enabled),
          maintenanceMode: Boolean(siteSetting?.value?.maintenanceMode),
        },
      },
    });
  } catch (e) {
    next(e);
  }
});

router.get('/tools', async (_req, res, next) => {
  try {
    res.json({ success: true, data: await Tool.find().sort({ sortOrder: 1, name: 1 }).lean() });
  } catch (e) {
    next(e);
  }
});
router.post('/tools', createTool);
router.patch('/tools/:id', updateTool);
router.delete('/tools/:id', removeTool);
router.delete('/tools/:id/permanent', async (req, res, next) => {
  try {
    const item = await Tool.findByIdAndDelete(req.params.id);
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Tool not found.' } });
    res.json({ success: true, data: { deleted: true } });
  } catch (e) {
    next(e);
  }
});

router.get('/categories', async (_req, res, next) => {
  try {
    res.json({
      success: true,
      data: await Category.find().sort({ sortOrder: 1, name: 1 }).lean(),
    });
  } catch (e) {
    next(e);
  }
});
router.post('/categories', createCategory);
router.patch('/categories/:id', updateCategory);
router.delete('/categories/:id', async (req, res, next) => {
  try {
    const item = await Category.findByIdAndDelete(req.params.id);
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Category not found.' } });
    res.json({ success: true, data: { deleted: true } });
  } catch (e) {
    next(e);
  }
});

router.get('/articles', async (_req, res, next) => {
  try {
    res.json({ success: true, data: await Article.find().sort({ updatedAt: -1 }).lean() });
  } catch (e) {
    next(e);
  }
});
router.post('/articles', async (req, res, next) => {
  try {
    const {
      title,
      slug,
      category = 'DailyTools guide',
      featuredImage = '',
      relatedTools = [],
      excerpt,
      body,
      seo = {},
    } = req.body;
    if (
      !title?.trim() ||
      !slugPattern.test(slug || '') ||
      !excerpt?.trim() ||
      !body?.trim()
    )
      return res.status(400).json({
        success: false,
        error: { message: 'Title, valid slug, excerpt and article body are required.' },
      });
    const item = await Article.create({
      title,
      slug,
      category,
      featuredImage,
      relatedTools: Array.isArray(relatedTools) ? relatedTools : [],
      excerpt,
      body,
      seo,
    });
    res.status(201).json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
router.patch('/articles/:id', async (req, res, next) => {
  try {
    const updates = articlePatchSchema.parse(req.body || {});
    if (Object.keys(updates).length === 0)
      return res
        .status(400)
        .json({ success: false, error: { message: 'Provide at least one field to update.' } });
    const item = await Article.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Article not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
router.post('/articles/:id/publish', async (req, res, next) => {
  try {
    const item = await Article.findByIdAndUpdate(
      req.params.id,
      { $set: { status: 'published', publishedAt: new Date() } },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Article not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
router.post('/articles/:id/unpublish', async (req, res, next) => {
  try {
    const item = await Article.findByIdAndUpdate(
      req.params.id,
      { $set: { status: 'draft' } },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Article not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
router.delete('/articles/:id', async (req, res, next) => {
  try {
    const item = await Article.findByIdAndDelete(req.params.id);
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Article not found.' } });
    res.json({ success: true, data: { deleted: true } });
  } catch (e) {
    next(e);
  }
});

router.get('/audit-logs', async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1),
      limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const [items, total] = await Promise.all([
      AuditLog.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      AuditLog.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  } catch (e) {
    next(e);
  }
});

router.get('/settings/site', async (_req, res, next) => {
  try {
    const setting = await Setting.findOne({ key: 'site' }).lean();
    res.json({ success: true, data: { ...DEFAULT_SITE_SETTINGS, ...(setting?.value || {}) } });
  } catch (e) {
    next(e);
  }
});

const siteSettingsSchema = z.object({
  siteName: z.string().trim().min(1).max(100),
  description: z.string().max(400),
  contactEmail: z.union([z.literal(''), z.email().max(254)]),
  logoUrl: z.string().max(500),
  faviconUrl: z.string().max(500),
  ga4MeasurementId: z
    .string()
    .max(30)
    .refine((v) => !v || /^G-[A-Z0-9]+$/i.test(v), 'Enter a valid GA4 ID (e.g. G-XXXXXXXXXX).'),
  searchConsoleCode: z.string().max(200),
  maintenanceMode: z.boolean(),
  socialLinks: z.object({
    youtube: z.string().max(300),
    facebook: z.string().max(300),
    x: z.string().max(300),
    pinterest: z.string().max(300),
  }),
});

router.put('/settings/site', async (req, res, next) => {
  try {
    const value = siteSettingsSchema.parse(req.body || {});
    const setting = await Setting.findOneAndUpdate(
      { key: 'site' },
      { $set: { value } },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({ success: true, data: setting.value });
  } catch (e) {
    next(e);
  }
});

router.get('/settings/seo', async (_req, res, next) => {
  try {
    const setting = await Setting.findOne({ key: 'seo' }).lean();
    res.json({ success: true, data: { ...DEFAULT_SEO_SETTINGS, ...(setting?.value || {}) } });
  } catch (e) {
    next(e);
  }
});

const seoSettingsSchema = z.object({
  defaultTitle: z.string().trim().min(1).max(120),
  defaultDescription: z.string().trim().min(1).max(320),
  ogImage: z.string().max(500),
  robotsAllowIndexing: z.boolean(),
  structuredDataEnabled: z.boolean(),
  sitemapEnabled: z.boolean(),
});

router.put('/settings/seo', async (req, res, next) => {
  try {
    const value = seoSettingsSchema.parse(req.body || {});
    const setting = await Setting.findOneAndUpdate(
      { key: 'seo' },
      { $set: { value } },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({ success: true, data: setting.value });
  } catch (e) {
    next(e);
  }
});

router.get('/settings/ads', async (_req, res, next) => {
  try {
    const setting = await Setting.findOne({ key: 'ads' }).lean();
    res.json({
      success: true,
      data: {
        ...DEFAULT_AD_SETTINGS,
        ...(setting?.value || {}),
        placements: {
          ...DEFAULT_AD_SETTINGS.placements,
          ...(setting?.value?.placements || {}),
        },
      },
    });
  } catch (e) {
    next(e);
  }
});

router.put('/settings/ads', async (req, res, next) => {
  try {
    const body = req.body;
    const isPlainPlacements =
      body &&
      typeof body === 'object' &&
      body.placements &&
      typeof body.placements === 'object' &&
      !Array.isArray(body.placements);
    if (
      !body ||
      typeof body.enabled !== 'boolean' ||
      (body.publisherId && !/^(ca-)?pub-[0-9]+$/.test(body.publisherId)) ||
      !isPlainPlacements ||
      Object.values(body.placements).some((x) => typeof x !== 'string' || x.length > 100)
    )
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid ad settings. Use a valid AdSense publisher ID and text placement IDs.',
        },
      });
    const value = {
      enabled: body.enabled,
      publisherId: body.publisherId || '',
      placements: {
        banner: body.placements.banner || '',
        inArticle: body.placements.inArticle || '',
        sidebar: body.placements.sidebar || '',
        footer: body.placements.footer || '',
        result: body.placements.result || '',
      },
    };
    const setting = await Setting.findOneAndUpdate(
      { key: 'ads' },
      { $set: { value } },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({ success: true, data: setting.value });
  } catch (e) {
    next(e);
  }
});

router.get('/rates', async (_req, res, next) => {
  try {
    const state = await getRatesState();
    res.json({ success: true, data: state });
  } catch (e) {
    next(e);
  }
});

router.put('/rates', async (req, res, next) => {
  try {
    const { autoSync, overrides } = req.body || {};
    if (overrides !== undefined && (typeof overrides !== 'object' || Array.isArray(overrides))) {
      return res.status(400).json({
        success: false,
        error: { message: 'Overrides must be an object mapping currency codes to numbers.' },
      });
    }
    const state = await updateRatesConfig({ autoSync, overrides });
    res.json({ success: true, data: state });
  } catch (e) {
    next(e);
  }
});

router.post('/rates/refresh', async (_req, res, next) => {
  try {
    const state = await getRatesState({ forceRefresh: true });
    res.json({ success: true, data: state });
  } catch (e) {
    next(e);
  }
});

export default router;
