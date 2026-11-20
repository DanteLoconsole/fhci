import { describe, expect, it } from 'vitest';
import rawGifts from '../../data/gifts.json';
import { questions } from '../../data/questions';
import { isCategoryId } from '../../data/categories';
import { parseGifts } from './validateGift';

describe('gift data (src/data/gifts.json)', () => {
  it('contains only valid gifts', () => {
    const { gifts, errors } = parseGifts(rawGifts);
    expect(errors).toEqual([]);
    expect(gifts.length).toBeGreaterThanOrEqual(3);
  });
});

describe('question data', () => {
  it('has unique ids and only known categories', () => {
    const ids = questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of questions) for (const o of q.options) for (const key of Object.keys(o.effects)) expect(isCategoryId(key)).toBe(true);
  });
});

describe('parseGifts', () => {
  it('rejects bad entries and normalises categories', () => {
    const { gifts, errors } = parseGifts([
      { id: 'a', name: 'A', price: 5, description: '', categories: { active: 2, cozy: 2 } },
      { id: 'b', name: 'B', price: -1, description: '', categories: { active: 1 } },
      { id: 'c', name: 'C', price: 5, description: '', categories: { unicorns: 1 } },
      { id: 'a', name: 'A again', price: 5, description: '', categories: { active: 1 } },
    ]);
    expect(gifts).toHaveLength(1);
    expect(gifts[0].categories).toEqual({ active: 0.5, cozy: 0.5 });
    expect(errors).toHaveLength(3);
  });
});
