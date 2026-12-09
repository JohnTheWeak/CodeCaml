import type { PracticeMode, QuestionProgress, ThemeMode, UserState } from '../types';

const STORAGE_KEY = 'codecaml_state_v1';

const DEFAULT_STATE: UserState = {
  theme: 'light',
  editorTheme: 'dark',
  autocompleteEnabled: true,
  progress: {},
  drafts: {},
  streakDays: 1,
  lastActiveDate: null,
  lastQuestionId: 'py-1',
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<UserState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      progress: parsed.progress ?? {},
      drafts: parsed.drafts ?? {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getQuestionProgress(
  state: UserState,
  questionId: string
): QuestionProgress {
  return (
    state.progress[questionId] ?? {
      status: 'not_started',
      attempts: 0,
      hintsUnlocked: 0,
      answerViewed: false,
      solvedModes: [],
      lastUpdated: '',
    }
  );
}

export function updateStreak(state: UserState): UserState {
  const today = todayISO();
  if (state.lastActiveDate === today) return state;

  if (!state.lastActiveDate) {
    return { ...state, streakDays: 1, lastActiveDate: today };
  }

  const prev = new Date(state.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));

  return {
    ...state,
    streakDays: diffDays === 1 ? state.streakDays + 1 : 1,
    lastActiveDate: today,
  };
}

export function recordRunAttempt(
  state: UserState,
  questionId: string,
  mode: PracticeMode,
  passed: boolean,
  peekedThisSession = false
): UserState {
  const nextState = updateStreak(state);
  const prev = getQuestionProgress(nextState, questionId);
  const attempts = prev.attempts + 1;
  const solvedModes = passed && !prev.solvedModes.includes(mode)
    ? [...prev.solvedModes, mode]
    : prev.solvedModes;

  let status = prev.status;
  let answerViewed = prev.answerViewed;

  if (passed) {
    if (peekedThisSession) {
      status = prev.status === 'solo' ? 'solo' : 'viewed_answer';
    } else if (mode === 'challenge') {
      // Solving Blank Challenge without peeking in this session earns Solved Solo!
      status = 'solo';
      answerViewed = false;
    } else if (prev.hintsUnlocked > 0 || prev.answerViewed) {
      status = prev.status === 'solo' ? 'solo' : 'with_hints';
    } else {
      status = 'solo';
    }
  } else if (status === 'not_started') {
    status = 'in_progress';
  }

  return {
    ...nextState,
    lastQuestionId: questionId,
    progress: {
      ...nextState.progress,
      [questionId]: {
        ...prev,
        attempts,
        solvedModes,
        answerViewed,
        status,
        lastUpdated: new Date().toISOString(),
      },
    },
  };
}

export function recordHintUnlocked(
  state: UserState,
  questionId: string,
  newCount: number
): UserState {
  const prev = getQuestionProgress(state, questionId);
  return {
    ...state,
    progress: {
      ...state.progress,
      [questionId]: {
        ...prev,
        hintsUnlocked: Math.max(prev.hintsUnlocked, newCount),
        status: prev.status === 'not_started' ? 'in_progress' : prev.status,
        lastUpdated: new Date().toISOString(),
      },
    },
  };
}

export function recordAnswerViewed(state: UserState, questionId: string): UserState {
  const prev = getQuestionProgress(state, questionId);
  return {
    ...state,
    progress: {
      ...state.progress,
      [questionId]: {
        ...prev,
        answerViewed: true,
        status: prev.status === 'solo' ? 'solo' : 'viewed_answer',
        lastUpdated: new Date().toISOString(),
      },
    },
  };
}

export function setThemeMode(state: UserState, theme: ThemeMode): UserState {
  return { ...state, theme };
}

export function setEditorThemeMode(state: UserState, editorTheme: ThemeMode): UserState {
  return { ...state, editorTheme };
}

export function setAutocompleteEnabled(state: UserState, autocompleteEnabled: boolean): UserState {
  return { ...state, autocompleteEnabled };
}
