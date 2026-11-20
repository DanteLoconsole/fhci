import type { Category, CategoryId } from '../types';

/** Order here = order in legends, bars and the donut chart. */
export const categories: Category[] = [
  { id: 'active', label: 'Outdoors', color: '#2f9e44' },
  { id: 'creative', label: 'Creative', color: '#e8590c' },
  { id: 'tech', label: 'Tech', color: '#1c7ed6' },
  { id: 'reading', label: 'Reading', color: '#7048e8' },
  { id: 'music', label: 'Music', color: '#d6336c' },
  { id: 'cozy', label: 'Cozy', color: '#f59f00' },
];

export const categoryIds: CategoryId[] = categories.map((c) => c.id);

export const categoryById: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export function isCategoryId(value: string): value is CategoryId {
  return (categoryIds as string[]).includes(value);
}
