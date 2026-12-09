import type { Question, RunResult } from '../types';
import { runLinuxQuestion } from './linuxRunner';
import { runPowerShellQuestion } from './powershellRunner';
import { runPythonQuestion } from './pythonRunner';
import { runSqlQuestion } from './sqlRunner';

export async function runQuestionCode(
  code: string,
  question: Question
): Promise<RunResult> {
  switch (question.track) {
    case 'python':
      return runPythonQuestion(code, question);
    case 'sql':
      return runSqlQuestion(code, question);
    case 'linux':
      return runLinuxQuestion(code, question);
    case 'powershell':
      return runPowerShellQuestion(code, question);
  }
}
