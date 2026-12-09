import { useEffect, useMemo, useState } from 'react';
import { KnowledgeBasePage } from './components/KnowledgeBasePage';
import { LearningCenterPage } from './components/LearningCenterPage';
import { Navbar } from './components/Navbar';
import { OverviewPage } from './components/OverviewPage';
import { PracticePage } from './components/PracticePage';
import { PyLibPage } from './components/PyLibPage';
import { ALL_QUESTIONS, getQuestionById, getQuestionsByTrack } from './data/questions';
import type { AppView, DifficultyLevel, LevelFilter, PracticeMode, TrackId, UserState } from './types';
import {
  getQuestionProgress,
  loadUserState,
  recordAnswerViewed,
  recordHintUnlocked,
  recordRunAttempt,
  saveUserState,
  setAutocompleteEnabled,
  setEditorThemeMode,
  setThemeMode,
} from './utils/storage';

import { getQuestionTopicGroup } from './utils/topicGroups';

interface NavSnapshot {
  view: AppView;
  questionId: string;
  levelFilter: LevelFilter;
  topicFilter: string;
}

export function App() {
  const [userState, setUserState] = useState<UserState>(() => loadUserState());

  const initialQuestionId = loadUserState().lastQuestionId || ALL_QUESTIONS[0].id;
  const [history, setHistory] = useState<NavSnapshot[]>([
    { view: 'overview', questionId: initialQuestionId, levelFilter: 'all', topicFilter: 'all' },
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const currentNav = history[historyIndex];
  const view = currentNav.view;
  const activeQuestionId = currentNav.questionId;
  const levelFilter = currentNav.levelFilter;
  const topicFilter = currentNav.topicFilter;

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', userState.theme);
  }, [userState.theme]);

  // Persist user state
  useEffect(() => {
    saveUserState(userState);
  }, [userState]);

  const navigate = (next: Partial<NavSnapshot>) => {
    const merged: NavSnapshot = {
      view: next.view ?? currentNav.view,
      questionId: next.questionId ?? currentNav.questionId,
      levelFilter: next.levelFilter ?? currentNav.levelFilter,
      topicFilter: next.topicFilter ?? currentNav.topicFilter,
    };

    if (
      merged.view === currentNav.view &&
      merged.questionId === currentNav.questionId &&
      merged.levelFilter === currentNav.levelFilter &&
      merged.topicFilter === currentNav.topicFilter
    ) {
      return;
    }

    const sliced = history.slice(0, historyIndex + 1);
    setHistory([...sliced, merged]);
    setHistoryIndex(sliced.length);
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const handleGoBack = () => {
    if (canGoBack) setHistoryIndex((i) => i - 1);
  };

  const handleGoForward = () => {
    if (canGoForward) setHistoryIndex((i) => i + 1);
  };

  const activeQuestion = useMemo(
    () => getQuestionById(activeQuestionId) ?? ALL_QUESTIONS[0],
    [activeQuestionId]
  );

  const solvedCount = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => {
        const s = getQuestionProgress(userState, q.id).status;
        return s === 'solo' || s === 'with_hints' || s === 'viewed_answer';
      }).length,
    [userState]
  );

  const handleToggleTheme = () => {
    setUserState((prev) => setThemeMode(prev, prev.theme === 'light' ? 'dark' : 'light'));
  };

  const handleToggleEditorTheme = () => {
    setUserState((prev) =>
      setEditorThemeMode(prev, prev.editorTheme === 'dark' ? 'light' : 'dark')
    );
  };

  const handleToggleAutocomplete = () => {
    setUserState((prev) => setAutocompleteEnabled(prev, !prev.autocompleteEnabled));
  };

  const handleStartQuestion = (
    questionId: string,
    nextLevel?: LevelFilter,
    nextTopic?: string
  ) => {
    setUserState((prev) => ({ ...prev, lastQuestionId: questionId }));
    navigate({
      view: 'practice',
      questionId,
      levelFilter: nextLevel ?? levelFilter,
      topicFilter: nextTopic ?? topicFilter,
    });
  };

  const handleOpenTrack = (
    track: TrackId,
    nextLevel?: LevelFilter,
    nextTopic: string = 'all'
  ) => {
    const chosenLevel = nextLevel ?? levelFilter;
    let qs = getQuestionsByTrack(track).filter(
      (q) =>
        (chosenLevel === 'all' || q.difficulty === chosenLevel) &&
        (nextTopic === 'all' || getQuestionTopicGroup(q) === nextTopic)
    );
    // If topic + level combo is empty, relax level so the chosen topic always opens cleanly
    let finalLevel = chosenLevel;
    if (qs.length === 0 && nextTopic !== 'all') {
      qs = getQuestionsByTrack(track).filter((q) => getQuestionTopicGroup(q) === nextTopic);
      finalLevel = 'all';
    }
    const pool = qs.length > 0 ? qs : getQuestionsByTrack(track);
    const firstUnsolved = pool.find((q) => {
      const s = getQuestionProgress(userState, q.id).status;
      return s !== 'solo' && s !== 'with_hints' && s !== 'viewed_answer';
    });
    handleStartQuestion((firstUnsolved ?? pool[0]).id, finalLevel, nextTopic);
  };

  const handleOpenLevel = (level: DifficultyLevel) => {
    const qs = ALL_QUESTIONS.filter((q) => q.difficulty === level);
    const firstUnsolved = qs.find((q) => {
      const s = getQuestionProgress(userState, q.id).status;
      return s !== 'solo' && s !== 'with_hints' && s !== 'viewed_answer';
    });
    handleStartQuestion((firstUnsolved ?? qs[0]).id, level, 'all');
  };

  const handleChangeLevelInPractice = (nextLevel: LevelFilter) => {
    let trackQs = getQuestionsByTrack(activeQuestion.track).filter(
      (q) =>
        (nextLevel === 'all' || q.difficulty === nextLevel) &&
        (topicFilter === 'all' || getQuestionTopicGroup(q) === topicFilter)
    );
    let nextTopic = topicFilter;
    if (trackQs.length === 0) {
      nextTopic = 'all';
      trackQs = getQuestionsByTrack(activeQuestion.track).filter(
        (q) => nextLevel === 'all' || q.difficulty === nextLevel
      );
    }
    const currentStillInList = trackQs.some((q) => q.id === activeQuestion.id);
    const targetId = currentStillInList
      ? activeQuestion.id
      : (trackQs[0]?.id ?? activeQuestion.id);
    navigate({ view: 'practice', questionId: targetId, levelFilter: nextLevel, topicFilter: nextTopic });
  };

  const handleSelectTrackTopic = (track: TrackId, nextTopic: string) => {
    handleOpenTrack(track, levelFilter, nextTopic);
  };

  const handleSaveDraft = (questionId: string, mode: PracticeMode, code: string) => {
    setUserState((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [`${questionId}:${mode}`]: code,
      },
    }));
  };

  const handleRecordRun = (
    questionId: string,
    mode: PracticeMode,
    passed: boolean,
    peekedThisSession: boolean
  ) => {
    setUserState((prev) =>
      recordRunAttempt(prev, questionId, mode, passed, peekedThisSession)
    );
  };

  const handleUnlockHint = (questionId: string, newCount: number) => {
    setUserState((prev) => recordHintUnlocked(prev, questionId, newCount));
  };

  const handleViewAnswer = (questionId: string) => {
    setUserState((prev) => recordAnswerViewed(prev, questionId));
  };

  const handleResetProgress = () => {
    setUserState((prev) => ({
      ...prev,
      progress: {},
      drafts: {},
      streakDays: 1,
      lastActiveDate: null,
      lastQuestionId: ALL_QUESTIONS[0].id,
    }));
  };

  return (
    <div className="min-h-screen transition-colors" style={{ backgroundColor: 'var(--bg-app)' }}>
      <Navbar
        view={view}
        onChangeView={(nextView) => navigate({ view: nextView })}
        theme={userState.theme}
        onToggleTheme={handleToggleTheme}
        solvedCount={solvedCount}
        totalCount={ALL_QUESTIONS.length}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onGoBack={handleGoBack}
        onGoForward={handleGoForward}
      />

      <main>
        {view === 'overview' && (
          <OverviewPage
            userState={userState}
            onStartQuestion={handleStartQuestion}
            onOpenTrack={handleOpenTrack}
            onOpenLevel={handleOpenLevel}
            onOpenLearningCenter={() => navigate({ view: 'learn' })}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'practice' && (
          <PracticePage
            question={activeQuestion}
            userState={userState}
            levelFilter={levelFilter}
            topicFilter={topicFilter}
            onChangeLevelFilter={handleChangeLevelInPractice}
            onSelectTrackTopic={handleSelectTrackTopic}
            onToggleEditorTheme={handleToggleEditorTheme}
            onToggleAutocomplete={handleToggleAutocomplete}
            onSelectQuestion={(id) => handleStartQuestion(id)}
            onSelectTrack={(track) => handleOpenTrack(track)}
            onSaveDraft={handleSaveDraft}
            onRecordRun={handleRecordRun}
            onUnlockHint={handleUnlockHint}
            onViewAnswer={handleViewAnswer}
          />
        )}

        {view === 'learn' && (
          <LearningCenterPage
            theme={userState.theme}
            onStartQuestion={(id) => handleStartQuestion(id, 'all', 'all')}
          />
        )}

        {view === 'kb' && (
          <KnowledgeBasePage
            onPracticeTopic={(track, topicGroupId) =>
              handleOpenTrack(track, 'all', topicGroupId)
            }
            onStartQuestion={(id) => handleStartQuestion(id, 'all', 'all')}
          />
        )}

        {view === 'pylib' && <PyLibPage />}
      </main>
    </div>
  );
}

export default App;
