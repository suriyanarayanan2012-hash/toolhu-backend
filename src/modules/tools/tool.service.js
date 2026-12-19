import { toolRepository } from './tool.repository.js';
export async function listTools({ page = 1, limit = 20, category } = {}) {
  const safePage = Math.max(1, Number(page) || 1),
    safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
  const [items, total] = await Promise.all([
    toolRepository.list({ page: safePage, limit: safeLimit, category }),
    toolRepository.count({ isActive: true, ...(category ? { category } : {}) }),
  ]);
  return {
    items,
    pagination: { page: safePage, limit: safeLimit, total, pages: Math.ceil(total / safeLimit) },
  };
}
