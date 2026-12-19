import { z } from 'zod';
import Category from './category.model.js';
const categoryPatchSchema = z
  .object({
    name: z.string().trim().min(1).max(200),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().max(1000),
    icon: z.string().max(100),
    sortOrder: z.coerce.number().int(),
    isActive: z.boolean(),
  })
  .partial();
export async function listCategories(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1),
      limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
    const filter = { isActive: true };
    const [items, total] = await Promise.all([
      Category.find(filter)
        .sort({ name: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Category.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  } catch (e) {
    next(e);
  }
}
export async function createCategory(req, res, next) {
  try {
    const { name, slug, description = '', icon = '', sortOrder = 0, isActive = true } = req.body;
    if (!name?.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || ''))
      return res
        .status(400)
        .json({ success: false, error: { message: 'A name and valid slug are required.' } });
    const item = await Category.create({
      name,
      slug,
      description,
      icon,
      sortOrder: Number(sortOrder) || 0,
      isActive: isActive !== false,
    });
    res.status(201).json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
export async function updateCategory(req, res, next) {
  try {
    const updates = categoryPatchSchema.parse(req.body || {});
    if (Object.keys(updates).length === 0)
      return res
        .status(400)
        .json({ success: false, error: { message: 'Provide at least one field to update.' } });
    const item = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Category not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
