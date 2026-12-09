import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Eye,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_QUESTIONS, getQuestionById, getQuestionsByTrack } from '../data/questions';
import { TRACKS, TRACK_MAP } from '../data/tracks';
import type { DifficultyLevel, LevelFilter, TrackId, UserState } from '../types';
import { getQuestionProgress } from '../utils/storage';
import {
  getQuestionTopicGroup,
  getTopicGroupLabel,
  TRACK_TOPIC_GROUPS,
} from '../utils/topicGroups';
import { TrackLogo } from './TrackLogo';

interface OverviewPageProps {
  userState: UserState;
  onStartQuestion: (questionId: string, levelFilter?: LevelFilter, topicFilter?: string) => void;
  onOpenTrack: (track: TrackId, levelFilter?: LevelFilter) => void;
  onOpenLevel: (level: DifficultyLevel) => void;
  onOpenLearningCenter: () => void;
  onResetProgress: () => void;
}

const LEVELS: {
  id: DifficultyLevel;
  badge: string;
  title: string;
  summary: string;
  accent: string;
}[] = [
  {
    id: 'Beginner',
    badge: 'Level 1',
    title: 'Beginner',
    summary: 'Start from zero: variables, printing, basic filters, and simple terminal commands.',
    accent: 'var(--success)',
  },
  {
    id: 'Easy',
    badge: 'Level 2',
    title: 'Easy',
    summary: 'Build momentum: loops, lists, pipes, grouping, sorting, and organizing files.',
    accent: 'var(--accent)',
  },
  {
    id: 'Core',
    badge: 'Level 3',
    title: 'Core',
    summary: 'Real-world scripting: functions, dictionaries, SQL joins, subqueries, chmod, and objects.',
    accent: 'var(--warning)',
  },
  {
    id: 'Interview',
    badge: 'Level 4',
    title: 'Interview',
    summary: 'Multi-step support & SRE scenarios: log forensics, nested JSON, window queries, and triage scripts.',
    accent: 'var(--danger)',
  },
];

export function OverviewPage({
  userState,
  onStartQuestion,
  onOpenTrack,
  onOpenLevel,
  onOpenLearningCenter,
  onResetProgress,
}: OverviewPageProps) {
  const [listTrackFilter, setListTrackFilter] = useState<TrackId | 'all'>('all');
  const [listLevelFilter, setListLevelFilter] = useState<LevelFilter>('all');
  const [listTopicFilter, setListTopicFilter] = useState<string>('all');
  const [openTopicMenu, setOpenTopicMenu] = useState<TrackId | null>(null);
  const trackFilterRef = useRef<HTMLDivElement | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [justReset, setJustReset] = useState(false);

  useEffect(() => {
    if (!openTopicMenu) return;
    const onOutside = (e: MouseEvent) => {
      if (trackFilterRef.current && !trackFilterRef.current.contains(e.target as Node)) {
        setOpenTopicMenu(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenTopicMenu(null);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [openTopicMenu]);

  useEffect(() => {
    if (!confirmOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmOpen]);

  const hasAnyActivity =
    Object.keys(userState.progress).length > 0 || Object.keys(userState.drafts).length > 0;

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmOpen(false);
    setJustReset(true);
    window.setTimeout(() => setJustReset(false), 3000);
  };

  const total = ALL_QUESTIONS.length;
  let soloCount = 0;
  let hintCount = 0;
  let reviewCount = 0;

  for (const q of ALL_QUESTIONS) {
    const p = getQuestionProgress(userState, q.id);
    if (p.status === 'solo') soloCount++;
    else if (p.status === 'with_hints') hintCount++;
    else if (p.status === 'viewed_answer') reviewCount++;
  }

  const completed = soloCount + hintCount + reviewCount;
  const pct = Math.round((completed / total) * 100);
  const resumeQuestion = getQuestionById(userState.lastQuestionId) ?? ALL_QUESTIONS[0];

  const filteredList = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (listTrackFilter !== 'all' && q.track !== listTrackFilter) return false;
      if (listLevelFilter !== 'all' && q.difficulty !== listLevelFilter) return false;
      if (listTopicFilter !== 'all' && getQuestionTopicGroup(q) !== listTopicFilter) return false;
      return true;
    });
  }, [listTrackFilter, listLevelFilter, listTopicFilter]);

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-8 sm:px-6">
      {/* Simple Welcome Header + Overall Progress */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="interactive-card flex flex-col justify-between p-6 lg:col-span-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Your Learning Overview
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Build real scripting skills by typing code, not reading slides.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Pick a level or skill track below. Start in <strong>Guided Mode</strong> (fill blanks or fix bugs), then
              test yourself in <strong>Blank Challenge Mode</strong> with comment instructions only.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onStartQuestion(resumeQuestion.id, 'all')}
              className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Play className="h-4 w-4" />
              <span>
                {completed === 0 ? 'Start First Question' : `Continue: ${resumeQuestion.title}`}
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenLearningCenter}
              className="flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              <BookOpen className="h-4 w-4" />
              <span>Open Cheatsheets</span>
            </motion.button>
          </div>
        </div>

        {/* Simple Stats Summary */}
        <div className="interactive-card flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Overall Progress
            </span>
            <span className="font-mono text-lg font-bold" style={{ color: 'var(--accent)' }}>
              {pct}%
            </span>
          </div>

          <div className="my-4 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <StatBox
              icon={<CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />}
              label="Solved Solo"
              value={soloCount}
            />
            <StatBox
              icon={<Lightbulb className="h-3.5 w-3.5" style={{ color: 'var(--warning)' }} />}
              label="With Hints"
              value={hintCount}
            />
            <StatBox
              icon={<Eye className="h-3.5 w-3.5" style={{ color: 'var(--danger)' }} />}
              label="Retry Later"
              value={reviewCount}
            />
            <StatBox
              icon={<Flame className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
              label="Day Streak"
              value={userState.streakDays}
            />
          </div>

          <div className="mt-4 flex items-center justify-between border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
            {justReset ? (
              <span className="text-xs font-medium" style={{ color: 'var(--success)' }}>
                All learning progress reset.
              </span>
            ) : (
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Start fresh anytime
              </span>
            )}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setConfirmOpen(true)}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--danger-soft)]"
              style={{
                borderColor: hasAnyActivity ? 'var(--danger)' : 'var(--border)',
                color: hasAnyActivity ? 'var(--danger)' : 'var(--text-secondary)',
              }}
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Progress</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Practice by Level — 3 Levels (16 Questions Each) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Practice by Level
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Choose your comfort level across all 4 languages — {total} hands-on questions total.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((lvl) => {
            const qs = ALL_QUESTIONS.filter((q) => q.difficulty === lvl.id);
            const doneCount = qs.filter((q) => {
              const s = getQuestionProgress(userState, q.id).status;
              return s === 'solo' || s === 'with_hints' || s === 'viewed_answer';
            }).length;
            const lvlPct = Math.round((doneCount / qs.length) * 100);

            return (
              <motion.button
                key={lvl.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onOpenLevel(lvl.id)}
                style={{ borderRadius: 0 }}
                className="interactive-card group cursor-pointer p-5 text-left"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: lvl.accent }}
                  >
                    {lvl.badge}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </div>

                <h3 className="mt-3 text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {lvl.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {lvl.summary}
                </p>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span style={{ color: 'var(--text-muted)' }}>
                      {doneCount} / {qs.length} questions
                    </span>
                    <span style={{ color: lvl.accent }}>{lvlPct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${lvlPct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lvl.accent }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 4 Tracks Progress Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Skill Tracks
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {TRACKS.map((track) => {
            const qs = getQuestionsByTrack(track.id);
            const doneCount = qs.filter((q) => {
              const s = getQuestionProgress(userState, q.id).status;
              return s === 'solo' || s === 'with_hints' || s === 'viewed_answer';
            }).length;
            const trackPct = Math.round((doneCount / qs.length) * 100);

            return (
              <motion.button
                key={track.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onOpenTrack(track.id, 'all')}
                className="interactive-card group cursor-pointer p-5 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <TrackLogo track={track.id} size={22} />
                      <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {track.name}
                      </h3>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px]"
                        style={{
                          color: 'var(--text-muted)',
                          backgroundColor: 'var(--bg-subtle)',
                        }}
                      >
                        {track.shortTag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {track.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span style={{ color: 'var(--text-muted)' }}>
                      {doneCount} of {qs.length} questions done
                    </span>
                    <span style={{ color: track.colorVar }}>{trackPct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${trackPct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: track.colorVar }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Plain Topic Checklist — Kept completely square with sharp filter tabs */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            All Practice Questions ({filteredList.length})
          </h2>

          {/* Square Filter Tabs for Level & Track */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-surface)' }}
            >
              {(['all', 'Beginner', 'Easy', 'Core', 'Interview'] as const).map((lvl) => {
                const active = listLevelFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    data-active={active}
                    onClick={() => setListLevelFilter(lvl)}
                    className="sharp-tab cursor-pointer border-r px-3 py-1.5 text-xs font-medium last:border-r-0"
                    style={{
                      borderColor: 'var(--border)',
                      color: active ? 'var(--accent)' : 'var(--text-secondary)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    {lvl === 'all' ? 'All Levels' : lvl}
                  </button>
                );
              })}
            </div>

            <div
              ref={trackFilterRef}
              className="flex border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-surface)' }}
            >
              <button
                type="button"
                data-active={listTrackFilter === 'all'}
                onClick={() => {
                  setListTrackFilter('all');
                  setListTopicFilter('all');
                  setOpenTopicMenu(null);
                }}
                className="sharp-tab cursor-pointer border-r px-3 py-1.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border)',
                  color: listTrackFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  backgroundColor: listTrackFilter === 'all' ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                All Tracks
              </button>
              {TRACKS.map((t) => {
                const active = listTrackFilter === t.id;
                const menuOpen = openTopicMenu === t.id;
                const trackQs = getQuestionsByTrack(t.id);
                const topicGroups = TRACK_TOPIC_GROUPS[t.id];
                return (
                  <div key={t.id} className="relative flex items-stretch">
                    <button
                      type="button"
                      data-active={active}
                      onClick={() => {
                        setListTrackFilter(t.id);
                        if (listTrackFilter !== t.id) setListTopicFilter('all');
                        setOpenTopicMenu(menuOpen ? null : t.id);
                      }}
                      className="sharp-tab flex cursor-pointer items-center gap-1.5 border-r px-2.5 py-1.5 text-xs font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        backgroundColor: active || menuOpen ? 'var(--accent-soft)' : 'transparent',
                      }}
                    >
                      <TrackLogo track={t.id} size={13} />
                      <span className="hidden sm:inline">{t.name}</span>
                      <ChevronDown
                        className="h-3 w-3 transition-transform duration-150"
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
                          className="absolute top-full right-0 z-40 mt-0.5 w-60 border py-1.5 shadow-xl"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                          }}
                        >
                          <div
                            className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {t.name} Topics
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setListTrackFilter(t.id);
                              setListTopicFilter('all');
                              setOpenTopicMenu(null);
                            }}
                            className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--bg-hover)]"
                            style={{
                              color: active && listTopicFilter === 'all' ? 'var(--accent)' : 'var(--text-primary)',
                              fontWeight: active && listTopicFilter === 'all' ? 600 : 400,
                            }}
                          >
                            <span>All {t.name} Topics</span>
                            <span className="flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {trackQs.length}
                              {active && listTopicFilter === 'all' && <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
                            </span>
                          </button>
                          <div className="my-1 border-t" style={{ borderColor: 'var(--border)' }} />
                          {topicGroups.map((group) => {
                            const count = trackQs.filter((q) => getQuestionTopicGroup(q) === group.id).length;
                            if (count === 0) return null;
                            const isSelected = active && listTopicFilter === group.id;
                            return (
                              <button
                                key={group.id}
                                type="button"
                                onClick={() => {
                                  setListTrackFilter(t.id);
                                  setListTopicFilter(group.id);
                                  setOpenTopicMenu(null);
                                }}
                                className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--bg-hover)]"
                                style={{
                                  color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                                  fontWeight: isSelected ? 600 : 400,
                                }}
                              >
                                <span className="truncate pr-2">{group.label}</span>
                                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                  {count}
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
          </div>
        </div>

        {/* Active Topic Pill on Overview when a topic is filtered */}
        {listTrackFilter !== 'all' && listTopicFilter !== 'all' && (
          <div className="flex items-center gap-2 text-xs">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <span>
                {TRACK_MAP[listTrackFilter].name} · {getTopicGroupLabel(listTrackFilter, listTopicFilter)}
              </span>
              <button
                type="button"
                onClick={() => setListTopicFilter('all')}
                className="cursor-pointer rounded-full p-0.5 hover:bg-black/10"
                title="Clear topic filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          </div>
        )}

        <div
          className="overflow-hidden border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          <div>
            {filteredList.map((q) => {
              const p = getQuestionProgress(userState, q.id);
              const track = TRACK_MAP[q.track];
              return (
                <motion.button
                  key={q.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => onStartQuestion(q.id, listLevelFilter, listTopicFilter)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 border-b px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-[var(--bg-hover)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <StatusDot status={p.status} />
                    <span className="flex w-28 shrink-0 items-center gap-2">
                      <TrackLogo track={q.track} size={16} />
                      <span
                        className="font-mono text-[11px] font-semibold uppercase"
                        style={{ color: track.colorVar }}
                      >
                        {track.name}
                      </span>
                    </span>
                    <span
                      className="hidden w-20 shrink-0 rounded-full px-2 py-0.5 text-center text-[10px] font-medium sm:inline-block"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color:
                          q.difficulty === 'Beginner'
                            ? 'var(--success)'
                            : q.difficulty === 'Easy'
                              ? 'var(--accent)'
                              : q.difficulty === 'Core'
                                ? 'var(--warning)'
                                : 'var(--danger)',
                      }}
                    >
                      {q.difficulty}
                    </span>
                    <div className="truncate">
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {q.title}
                      </span>
                      <span className="ml-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                        · {q.topic}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    <StatusBadge status={p.status} />
                    <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
      {/* Confirm Reset Warning Modal */}
      <AnimatePresence>
        {confirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[3px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reset-dialog-title"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
                >
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="reset-dialog-title"
                    className="text-base font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Reset all learning progress?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    This will erase all solved questions, saved code drafts, unlocked hints, revealed answers, and
                    your streak across Python, Linux, SQL, and PowerShell.
                  </p>
                  <p className="mt-2 text-xs font-semibold" style={{ color: 'var(--danger)' }}>
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setConfirmOpen(false)}
                  className="cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirmReset}
                  className="cursor-pointer rounded-full px-4 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: 'var(--danger)' }}
                >
                  Yes, Reset Everything
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div
      className="rounded-xl p-3"
      style={{ backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 font-mono text-base font-bold" style={{ color: 'var(--text-primary)' }}>
        {value}
      </div>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  if (status === 'solo') return <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />;
  if (status === 'with_hints') return <Lightbulb className="h-4 w-4 shrink-0" style={{ color: 'var(--warning)' }} />;
  if (status === 'viewed_answer') return <Eye className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} />;
  return <Circle className="h-4 w-4 shrink-0" style={{ color: 'var(--border-strong)' }} />;
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'solo') {
    return (
      <span className="rounded-full px-2.5 py-0.5 font-medium" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}>
        Solved Solo
      </span>
    );
  }
  if (status === 'with_hints') {
    return (
      <span className="rounded-full px-2.5 py-0.5 font-medium" style={{ backgroundColor: 'var(--warning-soft)', color: 'var(--warning)' }}>
        With Hints
      </span>
    );
  }
  if (status === 'viewed_answer') {
    return (
      <span className="rounded-full px-2.5 py-0.5 font-medium" style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}>
        Retry Solo
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span className="rounded-full px-2.5 py-0.5 font-medium" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
        In Progress
      </span>
    );
  }
  return <span style={{ color: 'var(--text-muted)' }}>Not started</span>;
}
