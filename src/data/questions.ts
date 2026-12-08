import { ExamDomain, ExamQuestion, OptionKey } from '../types/exam';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const EXAM_DOMAINS: ExamDomain[] = [
  'Prompting & Iteration',
  'Claude Features & Projects',
  'Model Selection & Capabilities',
  'Verification & Output Quality',
  'Workflow Integration & Optimization',
  'Governance, Ethics & Escalation',
];

export const ALL_QUESTIONS: ExamQuestion[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

export const QUESTION_BY_ID: Record<number, ExamQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function isAnswerCorrect(question: ExamQuestion, selected: OptionKey[] | undefined): boolean {
  if (!selected || selected.length !== question.correctAnswers.length) {
    return false;
  }
  const normalizedSelected = [...selected].sort();
  const normalizedCorrect = [...question.correctAnswers].sort();
  return normalizedSelected.every((val, idx) => val === normalizedCorrect[idx]);
}

export function formatOptionKeys(keys: OptionKey[] | undefined): string {
  if (!keys || keys.length === 0) return '—';
  return [...keys].sort().join(', ');
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
