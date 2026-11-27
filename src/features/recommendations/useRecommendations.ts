import { useMemo } from 'react';
import { config } from '../../config';
import { droppedOut, profileShares, rankGifts, withMovement } from '../../engine';
import type { AboutRecipient, Answers, Gift, Question } from '../../types';

interface Params {
  gifts: Gift[];
  questions: Question[];
  answers: Answers;
  lastAnsweredId: string | null;
  about: AboutRecipient | null;
}

/**
 * Recommendations for the current answers, plus a comparison with the ranking
 * *before* the last answer, so the live view can show what changed.
 * Pure & derived: no hidden state, so going back with "Previous" stays consistent.
 */
export function useRecommendations({ gifts, questions, answers, lastAnsweredId, about }: Params) {
  return useMemo(() => {
    const current = rankGifts(gifts, questions, answers, about);

    // Before any answer (top 3 based on hobbies only) nothing has "changed" yet,
    // so compare with itself: no arrows or "new" labels on the first question.
    const answersBefore = { ...answers };
    if (lastAnsweredId) delete answersBefore[lastAnsweredId];
    const previous = lastAnsweredId ? rankGifts(gifts, questions, answersBefore, about) : current;

    return {
      top: withMovement(current, previous, config.topN),
      dropped: droppedOut(current, previous, config.topN),
      profile: profileShares(questions, answers, about),
      hasAnswers: current.length > 0,
      /** Changes every time the answers change: used to replay "updated" animations. */
      updateKey: JSON.stringify(answers),
    };
  }, [gifts, questions, answers, lastAnsweredId, about]);
}
