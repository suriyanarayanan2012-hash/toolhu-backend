import Tool from './tool.model.js';
export const toolRepository = {
  list: ({ page = 1, limit = 20, category } = {}) => {
    const filter = { isActive: true };
    if (category) filter.category = category;
    return Tool.find(filter)
      .sort({ sortOrder: 1, name: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
  },
  count: (filter) => Tool.countDocuments(filter),
  findBySlug: (slug) => Tool.findOne({ slug, isActive: true }).lean(),
};
