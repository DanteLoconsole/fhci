import type { AboutRecipient, Answers, CategoryVector, Question, QuestionOption } from '../types';
import { hobbyPicks } from './about';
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

/** Everything that shapes the profile: chosen hobbies first, then the answers. */
export function allPicks(questions: Question[], answers: Answers, about?: AboutRecipient | null) {
  return [...hobbyPicks(about), ...selectedOptions(questions, answers)];
}

/** Recipient profile: sum of the hobby and answer effects (not normalised). */
export function buildProfile(questions: Question[], answers: Answers, about?: AboutRecipient | null): CategoryVector {
  const profile = emptyVector();
  for (const { option } of allPicks(questions, answers, about)) {
    const effects = toVector(option.effects);
    for (const id of categoryIds) profile[id] += effects[id];
  }
  return profile;
}

/** Profile as shares that sum to 1, used for the donut chart. */
export function profileShares(questions: Question[], answers: Answers, about?: AboutRecipient | null): CategoryVector {
  return normalize(buildProfile(questions, answers, about));
}
