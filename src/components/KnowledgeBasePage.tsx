import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { KNOWLEDGE_ARTICLES, type KnowledgeArticle } from '../data/knowledgeBase';
import { getQuestionById } from '../data/questions';
import { TRACKS, TRACK_MAP } from '../data/tracks';
import type { ThemeMode, TrackId } from '../types';
import { getTopicGroupLabel } from '../utils/topicGroups';
import { HighlightedCode } from './CodeHighlighter';
import { InlineText } from './InlineText';
import { InteractiveVisual } from './InteractiveVisual';
import { TrackLogo } from './TrackLogo';

interface KnowledgeBasePageProps {
  onPracticeTopic: (track: TrackId, topicGroupId: string) => void;
  onStartQuestion: (questionId: string) => void;
}

interface SidebarGroup {
  key: string;
  track: TrackId;
  label: string;
  articles: KnowledgeArticle[];
}

const CODE_LANG_LABEL: Record<TrackId, string> = {
  python: 'python',
  linux: 'bash',
  sql: 'sql',
  powershell: 'powershell',
};

const KB_CODE_THEME_KEY = 'codecaml_kb_code_theme';

function loadSavedCodeTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(KB_CODE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

interface KBCodeBlockProps {
  code: string;
  track: TrackId;
  codeTheme: ThemeMode;
  onToggleCodeTheme: () => void;
  label?: string;
  accent?: 'neutral' | 'danger' | 'success';
  copied: boolean;
  onCopy: () => void;
}

function KBCodeBlock({
  code,
  track,
  codeTheme,
  onToggleCodeTheme,
  label,
  accent = 'neutral',
  copied,
  onCopy,
}: KBCodeBlockProps) {
  const isDark = codeTheme === 'dark';
  const surfaceBg = isDark ? '#1e2228' : '#f7f8fa';
  const headerBg = isDark ? '#181b20' : '#eff1f5';
  const borderColor =
    accent === 'danger'
      ? isDark
        ? 'rgba(224, 108, 117, 0.45)'
        : 'rgba(215, 58, 73, 0.35)'
      : accent === 'success'
        ? isDark
          ? 'rgba(152, 195, 121, 0.45)'
          : 'rgba(22, 138, 69, 0.35)'
        : isDark
          ? '#303640'
          : 'rgba(0, 0, 0, 0.1)';
  const mutedColor = isDark ? '#8b949e' : '#57606a';
  const labelColor =
    accent === 'danger'
      ? isDark
        ? '#f28b94'
        : '#c92a2a'
      : accent === 'success'
        ? isDark
          ? '#98c379'
          : '#16794b'
        : mutedColor;

  return (
    <div
      className="min-w-0 overflow-hidden rounded-lg border transition-colors"
      style={{ backgroundColor: surfaceBg, borderColor }}
    >
      {/* Crisp Terminal / Listing Header with Light/Dark Toggle & Copy */}
      <div
        className="flex items-center justify-between gap-2 border-b px-3.5 py-1.5 text-[11px]"
        style={{ backgroundColor: headerBg, borderColor }}
      >
        <span className="font-mono font-semibold tracking-wide" style={{ color: labelColor }}>
          {label ?? CODE_LANG_LABEL[track]}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleCodeTheme}
            title={isDark ? 'Switch code blocks to Light mode' : 'Switch code blocks to Dark mode'}
            className="flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-sans text-[11px] transition-opacity hover:opacity-80"
            style={{ color: mutedColor }}
          >
            {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <span style={{ color: borderColor }}>|</span>

          <button
            type="button"
            onClick={onCopy}
            className="flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-sans text-[11px] transition-opacity hover:opacity-80"
            style={{ color: copied ? 'var(--success)' : mutedColor }}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.65]">
        <HighlightedCode code={code} track={track} theme={codeTheme} />
      </pre>
    </div>
  );
}

export function KnowledgeBasePage({ onPracticeTopic, onStartQuestion }: KnowledgeBasePageProps) {
  const readerTopRef = useRef<HTMLDivElement | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<TrackId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(KNOWLEDGE_ARTICLES[0].id);
  const [codeTheme, setCodeTheme] = useState<ThemeMode>(loadSavedCodeTheme);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleCodeTheme = () => {
    setCodeTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(KB_CODE_THEME_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((a) => {
      if (selectedTrack !== 'all' && a.track !== selectedTrack) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.mentalModel.toLowerCase().includes(q) ||
        a.styleGuide.title.toLowerCase().includes(q) ||
        a.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.body.toLowerCase().includes(q) ||
            (s.code ?? '').toLowerCase().includes(q)
        ) ||
        a.gotchas.some((g) => g.mistake.toLowerCase().includes(q) || g.fix.toLowerCase().includes(q)) ||
        a.interviewTips.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedTrack, query]);

  // Group sidebar articles by track + topic group in learning order
  const sidebarGroups = useMemo(() => {
    const groups: SidebarGroup[] = [];
    for (const art of filteredArticles) {
      const baseKey = `${art.track}:${art.topicGroupId}`;
      const last = groups[groups.length - 1];
      if (last && last.key.startsWith(`${baseKey}#`)) {
        last.articles.push(art);
      } else {
        groups.push({
          key: `${baseKey}#${groups.length}`,
          track: art.track,
          label: getTopicGroupLabel(art.track, art.topicGroupId),
          articles: [art],
        });
      }
    }
    return groups;
  }, [filteredArticles]);

  const activeArticle =
    filteredArticles.find((a) => a.id === activeId) ??
    filteredArticles[0] ??
    KNOWLEDGE_ARTICLES[0];

  const activeIdx = filteredArticles.findIndex((a) => a.id === activeArticle.id);
  const prevArticle = activeIdx > 0 ? filteredArticles[activeIdx - 1] : null;
  const nextArticle =
    activeIdx >= 0 && activeIdx < filteredArticles.length - 1
      ? filteredArticles[activeIdx + 1]
      : null;

  const trackInfo = TRACK_MAP[activeArticle.track];
  const trackArticles = KNOWLEDGE_ARTICLES.filter((a) => a.track === activeArticle.track);
  const chapterNumber = trackArticles.findIndex((a) => a.id === activeArticle.id) + 1;
  const practiceQuestions = (activeArticle.practiceQuestionIds ?? [])
    .map((id) => getQuestionById(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const openArticle = (id: string) => {
    setActiveId(id);
    // Ensure the group containing this article is expanded
    const grp = sidebarGroups.find((g) => g.articles.some((a) => a.id === id));
    if (grp && collapsedGroups[grp.key]) {
      setCollapsedGroups((prev) => ({ ...prev, [grp.key]: false }));
    }
    readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allGroupsCollapsed =
    sidebarGroups.length > 0 && sidebarGroups.every((g) => Boolean(collapsedGroups[g.key]));

  const toggleAllGroups = () => {
    if (allGroupsCollapsed) {
      setCollapsedGroups({});
    } else {
      const next: Record<string, boolean> = {};
      for (const g of sidebarGroups) next[g.key] = true;
      setCollapsedGroups(next);
    }
  };

  // Keep selection valid when filters change
  useEffect(() => {
    if (filteredArticles.length > 0 && !filteredArticles.some((a) => a.id === activeId)) {
      setActiveId(filteredArticles[0].id);
    }
  }, [filteredArticles, activeId]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1400);
  };

  return (
    <div className="mx-auto max-w-[1360px] space-y-5 px-4 py-7 sm:px-6">
      {/* Compact Editorial Top Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            CodeCaml Reference Handbook
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Knowledge Base
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Clear, chapter-by-chapter guides to Python, Linux, SQL, and PowerShell.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Code Terminal Theme Toggle (Light / Dark) */}
          <button
            type="button"
            onClick={toggleCodeTheme}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--bg-hover)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {codeTheme === 'light' ? (
              <Sun className="h-3.5 w-3.5" style={{ color: 'var(--warning)' }} />
            ) : (
              <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            )}
            <span>Code: {codeTheme === 'light' ? 'Light' : 'Dark'}</span>
          </button>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search handbook..."
              className="w-full rounded-lg border py-2 pr-3 pl-8.5 text-xs outline-none transition-colors focus:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Sharp Square Track Filter Tabs */}
      <div
        className="flex flex-wrap border-b"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-surface)' }}
      >
        <button
          type="button"
          data-active={selectedTrack === 'all'}
          onClick={() => setSelectedTrack('all')}
          className="sharp-tab cursor-pointer border-r px-5 py-3 text-sm font-medium"
          style={{
            borderColor: 'var(--border)',
            color: selectedTrack === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
            backgroundColor: selectedTrack === 'all' ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          All Guides ({KNOWLEDGE_ARTICLES.length})
        </button>

        {TRACKS.map((track) => {
          const active = selectedTrack === track.id;
          const count = KNOWLEDGE_ARTICLES.filter((a) => a.track === track.id).length;
          return (
            <button
              key={track.id}
              type="button"
              data-active={active}
              onClick={() => setSelectedTrack(track.id)}
              className="sharp-tab flex cursor-pointer items-center gap-2 border-r px-5 py-3 text-sm font-medium"
              style={{
                borderColor: 'var(--border)',
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
              }}
            >
              <TrackLogo track={track.id} size={16} />
              <span>{track.name}</span>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Reader Layout (Collapsible Left Contents + Calm Textbook Column) */}
      {filteredArticles.length === 0 ? (
        <div
          className="border p-10 text-center text-sm"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          No handbook chapters match &quot;{query}&quot;. Try searching &quot;dict&quot;, &quot;awk&quot;, &quot;LEFT JOIN&quot;, or &quot;try&quot;.
        </div>
      ) : (
        <div className="flex flex-col items-start gap-6 lg:flex-row">
          {/* Smoothly Expandable / Collapsible Square Left Contents Bar */}
          <aside
            className={`shrink-0 overflow-hidden border transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:w-full lg:sticky lg:top-20 ${
              sidebarOpen ? 'lg:w-[320px]' : 'lg:w-[44px]'
            }`}
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            {!sidebarOpen ? (
              /* Collapsed Rail View — lives right on the left Contents bar */
              <motion.button
                key="kb-rail-collapsed"
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSidebarOpen(true)}
                title="Expand contents"
                aria-label="Expand contents"
                className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 transition-colors hover:bg-[var(--bg-hover)] lg:flex-col lg:justify-start lg:gap-4 lg:px-0 lg:py-4"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
              >
                <span className="flex items-center gap-2 lg:flex-col lg:gap-3">
                  <PanelLeftOpen className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-widest lg:[writing-mode:vertical-rl] lg:rotate-180"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Contents ({filteredArticles.length})
                  </span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 lg:hidden" style={{ color: 'var(--text-muted)' }} />
              </motion.button>
            ) : (
              /* Expanded Contents Panel */
              <motion.div
                key="kb-rail-expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="w-full lg:w-[320px]"
              >
                <div
                  className="flex items-center justify-between border-b px-4 py-2.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Contents ({filteredArticles.length})
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleAllGroups}
                      className="cursor-pointer text-[11px] font-medium hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {allGroupsCollapsed ? 'Expand all' : 'Collapse all'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      title="Collapse contents"
                      aria-label="Collapse contents"
                      className="cursor-pointer rounded p-1 transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <PanelLeftClose className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
                  {sidebarGroups.map((group) => {
                    const t = TRACK_MAP[group.track];
                    const isCollapsed = !query.trim() && Boolean(collapsedGroups[group.key]);
                    const hasActive = group.articles.some((a) => a.id === activeArticle.id);
                    return (
                      <div key={group.key}>
                        <button
                          type="button"
                          onClick={() => toggleGroup(group.key)}
                          aria-expanded={!isCollapsed}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 border-b px-3.5 py-2 text-left transition-colors hover:bg-[var(--bg-hover)]"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--bg-subtle)',
                          }}
                        >
                          <span className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider">
                            <ChevronRight
                              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out ${
                                isCollapsed ? '' : 'rotate-90'
                              }`}
                              style={{ color: 'var(--text-muted)' }}
                            />
                            <TrackLogo track={group.track} size={12} />
                            {selectedTrack === 'all' && (
                              <span className="shrink-0" style={{ color: t.colorVar }}>
                                {t.name}
                              </span>
                            )}
                            {selectedTrack === 'all' && (
                              <span style={{ color: 'var(--text-muted)' }}>·</span>
                            )}
                            <span
                              className="truncate"
                              style={{ color: hasActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
                            >
                              {group.label}
                            </span>
                          </span>
                          <span
                            className="shrink-0 font-mono text-[10px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {group.articles.length}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {!isCollapsed && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              {group.articles.map((art) => {
                                const isSelected = art.id === activeArticle.id;
                                return (
                                  <button
                                    key={art.id}
                                    type="button"
                                    onClick={() => openArticle(art.id)}
                                    className="flex w-full cursor-pointer items-center justify-between gap-2 border-b border-l-2 py-2.5 pr-3.5 pl-6 text-left transition-colors hover:bg-[var(--bg-hover)]"
                                    style={{
                                      borderBottomColor: 'var(--border)',
                                      borderLeftColor: isSelected ? 'var(--accent)' : 'transparent',
                                      backgroundColor: isSelected ? 'var(--accent-soft)' : 'transparent',
                                    }}
                                  >
                                    <span
                                      className="min-w-0 truncate text-[13px] leading-snug"
                                      style={{
                                        color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                                        fontWeight: isSelected ? 600 : 400,
                                      }}
                                    >
                                      {art.title}
                                    </span>
                                    <span
                                      className="shrink-0 font-mono text-[10px]"
                                      style={{ color: 'var(--text-muted)' }}
                                    >
                                      {art.readMinutes}m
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
              </motion.div>
            )}
          </aside>

          {/* Textbook / Editorial Article Reader */}
          <article ref={readerTopRef} className="min-w-0 flex-1 scroll-mt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArticle.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="border px-6 py-8 sm:px-11 sm:py-10"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                {/* Textbook Chapter Running Header */}
                <header className="border-b pb-7" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wide"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span className="font-semibold uppercase" style={{ color: trackInfo.colorVar }}>
                        {trackInfo.name}
                      </span>
                      <span>/</span>
                      <span>{getTopicGroupLabel(activeArticle.track, activeArticle.topicGroupId)}</span>
                      <span>·</span>
                      <span>
                        Chapter {chapterNumber} of {trackArticles.length}
                      </span>
                      <span>·</span>
                      <span>{activeArticle.readMinutes} min read</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onPracticeTopic(activeArticle.track, activeArticle.topicGroupId)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>Practice this topic</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h2
                    className="mt-4 text-3xl font-bold leading-tight tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeArticle.title}
                  </h2>

                  <p
                    className="mt-2.5 max-w-[66ch] text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeArticle.subtitle}
                  </p>
                </header>

                {/* Editorial Lead / Mental Model (clean textbook blockquote, no SaaS box) */}
                <blockquote
                  className="mt-7 border-l-2 py-1 pl-5"
                  style={{ borderColor: 'var(--accent)' }}
                >
                  <div
                    className="font-mono text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    The Big Picture
                  </div>
                  <p
                    className="mt-1.5 text-[15px] leading-[1.75]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <InlineText text={activeArticle.mentalModel} />
                  </p>
                </blockquote>

                {/* Main Textbook Sections */}
                <div className="mt-9 space-y-9">
                  {activeArticle.sections.map((sec, idx) => (
                    <section key={idx} className="space-y-3.5">
                      <h3
                        className="text-lg font-bold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <InlineText text={sec.heading} />
                      </h3>

                      <p
                        className="text-[15px] leading-[1.78]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <InlineText text={sec.body} />
                      </p>

                      {sec.code && (
                        <div className="pt-0.5">
                          <KBCodeBlock
                            code={sec.code}
                            track={activeArticle.track}
                            codeTheme={codeTheme}
                            onToggleCodeTheme={toggleCodeTheme}
                            copied={copiedKey === `${activeArticle.id}-sec-${idx}`}
                            onCopy={() => handleCopy(`${activeArticle.id}-sec-${idx}`, sec.code!)}
                          />
                        </div>
                      )}

                      {sec.note && (
                        <p
                          className="border-l-2 py-0.5 pl-3.5 text-[13px] leading-relaxed"
                          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
                        >
                          <strong style={{ color: 'var(--text-secondary)' }}>Note: </strong>
                          <InlineText text={sec.note} />
                        </p>
                      )}
                    </section>
                  ))}
                </div>

                {/* Textbook Figure: Interactive Visual */}
                <figure className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
                  <figcaption
                    className="mb-3 font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Figure {chapterNumber}.1 — Interactive Diagram
                  </figcaption>
                  <InteractiveVisual visual={activeArticle.visual} />
                </figure>

                {/* Common Pitfalls — Numbered Textbook List */}
                {activeArticle.gotchas?.length > 0 && (
                  <section className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
                    <h3
                      className="text-lg font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Common Pitfalls
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                      Frequent mistakes engineers run into with this topic and how to avoid them.
                    </p>

                    <ol className="mt-5 divide-y" style={{ borderColor: 'var(--border)' }}>
                      {activeArticle.gotchas.map((g, gi) => (
                        <li
                          key={gi}
                          className="flex gap-4 py-4 first:pt-0 last:pb-0"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <span
                            className="mt-0.5 shrink-0 font-mono text-xs font-semibold"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {String(gi + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div
                              className="text-[15px] font-semibold leading-snug"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              <InlineText text={g.mistake} />
                            </div>
                            <p
                              className="text-sm leading-relaxed"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              <InlineText text={g.why} />
                            </p>
                            <p
                              className="text-sm leading-relaxed"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              <span className="font-semibold" style={{ color: 'var(--success)' }}>
                                Better:{' '}
                              </span>
                              <InlineText text={g.fix} />
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {/* Interview Notes — Calm Editorial Aside */}
                {activeArticle.interviewTips?.length > 0 && (
                  <aside
                    className="mt-10 border-t pt-8"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div
                      className="border-l-2 py-1 pl-5"
                      style={{ borderColor: 'var(--text-primary)' }}
                    >
                      <h3
                        className="font-mono text-xs font-semibold uppercase tracking-widest"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        In Technical Interviews
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {activeArticle.interviewTips.map((tip, ti) => (
                          <li
                            key={ti}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.7]"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <span
                              className="mt-0.5 shrink-0 font-mono text-xs"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              —
                            </span>
                            <span>
                              <InlineText text={tip} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </aside>
                )}

                {/* Style Guide — Writing Clean Code */}
                <section className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
                  <div
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Style Guide
                  </div>
                  <h3
                    className="mt-1 text-lg font-bold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeArticle.styleGuide.title}
                  </h3>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <KBCodeBlock
                      code={activeArticle.styleGuide.messyCode}
                      track={activeArticle.track}
                      codeTheme={codeTheme}
                      onToggleCodeTheme={toggleCodeTheme}
                      label="Avoid · Hard to read or risky"
                      accent="danger"
                      copied={copiedKey === `${activeArticle.id}-messy`}
                      onCopy={() =>
                        handleCopy(`${activeArticle.id}-messy`, activeArticle.styleGuide.messyCode)
                      }
                    />
                    <KBCodeBlock
                      code={activeArticle.styleGuide.cleanCode}
                      track={activeArticle.track}
                      codeTheme={codeTheme}
                      onToggleCodeTheme={toggleCodeTheme}
                      label="Prefer · Clean & readable"
                      accent="success"
                      copied={copiedKey === `${activeArticle.id}-clean`}
                      onCopy={() =>
                        handleCopy(`${activeArticle.id}-clean`, activeArticle.styleGuide.cleanCode)
                      }
                    />
                  </div>

                  <p
                    className="mt-4 text-[14px] leading-[1.75]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <strong style={{ color: 'var(--text-primary)' }}>Why this reads better: </strong>
                    <InlineText text={activeArticle.styleGuide.whyBetter} />
                  </p>

                  <ul className="mt-4 space-y-2">
                    {activeArticle.styleGuide.rules.map((rule, ri) => (
                      <li
                        key={ri}
                        className="flex items-start gap-2.5 text-[14px] leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span
                          className="mt-0.5 shrink-0 font-mono text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {ri + 1}.
                        </span>
                        <span>
                          <InlineText text={rule} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Chapter Exercises */}
                {practiceQuestions.length > 0 && (
                  <section className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
                    <h3
                      className="text-lg font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Exercises
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                      Apply what you just read in the interactive sandbox.
                    </p>

                    <div className="mt-4 overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
                      {practiceQuestions.map((pq) => (
                        <button
                          key={pq.id}
                          type="button"
                          onClick={() => onStartQuestion(pq.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 border-b px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-[var(--bg-hover)]"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-surface)' }}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className="w-16 shrink-0 font-mono text-[11px] font-medium"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {pq.difficulty}
                            </span>
                            <span
                              className="truncate text-sm font-medium"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {pq.title}
                            </span>
                          </span>
                          <span
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium"
                            style={{ color: 'var(--accent)' }}
                          >
                            <span>Solve</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* Classic Book Chapter Footer Navigation */}
                <nav
                  aria-label="Chapter navigation"
                  className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {prevArticle ? (
                    <button
                      type="button"
                      onClick={() => openArticle(prevArticle.id)}
                      className="group flex cursor-pointer items-center gap-2 text-left transition-colors"
                    >
                      <ArrowLeft
                        className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Previous
                        </div>
                        <div className="text-sm font-semibold group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                          {prevArticle.title}
                        </div>
                      </div>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextArticle && (
                    <button
                      type="button"
                      onClick={() => openArticle(nextArticle.id)}
                      className="group flex cursor-pointer items-center gap-2 text-right transition-colors"
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Next
                        </div>
                        <div className="text-sm font-semibold group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                          {nextArticle.title}
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      />
                    </button>
                  )}
                </nav>
              </motion.div>
            </AnimatePresence>
          </article>
        </div>
      )}
    </div>
  );
}
