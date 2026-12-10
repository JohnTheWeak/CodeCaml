import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  FileCode2,
  Lightbulb,
  Loader2,
  Lock,
  Moon,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CHEATSHEETS } from '../data/cheatsheets';
import { ALL_QUESTIONS, getQuestionsByTrack } from '../data/questions';
import { TRACKS, TRACK_MAP } from '../data/tracks';
import { runQuestionCode } from '../runners';
import type { LevelFilter, PracticeMode, Question, RunResult, TrackId, UserState } from '../types';
import { getQuestionProgress } from '../utils/storage';
import {
  getQuestionTopicGroup,
  getTopicGroupLabel,
  TRACK_TOPIC_GROUPS,
} from '../utils/topicGroups';
import { CodeEditor } from './CodeEditor';
import { EDITOR_PALETTE, HighlightedCode } from './CodeHighlighter';
import { InlineText } from './InlineText';
import { InteractiveVisual } from './InteractiveVisual';
import { TrackLogo } from './TrackLogo';

interface PracticePageProps {
  question: Question;
  userState: UserState;
  levelFilter: LevelFilter;
  topicFilter: string;
  onChangeLevelFilter: (level: LevelFilter) => void;
  onSelectTrackTopic: (track: TrackId, topic: string) => void;
  onToggleEditorTheme: () => void;
  onToggleAutocomplete: () => void;
  onSelectQuestion: (questionId: string) => void;
  onSelectTrack: (track: TrackId) => void;
  onSaveDraft: (questionId: string, mode: PracticeMode, code: string) => void;
  onRecordRun: (
    questionId: string,
    mode: PracticeMode,
    passed: boolean,
    peekedThisSession: boolean
  ) => void;
  onUnlockHint: (questionId: string, newCount: number) => void;
  onViewAnswer: (questionId: string) => void;
}

type LeftTab = 'task' | 'visual' | 'hints' | 'answer';

const REQUIRED_ATTEMPTS_FOR_ANSWER = 2;
const REQUIRED_HINTS_FOR_ANSWER = 1;
const HOLD_MS = 1400;

export function PracticePage({
  question,
  userState,
  levelFilter,
  topicFilter,
  onChangeLevelFilter,
  onSelectTrackTopic,
  onToggleEditorTheme,
  onToggleAutocomplete,
  onSelectQuestion,
  onSelectTrack,
  onSaveDraft,
  onRecordRun,
  onUnlockHint,
  onViewAnswer,
}: PracticePageProps) {
  const [mode, setMode] = useState<PracticeMode>('challenge');
  const [leftTab, setLeftTab] = useState<LeftTab>('task');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [cheatsheetOpen, setCheatsheetOpen] = useState(false);
  const [peekedThisSession, setPeekedThisSession] = useState(false);
  const [openTrackMenu, setOpenTrackMenu] = useState<TrackId | null>(null);
  const trackBarRef = useRef<HTMLDivElement | null>(null);

  // Hold-to-reveal answer state
  const [holdProgress, setHoldProgress] = useState(0);
  const holdIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!openTrackMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (trackBarRef.current && !trackBarRef.current.contains(e.target as Node)) {
        setOpenTrackMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenTrackMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openTrackMenu]);

  const allTrackQuestions = getQuestionsByTrack(question.track);
  const topicScopedQuestions =
    topicFilter === 'all'
      ? allTrackQuestions
      : allTrackQuestions.filter((q) => getQuestionTopicGroup(q) === topicFilter);
  const visibleQuestions =
    levelFilter === 'all'
      ? topicScopedQuestions
      : topicScopedQuestions.filter((q) => q.difficulty === levelFilter);

  // Preserve onSelectTrack reference (used when selecting All Topics)
  void onSelectTrack;

  const trackInfo = TRACK_MAP[question.track];
  const progress = getQuestionProgress(userState, question.id);
  const editorTheme = userState.editorTheme;
  const codePalette = EDITOR_PALETTE[editorTheme];

  const draftKey = `${question.id}:${mode}`;
  const defaultCode =
    mode === 'guided' ? question.guided.starterCode : question.challengeStarter;
  const code = userState.drafts[draftKey] ?? defaultCode;

  useEffect(() => {
    setMode('challenge');
    setResult(null);
    setLeftTab('task');
    setHoldProgress(0);
    setPeekedThisSession(false);
  }, [question.id]);

  useEffect(() => {
    setResult(null);
  }, [mode]);

  const canAttemptReveal =
    progress.attempts >= REQUIRED_ATTEMPTS_FOR_ANSWER &&
    progress.hintsUnlocked >= REQUIRED_HINTS_FOR_ANSWER;

  const handleRun = async () => {
    if (running) return;
    setRunning(true);
    try {
      const res = await runQuestionCode(code, question);
      setResult(res);
      onRecordRun(question.id, mode, res.passed, peekedThisSession);
    } finally {
      setRunning(false);
    }
  };

  const handleReset = () => {
    onSaveDraft(question.id, mode, defaultCode);
    setResult(null);
    setPeekedThisSession(false);
  };

  const startHold = () => {
    if (!canAttemptReveal || progress.answerViewed) return;
    const startTime = Date.now();
    if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
    holdIntervalRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - startTime) / HOLD_MS) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
        setPeekedThisSession(true);
        onViewAnswer(question.id);
      }
    }, 25);
  };

  const cancelHold = () => {
    if (holdIntervalRef.current) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHoldProgress(0);
  };

  // Next question respects the selected level filter!
  const levelPool =
    levelFilter === 'all'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.difficulty === levelFilter);
  const idxInVisible = visibleQuestions.findIndex((q) => q.id === question.id);
  const nextQuestion =
    visibleQuestions[idxInVisible + 1] ??
    levelPool[(levelPool.findIndex((q) => q.id === question.id) + 1) % levelPool.length] ??
    ALL_QUESTIONS[0];

  const relatedCheatsheets = CHEATSHEETS.filter(
    (c) => question.relatedCheatsheetIds.includes(c.id) || c.track === question.track
  ).sort((a, b) => {
    const aRel = question.relatedCheatsheetIds.includes(a.id) ? 0 : 1;
    const bRel = question.relatedCheatsheetIds.includes(b.id) ? 0 : 1;
    return aRel - bRel;
  });

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-[1440px] flex-col">
      {/* Row 1: Track Tabs (with Topic Dropdown!) + Level Selector Tabs — Completely Square / Sharp */}
      <div
        className="relative z-30 flex flex-wrap items-stretch justify-between border-b"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        {/* Track Tabs with Click-to-Filter Topic Dropdown */}
        <div ref={trackBarRef} className="flex flex-wrap items-stretch">
          {TRACKS.map((t) => {
            const active = t.id === question.track;
            const menuOpen = openTrackMenu === t.id;
            const trackQs = getQuestionsByTrack(t.id);
            const topicGroups = TRACK_TOPIC_GROUPS[t.id];

            return (
              <div key={t.id} className="relative flex items-stretch">
                <button
                  type="button"
                  data-active={active}
                  onClick={() => setOpenTrackMenu(menuOpen ? null : t.id)}
                  className="sharp-tab flex cursor-pointer items-center gap-2 border-r px-4 py-2.5 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--border)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    backgroundColor: active || menuOpen ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  <TrackLogo track={t.id} size={16} />
                  <span>{t.name}</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-150"
                    style={{
                      transform: menuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      color: active ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute top-full left-0 z-50 mt-0.5 w-64 border py-1.5 shadow-xl"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <div
                        className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Filter {t.name} by Topic
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTrackTopic(t.id, 'all');
                          setOpenTrackMenu(null);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--bg-hover)]"
                        style={{
                          color: active && topicFilter === 'all' ? 'var(--accent)' : 'var(--text-primary)',
                          fontWeight: active && topicFilter === 'all' ? 600 : 400,
                        }}
                      >
                        <span>All {t.name} Topics</span>
                        <span className="flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {trackQs.length}
                          {active && topicFilter === 'all' && <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
                        </span>
                      </button>

                      <div className="my-1 border-t" style={{ borderColor: 'var(--border)' }} />

                      {topicGroups.map((group) => {
                        const groupCount = trackQs.filter((q) => getQuestionTopicGroup(q) === group.id).length;
                        if (groupCount === 0) return null;
                        const isSelected = active && topicFilter === group.id;
                        return (
                          <button
                            key={group.id}
                            type="button"
                            onClick={() => {
                              onSelectTrackTopic(t.id, group.id);
                              setOpenTrackMenu(null);
                            }}
                            className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--bg-hover)]"
                            style={{
                              color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                              fontWeight: isSelected ? 600 : 400,
                            }}
                          >
                            <span className="truncate pr-2">{group.label}</span>
                            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {groupCount}
                              {isSelected && <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
                            </span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Level Selector Tabs (Practice by Level!) */}
        <div
          className="flex flex-wrap items-stretch border-t sm:border-t-0"
          style={{ borderColor: 'var(--border)' }}
          aria-label="Filter Practice by Level"
        >
          {(['all', 'Beginner', 'Easy', 'Core', 'Interview'] as const).map((lvl) => {
            const active = levelFilter === lvl;
            const count =
              lvl === 'all'
                ? topicScopedQuestions.length
                : topicScopedQuestions.filter((q) => q.difficulty === lvl).length;
            return (
              <button
                key={lvl}
                type="button"
                data-active={active}
                onClick={() => onChangeLevelFilter(lvl)}
                className="sharp-tab flex cursor-pointer items-center gap-1.5 border-l px-3.5 py-2.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <span>{lvl === 'all' ? 'All Levels' : lvl}</span>
                <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Active Topic Pill (when filtered) + Question Strip (Square/Sharp) */}
      <div
        className="flex items-stretch overflow-x-auto border-b"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        {topicFilter !== 'all' && (
          <div
            className="flex shrink-0 items-center gap-2 border-r px-3.5 py-2 text-xs font-medium"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            <span>Topic: {getTopicGroupLabel(question.track, topicFilter)}</span>
            <button
              type="button"
              onClick={() => onSelectTrackTopic(question.track, 'all')}
              title="Clear topic filter"
              className="cursor-pointer rounded-full p-0.5 hover:bg-black/10"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
        {visibleQuestions.map((q, idx) => {
          const p = getQuestionProgress(userState, q.id);
          const active = q.id === question.id;
          const done = p.status === 'solo' || p.status === 'with_hints' || p.status === 'viewed_answer';
          return (
            <motion.button
              key={q.id}
              type="button"
              data-active={active}
              whileHover={{ y: -1 }}
              onClick={() => onSelectQuestion(q.id)}
              title={`${q.title} (${q.difficulty})`}
              className="sharp-tab flex shrink-0 cursor-pointer items-center gap-1.5 border-r px-3.5 py-2 text-xs font-mono"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                color: active ? 'var(--accent)' : done ? 'var(--success)' : 'var(--text-secondary)',
              }}
            >
              <span>Q{levelFilter === 'all' && topicFilter === 'all' ? q.order : idx + 1}</span>
              <span className="hidden max-w-[120px] truncate font-sans text-[11px] xl:inline">
                · {q.title}
              </span>
              {done && <CheckCircle2 className="h-3 w-3 shrink-0" />}
            </motion.button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANEL: Task, Visual, Hints, Answer */}
        <section
          className="flex flex-col border-b lg:col-span-5 lg:border-r lg:border-b-0"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          {/* Sharp Square Pane Tabs */}
          <div className="grid grid-cols-4 border-b" style={{ borderColor: 'var(--border)' }}>
            {(
              [
                { id: 'task', label: 'Task', icon: FileCode2 },
                { id: 'visual', label: 'Visual', icon: Sparkles },
                { id: 'hints', label: `Hints (${progress.hintsUnlocked}/3)`, icon: Lightbulb },
                { id: 'answer', label: 'Answer', icon: progress.answerViewed ? Eye : Lock },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = leftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-active={active}
                  onClick={() => {
                    if (tab.id === 'answer' && progress.answerViewed) {
                      setPeekedThisSession(true);
                    }
                    setLeftTab(tab.id);
                  }}
                  className="sharp-tab flex cursor-pointer items-center justify-center gap-1.5 border-r py-3 text-xs font-medium last:border-r-0"
                  style={{
                    borderColor: 'var(--border)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Left Pane Body */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              {leftTab === 'task' && (
                <motion.div
                  key="task"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          color: trackInfo.colorVar,
                          backgroundColor: 'var(--bg-subtle)',
                        }}
                      >
                        {question.topic}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color:
                            question.difficulty === 'Beginner'
                              ? 'var(--success)'
                              : question.difficulty === 'Easy'
                                ? 'var(--accent)'
                                : question.difficulty === 'Core'
                                  ? 'var(--warning)'
                                  : 'var(--danger)',
                        }}
                      >
                        {question.difficulty}
                      </span>
                      {question.topic === 'Mini-Tools' && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          Open-Ended Project
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                      {question.order}. {question.title}
                    </h2>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      What to do
                    </h3>
                    <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      <InlineText text={question.description} />
                    </p>
                    {question.topic === 'Mini-Tools' && (
                      <p className="pt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        <strong>Build it your way:</strong> We only check your final output and behavior — any clean solution passes. Open the <strong>Answer</strong> tab afterwards if you want to compare with our standard reference solution.
                      </p>
                    )}
                  </div>

                  <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      Short Explanation
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      <InlineText text={question.shortExplanation} />
                    </p>
                  </div>

                  {question.contextNote && (
                    <div
                      className="rounded-xl px-3.5 py-2.5 font-mono text-xs leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-code)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Sandbox data:{' '}
                      </span>
                      {question.contextNote}
                    </div>
                  )}

                  <InteractiveVisual visual={question.visual} />
                </motion.div>
              )}

              {leftTab === 'visual' && (
                <motion.div
                  key="visual"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Visual Walkthrough — {question.title}
                    </h3>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Interact with the diagram below to see how the code works before you write it.
                    </p>
                  </div>
                  <InteractiveVisual visual={question.visual} />
                </motion.div>
              )}

              {leftTab === 'hints' && (
                <motion.div
                  key="hints"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Step-by-Step Hints
                    </h3>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Unlock one hint at a time so you still build your own solution.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {question.hints.map((hint, idx) => {
                      const unlocked = idx < progress.hintsUnlocked;
                      const isNext = idx === progress.hintsUnlocked;
                      return (
                        <div
                          key={idx}
                          className="rounded-2xl p-4"
                          style={{
                            backgroundColor: unlocked ? 'var(--bg-subtle)' : 'var(--bg-code)',
                            border: unlocked ? '1px solid var(--warning)' : '1px solid var(--border)',
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold" style={{ color: unlocked ? 'var(--warning)' : 'var(--text-muted)' }}>
                              Hint {idx + 1} of 3
                            </span>
                            {!unlocked && (
                              <motion.button
                                type="button"
                                disabled={!isNext}
                                whileHover={isNext ? { scale: 1.03 } : undefined}
                                whileTap={isNext ? { scale: 0.97 } : undefined}
                                onClick={() => onUnlockHint(question.id, idx + 1)}
                                className="cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-45"
                                style={{
                                  backgroundColor: isNext ? 'var(--warning-soft)' : 'var(--bg-subtle)',
                                  color: isNext ? 'var(--warning)' : 'var(--text-muted)',
                                }}
                              >
                                {isNext ? 'Unlock Hint' : `Unlock Hint ${idx} first`}
                              </motion.button>
                            )}
                          </div>
                          {unlocked && (
                            <motion.p
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="mt-2 text-sm leading-relaxed"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              <InlineText text={hint} />
                            </motion.p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {leftTab === 'answer' && (
                <motion.div
                  key="answer"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  {!progress.answerViewed ? (
                    <div className="space-y-4 rounded-2xl p-5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                      <div className="flex items-start gap-3">
                        <Lock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--warning)' }} />
                        <div>
                          <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                            Answer Locked to Help You Learn
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            Trying first—even if it fails—helps your brain remember the syntax. Complete the two
                            quick steps below to unlock the answer.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <GateStep
                          done={progress.attempts >= REQUIRED_ATTEMPTS_FOR_ANSWER}
                          label={`Run at least ${REQUIRED_ATTEMPTS_FOR_ANSWER} code attempts`}
                          current={`${Math.min(progress.attempts, REQUIRED_ATTEMPTS_FOR_ANSWER)} / ${REQUIRED_ATTEMPTS_FOR_ANSWER}`}
                        />
                        <GateStep
                          done={progress.hintsUnlocked >= REQUIRED_HINTS_FOR_ANSWER}
                          label={`Check at least ${REQUIRED_HINTS_FOR_ANSWER} hint`}
                          current={`${Math.min(progress.hintsUnlocked, REQUIRED_HINTS_FOR_ANSWER)} / ${REQUIRED_HINTS_FOR_ANSWER}`}
                        />
                      </div>

                      {!canAttemptReveal ? (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setLeftTab('hints')}
                            className="cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            Go to Hints
                          </button>
                          <button
                            type="button"
                            onClick={() => setCheatsheetOpen(true)}
                            className="cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border)',
                              color: 'var(--accent)',
                            }}
                          >
                            Open Cheatsheet Instead
                          </button>
                        </div>
                      ) : (
                        <div className="pt-2">
                          <button
                            type="button"
                            onMouseDown={startHold}
                            onMouseUp={cancelHold}
                            onMouseLeave={cancelHold}
                            onTouchStart={startHold}
                            onTouchEnd={cancelHold}
                            className="relative w-full cursor-pointer overflow-hidden rounded-xl border py-3 text-xs font-semibold select-none"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--danger)',
                              color: 'var(--danger)',
                            }}
                          >
                            <span
                              className="absolute inset-y-0 left-0 transition-none"
                              style={{
                                width: `${holdProgress}%`,
                                backgroundColor: 'var(--danger-soft)',
                              }}
                            />
                            <span className="relative z-10">
                              {holdProgress > 0
                                ? `Keep holding... ${Math.round(holdProgress)}%`
                                : 'Press & Hold for 1.5s to Reveal Answer'}
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div
                        className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs"
                        style={{
                          backgroundColor: 'var(--warning-soft)',
                          color: 'var(--warning)',
                        }}
                      >
                        <span>
                          {question.topic === 'Mini-Tools'
                            ? 'Standard Reference Solution — there are many valid ways to build this project; use this to compare approaches.'
                            : 'Answer unlocked — try typing it yourself in Blank Challenge mode next.'}
                        </span>
                      </div>

                      <div>
                        <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          {question.topic === 'Mini-Tools' ? 'Standard Reference Solution' : 'Working Answer'}
                        </h4>
                        <pre
                          className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                          style={{
                            backgroundColor: codePalette.bg,
                            borderColor: codePalette.border,
                          }}
                        >
                          <HighlightedCode
                            code={question.answer}
                            track={question.track}
                            theme={editorTheme}
                          />
                        </pre>
                      </div>

                      <div
                        className="rounded-2xl p-4 text-sm leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <strong style={{ color: 'var(--text-primary)' }}>Why it works: </strong>
                        <InlineText text={question.answerExplanation} />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* RIGHT PANEL: Mode Switcher + Dual-Theme IDE Editor + Output Console */}
        <section className="flex flex-col lg:col-span-7" style={{ backgroundColor: 'var(--bg-app)' }}>
          {/* Mode Switcher Bar — Sharp Square Tabs + Independent Editor Dark/Light Switch */}
          <div
            className="flex flex-wrap items-stretch justify-between border-b"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-stretch">
              <button
                type="button"
                data-active={mode === 'challenge'}
                onClick={() => setMode('challenge')}
                className="sharp-tab flex cursor-pointer items-center gap-2 border-r px-4 py-3 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border)',
                  color: mode === 'challenge' ? 'var(--accent)' : 'var(--text-secondary)',
                  backgroundColor: mode === 'challenge' ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <FileCode2 className="h-3.5 w-3.5" />
                <span>Blank Challenge</span>
              </button>

              <button
                type="button"
                data-active={mode === 'guided'}
                onClick={() => setMode('guided')}
                className="sharp-tab flex cursor-pointer items-center gap-2 border-r px-4 py-3 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border)',
                  color: mode === 'guided' ? 'var(--accent)' : 'var(--text-secondary)',
                  backgroundColor: mode === 'guided' ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>
                  Guided ({question.guided.kind === 'fill-blank' ? 'Fill Blank' : 'Fix Bug'})
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 px-3 py-1.5">
              {/* Toggleable Tab Autocomplete Switch (turn off for pure memory training) */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onToggleAutocomplete}
                title="Toggle Tab autocomplete (turn off to practice from pure memory)"
                aria-label="Toggle Tab autocomplete"
                className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: userState.autocompleteEnabled
                    ? 'var(--accent-soft)'
                    : 'var(--bg-surface)',
                  borderColor: userState.autocompleteEnabled
                    ? 'var(--accent)'
                    : 'var(--border)',
                  color: userState.autocompleteEnabled
                    ? 'var(--accent)'
                    : 'var(--text-muted)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{userState.autocompleteEnabled ? 'Auto: On' : 'Auto: Off'}</span>
              </motion.button>

              {/* Independent Code Editor Dark / Light Switch */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onToggleEditorTheme}
                title="Switch code editor between Dark and Light"
                aria-label="Toggle code editor theme"
                className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: editorTheme === 'dark' ? '#282c34' : '#ffffff',
                  borderColor: editorTheme === 'dark' ? '#3e4451' : 'var(--border-strong)',
                  color: editorTheme === 'dark' ? '#e6edf3' : '#1d1d1f',
                }}
              >
                {editorTheme === 'dark' ? (
                  <Moon className="h-3.5 w-3.5 text-[#61afef]" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-[#b25000]" />
                )}
                <span>{editorTheme === 'dark' ? 'Dark Editor' : 'Light Editor'}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setCheatsheetOpen(true)}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>Cheatsheet</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleReset}
                title="Reset starter code"
                className="flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </motion.button>
            </div>
          </div>

          {/* Mode Helper Banner */}
          <div
            className="flex items-center justify-between border-b px-4 py-2 text-xs"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              {mode === 'guided' ? (
                <>
                  <strong style={{ color: 'var(--text-primary)' }}>Guided Mode:</strong>{' '}
                  {question.guided.kind === 'fill-blank' && (
                    <>
                      Click{' '}
                      <span
                        className="mx-0.5 rounded px-1 py-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'rgba(245, 158, 11, 0.18)',
                          color: 'var(--warning)',
                        }}
                      >
                        BLANK
                      </span>{' '}
                      to replace it ·{' '}
                    </>
                  )}
                  <InlineText text={question.guided.instruction} />
                </>
              ) : (
                <>
                  <strong style={{ color: 'var(--text-primary)' }}>Blank Challenge Mode:</strong> Follow the comment
                  instructions below from scratch.
                </>
              )}
            </span>
            <span className="hidden font-mono text-[11px] sm:inline" style={{ color: 'var(--text-muted)' }}>
              {question.id}{trackInfo.fileExt} · Ctrl+Enter to run
            </span>
          </div>

          {/* Syntax-Highlighted Code Editor with Auto-Pairs, Tab Autocomplete & Dark/Light Theme */}
          <CodeEditor
            value={code}
            onChange={(next) => onSaveDraft(question.id, mode, next)}
            onRun={() => void handleRun()}
            track={question.track}
            editorTheme={editorTheme}
            autocompleteEnabled={userState.autocompleteEnabled}
          />

          {/* Run Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-y px-4 py-2.5"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span>Attempts: {progress.attempts}</span>
              {result && <span>· {result.runtimeLabel}</span>}
            </div>

            <div className="flex items-center gap-2">
              {result?.passed && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 2 }}
                  onClick={() => onSelectQuestion(nextQuestion.id)}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--success-soft)',
                    color: 'var(--success)',
                  }}
                >
                  <span>Next: {nextQuestion.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              )}

              <motion.button
                type="button"
                disabled={running}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => void handleRun()}
                className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--accent)',
                }}
              >
                {running ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Run &amp; Check</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Output & Test Results */}
          <div className="min-h-[190px] p-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
            {!result ? (
              <div className="flex h-full items-center justify-center py-8 text-xs" style={{ color: 'var(--text-muted)' }}>
                Click <strong className="mx-1" style={{ color: 'var(--text-primary)' }}>Run &amp; Check</strong> (or press{' '}
                <code className="mx-1">Ctrl+Enter</code>) to test your code in the browser.
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: result.passed ? 'var(--success-soft)' : 'var(--danger-soft)',
                    color: result.passed ? 'var(--success)' : 'var(--danger)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    {result.passed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <AlertCircle className="h-4 w-4" />
                    )}
                    {result.passed
                      ? mode === 'guided'
                        ? 'Nice work! Ready to try this in Blank Challenge mode?'
                        : 'Passed all checks!'
                      : 'Not quite yet — check the feedback below and try again.'}
                  </span>
                  {result.passed && mode === 'guided' && (
                    <button
                      type="button"
                      onClick={() => setMode('challenge')}
                      className="flex cursor-pointer items-center gap-1 underline"
                    >
                      Try Blank Challenge <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {result.stderr && (
                  <pre
                    className="overflow-x-auto rounded-xl p-3.5 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--danger-soft)',
                      color: 'var(--danger)',
                    }}
                  >
                    {result.stderr}
                  </pre>
                )}

                {result.table && (
                  <div className="overflow-hidden overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border)' }}>
                    <table className="w-full border-collapse text-left font-mono text-xs">
                      <thead>
                        <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          {result.table.columns.map((col) => (
                            <th
                              key={col}
                              className="border-b px-3 py-1.5 font-semibold"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-[var(--bg-hover)]">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="border-b px-3 py-1.5"
                                style={{ borderColor: 'var(--border)' }}
                              >
                                {cell === null ? 'NULL' : String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {result.stdout && !result.table && (
                  <div>
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      Output
                    </div>
                    <pre
                      className="overflow-x-auto rounded-xl p-3.5 font-mono text-xs leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-code)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {result.stdout}
                    </pre>
                  </div>
                )}

                {/* Checks Breakdown (Clean Borderless Checklist) */}
                <div className="space-y-1">
                  <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Checks
                  </div>
                  <ul className="space-y-1">
                    {result.checks.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex items-start justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-[var(--bg-subtle)]"
                      >
                        <span className="flex items-center gap-2.5">
                          {c.passed ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />
                          ) : (
                            <AlertCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} />
                          )}
                          <span style={{ color: 'var(--text-primary)' }}>{c.label}</span>
                        </span>
                        {c.detail && (
                          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            {c.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </div>

      {/* Slide-Over Quick Cheatsheet Drawer with IDE Syntax Highlighting */}
      <AnimatePresence>
        {cheatsheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheatsheetOpen(false)}
              className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l shadow-2xl"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
            >
              <div
                className="flex items-center justify-between border-b px-5 py-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {trackInfo.name} Quick Cheatsheet
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Syntax reference to help you solve it yourself
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCheatsheetOpen(false)}
                  className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-[var(--bg-subtle)]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {relatedCheatsheets.map((cs) => {
                  const isRelevant = question.relatedCheatsheetIds.includes(cs.id);
                  return (
                    <div
                      key={cs.id}
                      className="rounded-2xl p-4"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: isRelevant ? '1px solid var(--accent)' : '1px solid transparent',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {cs.goal}
                        </span>
                        {isRelevant && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                          >
                            Useful here
                          </span>
                        )}
                      </div>
                      <pre
                        className="mt-2.5 overflow-x-auto rounded-xl border p-3 font-mono text-xs leading-relaxed"
                        style={{
                          backgroundColor: codePalette.bg,
                          borderColor: codePalette.border,
                        }}
                      >
                        <HighlightedCode code={cs.syntax} track={cs.track} theme={editorTheme} />
                      </pre>
                      <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <InlineText text={cs.plainTip} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function GateStep({
  done,
  label,
  current,
}: {
  done: boolean;
  label: string;
  current: string;
}) {
  return (
    <div
      className="flex items-center justify-between rounded-xl px-3.5 py-2.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <span className="flex items-center gap-2">
        {done ? (
          <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
        ) : (
          <Lock className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
        )}
        <span style={{ color: 'var(--text-primary)' }}>{label}</span>
      </span>
      <span className="font-mono font-semibold" style={{ color: done ? 'var(--success)' : 'var(--text-muted)' }}>
        {current}
      </span>
    </div>
  );
}
