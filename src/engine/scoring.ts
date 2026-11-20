import { config } from '../config';
import type { Answers, Gift, Question, Reason, ScoredGift } from '../types';
import { buildProfile, selectedOptions } from './profile';
import { cosine, dot, normalize, sum, toVector } from './vector';

/**
 * Score every gift against the answers and return them best-first.
 *
 * Match = cosine similarity between the recipient profile (from the answers)
 * and the gift's category mix. Reasons = the answers whose effects overlap most
 * with what the gift is about ("Because you chose …").
 */
export function rankGifts(gifts: Gift[], questions: Question[], answers: Answers): ScoredGift[] {
  const profile = buildProfile(questions, answers);
  if (sum(profile) === 0) return [];

  const picked = selectedOptions(questions, answers);

  return gifts
    .map((gift): ScoredGift => {
      const giftVector = normalize(toVector(gift.categories));
      const score = cosine(profile, giftVector);

      const reasons: Reason[] = picked
        .map(({ question, option }) => ({
          questionId: question.id,
          optionLabel: option.label,
          contribution: dot(toVector(option.effects), giftVector),
        }))
        .filter((r) => r.contribution > 0)
        .sort((a, b) => b.contribution - a.contribution)
        .slice(0, config.maxReasons);

      return { gift, score, matchPercent: Math.round(score * 100), reasons };
    })
    .sort((a, b) => b.score - a.score || a.gift.price - b.gift.price || a.gift.name.localeCompare(b.gift.name));
}
