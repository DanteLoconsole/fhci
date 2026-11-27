import { describe, expect, it } from 'vitest';
import { config } from '../config';
import { ageGroups, budgetSlider } from '../data/about';
import rawGifts from '../data/gifts.json';
import { questions } from '../data/questions';
import { parseGifts } from '../services/gifts/validateGift';
import type { AboutRecipient, Answers, Gift } from '../types';
import { giftFits, hobbyPicks } from './about';
import { rankGifts } from './scoring';
import { sum, toVector } from './vector';

const gift = (over: Partial<Gift>): Gift => ({ id: 'g', name: 'G', price: 20, description: '', categories: { active: 1 }, ...over });
const about = (over: Partial<AboutRecipient> = {}): AboutRecipient => ({ ageGroupId: '6-9', budgetMax: null, hobbyIds: [], ...over });

describe('giftFits', () => {
  it('leaves out gifts outside the age group', () => {
    expect(giftFits(gift({ ageMin: 10 }), about({ ageGroupId: '6-9' }))).toBe(false);
    expect(giftFits(gift({ ageMax: 5 }), about({ ageGroupId: '6-9' }))).toBe(false);
    expect(giftFits(gift({ ageMin: 8, ageMax: 14 }), about({ ageGroupId: '6-9' }))).toBe(true);
    expect(giftFits(gift({}), about({ ageGroupId: '65+' }))).toBe(true);
  });

  it('leaves out gifts above the budget', () => {
    expect(giftFits(gift({ price: 30 }), about({ budgetMax: 25 }))).toBe(false);
    expect(giftFits(gift({ price: 25 }), about({ budgetMax: 25 }))).toBe(true);
    expect(giftFits(gift({ price: 999 }), about({ budgetMax: null }))).toBe(true);
  });
});

describe('hobbyPicks', () => {
  it('always weighs the same in total, however many hobbies are chosen', () => {
    const total = (ids: string[]) => hobbyPicks(about({ hobbyIds: ids })).reduce((acc, p) => acc + sum(toVector(p.option.effects)), 0);
    expect(total(['reading'])).toBeCloseTo(config.hobbyWeight);
    expect(total(['reading', 'sport', 'music', 'gaming'])).toBeCloseTo(config.hobbyWeight);
    expect(total([])).toBe(0);
  });
});

describe('rankGifts with info about the recipient', () => {
  const { gifts } = parseGifts(rawGifts);

  it('gives a top 3 from the hobbies alone, before any answer', () => {
    const ranked = rankGifts(gifts, questions, {}, about({ hobbyIds: ['reading'] }));
    expect(ranked.length).toBeGreaterThanOrEqual(3);
    expect(ranked[0].reasons[0].optionLabel).toBe('Lezen');
  });

  it('lets the 10 questions outweigh the hobbies', () => {
    const allOutdoors: Answers = { 'q-free-time': 'outside', 'q-hobby': 'team-sport', 'q-holiday': 'adventure', 'q-party': 'dancing' };
    const ranked = rankGifts(gifts, questions, allOutdoors, about({ hobbyIds: ['reading'] }));
    expect(ranked[0].gift.categories.active).toBeGreaterThan(0.5);
  });

  it('leaves at least 3 gifts for every age group and every slider position', () => {
    const positions: (number | null)[] = [null];
    for (let v = budgetSlider.min; v <= budgetSlider.max; v += budgetSlider.step) positions.push(v);
    for (const a of ageGroups) {
      for (const max of positions) {
        const fitting = gifts.filter((g) => giftFits(g, about({ ageGroupId: a.id, budgetMax: max })));
        expect(fitting.length, `${a.label} / ${max ?? 'geen limiet'}`).toBeGreaterThanOrEqual(config.topN);
      }
    }
  });
});
