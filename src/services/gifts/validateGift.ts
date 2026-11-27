import { isCategoryId } from '../../data/categories';
import type { CategoryWeights, Gift } from '../../types';

export interface GiftValidationResult {
  gifts: Gift[];
  errors: string[];
}

/**
 * Check raw (untrusted) gift data, e.g. from an uploaded database export.
 * Invalid entries are skipped and reported; valid ones get their category
 * weights normalised to sum to 1.
 */
export function parseGifts(raw: unknown): GiftValidationResult {
  if (!Array.isArray(raw)) return { gifts: [], errors: ['Gift data must be an array.'] };

  const gifts: Gift[] = [];
  const errors: string[] = [];
  const seenIds = new Set<string>();

  raw.forEach((item, index) => {
    const where = `Gift #${index}`;
    if (typeof item !== 'object' || item === null) {
      errors.push(`${where}: not an object.`);
      return;
    }
    const g = item as Record<string, unknown>;
    const problems: string[] = [];

    if (typeof g.id !== 'string' || !g.id) problems.push('missing "id"');
    else if (seenIds.has(g.id)) problems.push(`duplicate id "${g.id}"`);
    if (typeof g.name !== 'string' || !g.name) problems.push('missing "name"');
    if (typeof g.price !== 'number' || g.price < 0) problems.push('"price" must be a number ≥ 0');
    if (typeof g.description !== 'string') problems.push('missing "description"');
    for (const key of ['ageMin', 'ageMax'] as const) {
      if (g[key] !== undefined && (typeof g[key] !== 'number' || (g[key] as number) < 0)) problems.push(`"${key}" must be a number ≥ 0`);
    }

    const categories: CategoryWeights = {};
    let total = 0;
    if (typeof g.categories !== 'object' || g.categories === null) {
      problems.push('missing "categories"');
    } else {
      for (const [key, value] of Object.entries(g.categories as Record<string, unknown>)) {
        if (!isCategoryId(key)) problems.push(`unknown category "${key}"`);
        else if (typeof value !== 'number' || value < 0) problems.push(`category "${key}" must be a number ≥ 0`);
        else {
          categories[key] = value;
          total += value;
        }
      }
      if (total === 0) problems.push('needs at least one category weight > 0');
    }

    if (problems.length) {
      errors.push(`${where}${typeof g.id === 'string' ? ` (${g.id})` : ''}: ${problems.join(', ')}.`);
      return;
    }

    for (const key of Object.keys(categories) as (keyof CategoryWeights)[]) {
      categories[key] = (categories[key] ?? 0) / total;
    }

    seenIds.add(g.id as string);
    gifts.push({
      id: g.id as string,
      name: g.name as string,
      price: g.price as number,
      description: g.description as string,
      emoji: typeof g.emoji === 'string' ? g.emoji : undefined,
      imageUrl: typeof g.imageUrl === 'string' ? g.imageUrl : undefined,
      categories,
      ageMin: typeof g.ageMin === 'number' ? g.ageMin : undefined,
      ageMax: typeof g.ageMax === 'number' ? g.ageMax : undefined,
    });
  });

  return { gifts, errors };
}
