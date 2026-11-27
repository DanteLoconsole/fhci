import type { Category, CategoryId } from '../types';

/** Order here = order in legends, bars and the donut chart. */
export const categories: Category[] = [
  { id: 'active', label: 'Buiten', color: '#3d8b7d' },
  { id: 'creative', label: 'Creatief', color: '#c8553d' },
  { id: 'tech', label: 'Tech', color: '#363b8f' },
  { id: 'reading', label: 'Lezen', color: '#8a8f3a' },
  { id: 'music', label: 'Muziek', color: '#9c4f7c' },
  { id: 'cozy', label: 'Gezellig', color: '#e0b04f' },
];

export const categoryIds: CategoryId[] = categories.map((c) => c.id);

export const categoryById: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export function isCategoryId(value: string): value is CategoryId {
  return (categoryIds as string[]).includes(value);
}
