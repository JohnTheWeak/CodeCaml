export type TrackId = 'python' | 'linux' | 'sql' | 'powershell';

export type AppView = 'overview' | 'practice' | 'learn' | 'kb' | 'pylib';

export type PracticeMode = 'guided' | 'challenge';

export type ThemeMode = 'light' | 'dark';

export type DifficultyLevel = 'Beginner' | 'Easy' | 'Core' | 'Interview';

export type LevelFilter = 'all' | DifficultyLevel;

export type MasteryStatus = 'not_started' | 'in_progress' | 'viewed_answer' | 'with_hints' | 'solo';

export type VisualType =
  | 'variable-boxes'
  | 'flow-branch'
  | 'loop-stepper'
  | 'list-indices'
  | 'dict-lookup'
  | 'function-machine'
  | 'sql-filter'
  | 'sql-sort'
  | 'sql-group'
  | 'sql-join'
  | 'linux-tree'
  | 'linux-pipe'
  | 'linux-perms'
  | 'ps-pipeline';

export interface VisualSpec {
  type: VisualType;
  title: string;
  caption: string;
  data: Record<string, unknown>;
}

export interface GuidedConfig {
  kind: 'fill-blank' | 'fix-bug';
  instruction: string;
  starterCode: string;
}

export interface TestCheckResult {
  label: string;
  passed: boolean;
  detail?: string;
}

export interface RunResult {
  passed: boolean;
  stdout: string;
  stderr?: string;
  table?: {
    columns: string[];
    rows: (string | number | null)[][];
  };
  checks: TestCheckResult[];
  runtimeLabel: string;
}

export interface Question {
  id: string;
  track: TrackId;
  order: number;
  topic: string;
  title: string;
  difficulty: DifficultyLevel;
  description: string;
  shortExplanation: string;
  visual: VisualSpec;
  challengeStarter: string;
  guided: GuidedConfig;
  hints: [string, string, string];
  answer: string;
  answerExplanation: string;
  relatedCheatsheetIds: string[];
  /** Optional SQL setup SQL or context preview shown to the learner */
  contextNote?: string;
  sqlSetup?: string;
  /** Validation metadata consumed by each track runner */
  validation: {
    expectedStdoutIncludes?: string[];
    expectedStdoutExact?: string;
    pythonAssertions?: { label: string; code: string }[];
    sqlExpectedColumns?: string[];
    sqlExpectedRows?: (string | number | null)[][];
    sqlOrderMatters?: boolean;
    linuxChecks?: {
      label: string;
      type:
        | 'stdout_includes'
        | 'stdout_exact'
        | 'file_exists'
        | 'dir_exists'
        | 'file_missing'
        | 'file_mode'
        | 'command_includes'
        | 'file_content_includes'
        | 'service_state';
      target: string;
      expected?: string;
    }[];
    psChecks?: {
      label: string;
      type:
        | 'stdout_includes'
        | 'stdout_exact'
        | 'object_count'
        | 'object_field_values'
        | 'command_includes'
        | 'exported_functions';
      target?: string;
      expected?: string | number | string[];
    }[];
  };
}

export interface CheatsheetItem {
  id: string;
  track: TrackId;
  category: string;
  goal: string;
  syntax: string;
  example: string;
  plainTip: string;
  /** Short visual result/output preview shown in the right-hand handout swatch box */
  miniPreview?: string;
  /** Explicit column (1, 2, or 3) so categories never split awkwardly across columns */
  column?: 1 | 2 | 3;
  relatedQuestionId?: string;
}

export interface TrackInfo {
  id: TrackId;
  name: string;
  shortTag: string;
  description: string;
  colorVar: string;
  fileExt: string;
  promptSymbol: string;
}

export interface QuestionProgress {
  status: MasteryStatus;
  attempts: number;
  hintsUnlocked: number;
  answerViewed: boolean;
  solvedModes: PracticeMode[];
  lastUpdated: string;
}

export interface UserState {
  theme: ThemeMode;
  editorTheme: ThemeMode;
  autocompleteEnabled: boolean;
  progress: Record<string, QuestionProgress>;
  drafts: Record<string, string>; // key: `${questionId}:${mode}`
  streakDays: number;
  lastActiveDate: string | null;
  lastQuestionId: string;
}
