import { describe, expect, it } from 'vitest';
import type { Gift, Question } from '../types';
import { rankGifts } from './scoring';
import { withMovement } from './ranking';

const questions: Question[] = [
  {
    id: 'q1',
    prompt: '',
    options: [
      { id: 'out', label: 'Playing outside', info: '', effects: { active: 3 } },
      { id: 'in', label: 'Cozy indoors', info: '', effects: { cozy: 3 } },
    ],
  },
  {
    id: 'q2',
    prompt: '',
    options: [
      { id: 'make', label: 'Making', info: '', effects: { creative: 3 } },
      { id: 'game', label: 'Gaming', info: '', effects: { tech: 3 } },
    ],
  },
];

const gifts: Gift[] = [
  { id: 'ball', name: 'Ball', price: 10, description: '', categories: { active: 1 } },
  { id: 'blanket', name: 'Blanket', price: 10, description: '', categories: { cozy: 1 } },
  { id: 'paint', name: 'Paint', price: 10, description: '', categories: { creative: 1 } },
  { id: 'kite', name: 'Kite', price: 10, description: '', categories: { active: 0.5, creative: 0.5 } },
];

describe('rankGifts', () => {
  it('returns nothing before any answer', () => {
    expect(rankGifts(gifts, questions, {})).toEqual([]);
  });

  it('ranks gifts matching the answers first, with a 100% match', () => {
    const ranked = rankGifts(gifts, questions, { q1: 'out' });
    expect(ranked[0].gift.id).toBe('ball');
    expect(ranked[0].matchPercent).toBe(100);
  });

  it('explains recommendations with the answers that caused them', () => {
    const ranked = rankGifts(gifts, questions, { q1: 'out', q2: 'make' });
    expect(ranked[0].gift.id).toBe('kite');
    expect(ranked[0].reasons.map((r) => r.optionLabel)).toEqual(
      expect.arrayContaining(['Playing outside', 'Making']),
    );
  });
});

describe('withMovement', () => {
  it('marks gifts as up / new compared to the previous ranking', () => {
    const before = rankGifts(gifts, questions, { q1: 'out' }); // ball, kite, ...
    const after = rankGifts(gifts, questions, { q1: 'out', q2: 'make' }); // kite, ...
    const top = withMovement(after, before, 2);
    expect(top[0]).toMatchObject({ gift: expect.objectContaining({ id: 'kite' }), movement: 'up' });
  });

  it('marks everything as new after the first answer', () => {
    const top = withMovement(rankGifts(gifts, questions, { q1: 'in' }), [], 3);
    expect(top.every((t) => t.movement === 'new')).toBe(true);
  });
});
