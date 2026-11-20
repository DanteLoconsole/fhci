import type { Answers, CategoryVector, Question, QuestionOption } from '../types';
import { emptyVector, normalize, toVector } from './vector';
import { categoryIds } from '../data/categories';

/** The options the user picked, in question order. */
export function selectedOptions(
  questions: Question[],
  answers: Answers,
): { question: Question; option: QuestionOption }[] {
  return questions.flatMap((question) => {
    const option = question.options.find((o) => o.id === answers[question.id]);
    return option ? [{ question, option }] : [];
  });
}

/** Recipient profile: sum of all chosen option effects (not normalised). */
export function buildProfile(questions: Question[], answers: Answers): CategoryVector {
  const profile = emptyVector();
  for (const { option } of selectedOptions(questions, answers)) {
    const effects = toVector(option.effects);
    for (const id of categoryIds) profile[id] += effects[id];
  }
  return profile;
}

/** Profile as shares that sum to 1, used for the donut chart. */
export function profileShares(questions: Question[], answers: Answers): CategoryVector {
  return normalize(buildProfile(questions, answers));
}
