import { Router } from 'express';
import User from './user.model.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
const router = Router();
router.get('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1),
      limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const [items, total] = await Promise.all([
      User.find()
        .select('email role isActive createdAt')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      User.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  } catch (e) {
    next(e);
  }
});
export default router;
