import { config } from '../config';
import { ageGroupById, hobbyById } from '../data/about';
import type { AboutRecipient, Gift, Question, QuestionOption } from '../types';
import { sum, toVector } from './vector';

/** Pseudo question id used for hobby picks in reasons ("Omdat je “Lezen” koos"). */
export const HOBBY_QUESTION_ID = 'about-hobbies';

/** Does the gift fit the recipient's age group and the budget? */
export function giftFits(gift: Gift, about: AboutRecipient | null | undefined): boolean {
  if (!about) return true;
  const age = ageGroupById[about.ageGroupId];
  if (age) {
    if (gift.ageMin !== undefined && gift.ageMin > age.max) return false;
    if (gift.ageMax !== undefined && gift.ageMax < age.min) return false;
  }
  if (about.budgetMax !== null && gift.price > about.budgetMax) return false;
  return true;
}

/**
 * The chosen hobbies as option-like picks, so they feed the profile and the
 * reasons exactly like answers do. Together they always weigh `config.hobbyWeight`,
 * however many hobbies are chosen, so they stay a light starting point.
 */
export function hobbyPicks(about: AboutRecipient | null | undefined): { question: Question; option: QuestionOption }[] {
  const chosen = (about?.hobbyIds ?? []).map((id) => hobbyById[id]).filter(Boolean);
  const total = chosen.reduce((acc, h) => acc + sum(toVector(h.effects)), 0);
  if (total === 0) return [];
  const scale = config.hobbyWeight / total;

  return chosen.map((h) => {
    const effects = Object.fromEntries(Object.entries(h.effects).map(([k, v]) => [k, (v ?? 0) * scale]));
    const option: QuestionOption = { id: h.id, label: h.label, emoji: h.emoji, info: '', effects };
    const question: Question = { id: HOBBY_QUESTION_ID, prompt: '', options: [option, option] };
    return { question, option };
  });
}
