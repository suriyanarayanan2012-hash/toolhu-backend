import { Router } from 'express';
import { z } from 'zod';
import ToolAnalytics from './tool-analytics.model.js';
import Tool from '../tools/tool.model.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
const router = Router();
const eventSchema = z.object({
  toolSlug: z.string().regex(/^[a-z0-9-]{1,100}$/),
  event: z.enum(['view', 'use']),
});
router.post('/', async (req, res, next) => {
  try {
    const parsed = eventSchema.safeParse(req.body);
    if (!parsed.success)
      return res
        .status(400)
        .json({ success: false, error: { message: 'Invalid analytics event.' } });
    const exists = await Tool.exists({ slug: parsed.data.toolSlug, isActive: true });
    if (!exists)
      return res.status(404).json({ success: false, error: { message: 'Tool not found.' } });
    const day = new Date();
    day.setUTCHours(0, 0, 0, 0);
    await ToolAnalytics.updateOne(
      { ...parsed.data, day },
      { $inc: { count: 1 } },
      { upsert: true },
    );
    res.status(202).json({ success: true, data: { recorded: true } });
  } catch (e) {
    next(e);
  }
});
router.get('/', requireAuth, requireRole('admin'), async (_req, res, next) => {
  try {
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 30);
    const items = await ToolAnalytics.aggregate([
      { $match: { day: { $gte: since } } },
      { $group: { _id: { toolSlug: '$toolSlug', event: '$event' }, count: { $sum: '$count' } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, data: items });
  } catch (e) {
    next(e);
  }
});
export default router;
