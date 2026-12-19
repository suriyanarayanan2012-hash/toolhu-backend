import { Router } from 'express';
import { z } from 'zod';
import Feedback from './feedback.model.js';
import AuditLog from '../admin/audit-log.model.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
const router = Router();
const schema = z.object({
  toolSlug: z.string().max(100).optional(),
  email: z.email().max(254).optional(),
  message: z.string().trim().min(5).max(2000),
  rating: z.number().int().min(1).max(5).optional(),
});
router.post('/', async (req, res, next) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({
        success: false,
        error: { message: 'Enter feedback between 5 and 2,000 characters.' },
      });
    const item = await Feedback.create(parsed.data);
    res.status(201).json({ success: true, data: { id: item.id, received: true } });
  } catch (e) {
    next(e);
  }
});
router.get('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1),
      limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const [items, total] = await Promise.all([
      Feedback.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Feedback.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  } catch (e) {
    next(e);
  }
});
router.patch('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const status = req.body?.status;
    if (!['new', 'reviewed', 'resolved'].includes(status))
      return res
        .status(400)
        .json({ success: false, error: { message: 'Choose a valid feedback status.' } });
    const item = await Feedback.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Feedback not found.' } });
    AuditLog.create({
      actorEmail: req.user.sub,
      action: 'PATCH',
      targetType: 'feedback',
      targetId: String(item._id),
      metadata: { status },
    }).catch((error) => console.error('Could not save audit event:', error.message));
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});
export default router;
