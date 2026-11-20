import { useMemo } from 'react';
import { config } from '../../config';
import { droppedOut, profileShares, rankGifts, withMovement } from '../../engine';
import type { Answers, Gift, Question } from '../../types';

interface Params {
  gifts: Gift[];
  questions: Question[];
  answers: Answers;
  lastAnsweredId: string | null;
}

/**
 * Recommendations for the current answers, plus a comparison with the ranking
 * *before* the last answer, so the live view can show what changed.
 * Pure & derived: no hidden state, so going back with "Previous" stays consistent.
 */
export function useRecommendations({ gifts, questions, answers, lastAnsweredId }: Params) {
  return useMemo(() => {
    const current = rankGifts(gifts, questions, answers);

    const answersBefore = { ...answers };
    if (lastAnsweredId) delete answersBefore[lastAnsweredId];
    const previous = lastAnsweredId ? rankGifts(gifts, questions, answersBefore) : [];

    const lastQuestion = questions.find((q) => q.id === lastAnsweredId);
    const lastOption = lastQuestion?.options.find((o) => o.id === answers[lastQuestion.id]);

    return {
      top: withMovement(current, previous, config.topN),
      dropped: droppedOut(current, previous, config.topN),
      lastOptionLabel: lastOption?.label ?? null,
      profile: profileShares(questions, answers),
      hasAnswers: current.length > 0,
      /** Changes every time the answers change: used to replay "updated" animations. */
      updateKey: JSON.stringify(answers),
    };
  }, [gifts, questions, answers, lastAnsweredId]);
}
