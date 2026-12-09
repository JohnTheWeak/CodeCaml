import type { Question, TrackId } from '../../types';
import { LINUX_QUESTIONS } from './linux';
import { POWERSHELL_QUESTIONS } from './powershell';
import { PYTHON_QUESTIONS } from './python';
import { SQL_QUESTIONS } from './sql';

export const ALL_QUESTIONS: Question[] = [
  ...PYTHON_QUESTIONS,
  ...LINUX_QUESTIONS,
  ...SQL_QUESTIONS,
  ...POWERSHELL_QUESTIONS,
];

export function getQuestionsByTrack(track: TrackId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.track === track).sort((a, b) => a.order - b.order);
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}
