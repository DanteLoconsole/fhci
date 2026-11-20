import { useCallback, useReducer } from 'react';
import type { Answers, Question } from '../../types';

export type QuizStep = 'intro' | 'questions' | 'results';

export interface QuizState {
  step: QuizStep;
  recipientName: string;
  /** Index of the question currently shown. */
  index: number;
  answers: Answers;
  /** The question answered most recently: used to show what that answer changed. */
  lastAnsweredId: string | null;
}

type Action =
  | { type: 'start'; name: string }
  | { type: 'answer'; questionId: string; optionId: string; total: number }
  | { type: 'previous'; total: number }
  | { type: 'restart' };

const initialState: QuizState = { step: 'intro', recipientName: '', index: 0, answers: {}, lastAnsweredId: null };

function reducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'start':
      return { ...initialState, step: 'questions', recipientName: action.name.trim() };
    case 'answer': {
      const answers = { ...state.answers, [action.questionId]: action.optionId };
      const isLast = state.index >= action.total - 1;
      return {
        ...state,
        answers,
        lastAnsweredId: action.questionId,
        step: isLast ? 'results' : 'questions',
        index: isLast ? state.index : state.index + 1,
      };
    }
    case 'previous':
      if (state.step === 'results') return { ...state, step: 'questions', index: action.total - 1 };
      if (state.index === 0) return { ...state, step: 'intro' };
      return { ...state, index: state.index - 1 };
    case 'restart':
      return initialState;
  }
}

/** All quiz navigation state. Identical for the live and static versions. */
export function useQuiz(questions: Question[]) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const total = questions.length;

  return {
    ...state,
    total,
    currentQuestion: questions[state.index],
    start: useCallback((name: string) => dispatch({ type: 'start', name }), []),
    answer: useCallback(
      (questionId: string, optionId: string) => dispatch({ type: 'answer', questionId, optionId, total }),
      [total],
    ),
    previous: useCallback(() => dispatch({ type: 'previous', total }), [total]),
    restart: useCallback(() => dispatch({ type: 'restart' }), []),
  };
}
