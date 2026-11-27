import type { AgeGroup, Hobby } from '../types';

/**
 * General questions about the recipient, asked once before the this/that questions.
 * Age and budget filter out gifts that don't fit; hobbies give a light starting profile.
 */
export const ageGroups: AgeGroup[] = [
  { id: '0-5', label: '0–5 jaar', min: 0, max: 5 },
  { id: '6-9', label: '6–9 jaar', min: 6, max: 9 },
  { id: '10-12', label: '10–12 jaar', min: 10, max: 12 },
  { id: '13-17', label: '13–17 jaar', min: 13, max: 17 },
  { id: '18-24', label: '18–24 jaar', min: 18, max: 24 },
  { id: '25-39', label: '25–39 jaar', min: 25, max: 39 },
  { id: '40-64', label: '40–64 jaar', min: 40, max: 64 },
  { id: '65+', label: '65+', min: 65, max: 120 },
];

/**
 * Budget slider (max price in euro); "no limit" is a separate button.
 * `min` is 25 because below that some age groups have fewer than 3 gifts left.
 */
export const budgetSlider = { min: 25, max: 200, step: 5, initial: 50 } as const;

/** Each hobby nudges the profile towards categories (weights are relative). */
export const hobbies: Hobby[] = [
  { id: 'sport', label: 'Sport', emoji: '⚽', effects: { active: 2 } },
  { id: 'outdoors', label: 'Buiten zijn', emoji: '🌳', effects: { active: 2 } },
  { id: 'drawing', label: 'Tekenen & knutselen', emoji: '🎨', effects: { creative: 2 } },
  { id: 'building', label: 'Bouwen', emoji: '🧱', effects: { creative: 1, tech: 1 } },
  { id: 'gaming', label: 'Gamen', emoji: '🎮', effects: { tech: 2 } },
  { id: 'reading', label: 'Lezen', emoji: '📚', effects: { reading: 2 } },
  { id: 'animals', label: 'Dieren & natuur', emoji: '🦁', effects: { reading: 1, active: 1 } },
  { id: 'music', label: 'Muziek', emoji: '🎵', effects: { music: 2 } },
  { id: 'dancing', label: 'Dansen', emoji: '💃', effects: { music: 1, active: 1 } },
  { id: 'movies', label: 'Films & series', emoji: '🍿', effects: { cozy: 1, tech: 1 } },
  { id: 'puzzles', label: 'Spelletjes & puzzels', emoji: '🧩', effects: { cozy: 1, reading: 1 } },
  { id: 'baking', label: 'Koken & bakken', emoji: '🧁', effects: { creative: 1, cozy: 1 } },
];

export const ageGroupById = Object.fromEntries(ageGroups.map((a) => [a.id, a])) as Record<string, AgeGroup>;
export const hobbyById = Object.fromEntries(hobbies.map((h) => [h.id, h])) as Record<string, Hobby>;
