import { Router } from 'express';
import Article from './article.model.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1),
      limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const filter = { status: 'published' };
    const [items, total] = await Promise.all([
      Article.find(filter)
        .select('title slug category excerpt seo publishedAt')
        .sort({ publishedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Article.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  } catch (e) {
    next(e);
  }
});
router.get('/:slug', async (req, res, next) => {
  try {
    const item = await Article.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Article not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
export default router;
