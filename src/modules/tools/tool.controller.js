import { z } from 'zod';
import Tool from './tool.model.js';
import { toolRepository } from './tool.repository.js';
import { listTools } from './tool.service.js';
import { listToolsQuery } from './tool.validation.js';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const toolPatchSchema = z
  .object({
    name: z.string().trim().min(1).max(200),
    slug: z.string().regex(slugPattern),
    description: z.string().trim().min(1).max(1000),
    category: z.string().regex(/^[a-f\d]{24}$/i).nullable(),
    icon: z.string().max(100),
    featured: z.boolean(),
    isActive: z.boolean(),
    sortOrder: z.coerce.number().int(),
    seo: z.object({
      title: z.string().max(200).optional(),
      description: z.string().max(500).optional(),
      canonical: z.string().max(500).optional(),
      ogImage: z.string().max(500).optional(),
      noIndex: z.boolean().optional(),
    }),
  })
  .partial();
export async function getTools(req, res, next) {
  try {
    const query = listToolsQuery.parse(req.query);
    res.json({ success: true, data: await listTools(query) });
  } catch (e) {
    next(e);
  }
}
export async function getTool(req, res, next) {
  try {
    const item = await toolRepository.findBySlug(req.params.slug);
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Tool not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
export async function createTool(req, res, next) {
  try {
    const body = req.body;
    if (!body.name?.trim() || !slugPattern.test(body.slug || '') || !body.description?.trim())
      return res.status(400).json({
        success: false,
        error: { message: 'Name, valid slug and description are required.' },
      });
    const item = await Tool.create({
      name: body.name,
      slug: body.slug,
      description: body.description,
      category: body.category || undefined,
      icon: typeof body.icon === 'string' ? body.icon : undefined,
      featured: Boolean(body.featured),
      seo: body.seo || {},
      isActive: body.isActive !== false,
      sortOrder: Number(body.sortOrder) || 0,
    });
    res.status(201).json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
export async function updateTool(req, res, next) {
  try {
    const updates = toolPatchSchema.parse(req.body || {});
    if (Object.keys(updates).length === 0)
      return res
        .status(400)
        .json({ success: false, error: { message: 'Provide at least one field to update.' } });
    const item = await Tool.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Tool not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
export async function removeTool(req, res, next) {
  try {
    const item = await Tool.findByIdAndUpdate(
      req.params.id,
      { $set: { isActive: false } },
      { new: true },
    );
    if (!item)
      return res.status(404).json({ success: false, error: { message: 'Tool not found.' } });
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
}
