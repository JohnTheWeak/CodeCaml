import { ArrowRight, Check, Copy, Download, Moon, Search, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CHEATSHEETS } from '../data/cheatsheets';
import { TRACKS, TRACK_MAP } from '../data/tracks';
import type { CheatsheetItem, ThemeMode, TrackId } from '../types';
import { HighlightedCode } from './CodeHighlighter';
import { InlineText } from './InlineText';
import { TrackLogo } from './TrackLogo';

interface LearningCenterPageProps {
  theme: ThemeMode;
  onStartQuestion: (questionId: string) => void;
  initialTrack?: TrackId | 'all';
}

interface TrackHandoutMeta {
  titleMain: string;
  titleSub: string;
  intro: string;
  accentHex: string;
  swatchBg: string;
  swatchBorder: string;
  colophon: string;
}

const HANDOUT_META: Record<TrackId, TrackHandoutMeta> = {
  python: {
    titleMain: 'Python',
    titleSub: 'for scripting',
    intro:
      'Essential Python 3 patterns for automation, log parsing, data cleanup, and technical interviews — clear enough to recall from memory.',
    accentHex: '#2b6cb0',
    swatchBg: 'rgba(43, 108, 176, 0.06)',
    swatchBorder: 'rgba(43, 108, 176, 0.35)',
    colophon: 'CodeCaml Reference Handout · Python 3 · Print-ready A4 Landscape',
  },
  linux: {
    titleMain: 'Linux Bash',
    titleSub: 'for operations',
    intro:
      'Everyday Linux command-line tools for navigating servers, slicing logs with pipes, checking services, and handling errors safely.',
    accentHex: '#c07119',
    swatchBg: 'rgba(192, 113, 25, 0.07)',
    swatchBorder: 'rgba(192, 113, 25, 0.38)',
    colophon: 'CodeCaml Reference Handout · Linux Bash · Print-ready A4 Landscape',
  },
  sql: {
    titleMain: 'SQL',
    titleSub: 'for querying',
    intro:
      'Core relational query patterns from SELECT and NULL-safe filters to LEFT JOINs, CTEs, window functions, and safe UPDATEs.',
    accentHex: '#6b46c1',
    swatchBg: 'rgba(107, 70, 193, 0.06)',
    swatchBorder: 'rgba(107, 70, 193, 0.35)',
    colophon: 'CodeCaml Reference Handout · ANSI / SQLite SQL · Print-ready A4 Landscape',
  },
  powershell: {
    titleMain: 'PowerShell',
    titleSub: 'for automation',
    intro:
      'Object-pipeline automation patterns, dash operators, structured JSON reports, strict error handling, and Public/Private modules.',
    accentHex: '#0071e3',
    swatchBg: 'rgba(0, 113, 227, 0.06)',
    swatchBorder: 'rgba(0, 113, 227, 0.35)',
    colophon: 'CodeCaml Reference Handout · PowerShell 7 · Print-ready A4 Landscape',
  },
};

function distributeIntoThreeColumns(
  items: CheatsheetItem[],
  useExplicitColumns: boolean
): [CheatsheetItem[], CheatsheetItem[], CheatsheetItem[]] {
  if (useExplicitColumns && items.every((i) => i.column === 1 || i.column === 2 || i.column === 3)) {
    return [
      items.filter((i) => i.column === 1),
      items.filter((i) => i.column === 2),
      items.filter((i) => i.column === 3),
    ];
  }
  if (items.length <= 3) return [items, [], []];
  const col1Count = Math.ceil(items.length / 3);
  const remaining = items.slice(col1Count);
  const col2Count = Math.ceil(remaining.length / 2);
  return [
    items.slice(0, col1Count),
    remaining.slice(0, col2Count),
    remaining.slice(col2Count),
  ];
}

export function LearningCenterPage({
  theme,
  onStartQuestion,
  initialTrack = 'all',
}: LearningCenterPageProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId | 'all'>(initialTrack);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [codeTheme, setCodeTheme] = useState<ThemeMode>('light');
  const [isPrinting, setIsPrinting] = useState(false);

  void theme;

  // Ensure printed PDF always uses crisp Light syntax highlighting even if user toggled Dark
  useEffect(() => {
    const onBeforePrint = () => setIsPrinting(true);
    const onAfterPrint = () => {
      setIsPrinting(false);
      document.title = 'CodeCaml';
    };
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, []);

  const effectiveCodeTheme: ThemeMode = isPrinting ? 'light' : codeTheme;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEATSHEETS.filter((item) => {
      if (selectedTrack !== 'all' && item.track !== selectedTrack) return false;
      if (!q) return true;
      return (
        item.goal.toLowerCase().includes(q) ||
        item.syntax.toLowerCase().includes(q) ||
        item.plainTip.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedTrack, query]);

  const sheetsByTrack = useMemo(() => {
    const trackOrder: TrackId[] =
      selectedTrack === 'all' ? ['python', 'linux', 'sql', 'powershell'] : [selectedTrack];
    return trackOrder
      .map((tId) => ({
        trackId: tId,
        items: filtered.filter((item) => item.track === tId),
      }))
      .filter((s) => s.items.length > 0);
  }, [filtered, selectedTrack]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  const handleDownloadPdf = () => {
    const label =
      selectedTrack === 'all'
        ? 'CodeCaml-All-Cheatsheets'
        : `CodeCaml-${TRACK_MAP[selectedTrack].name}-Cheatsheet`;
    document.title = label;
    setIsPrinting(true);
    // Let React paint crisp Light syntax colors before opening the browser Save-as-PDF dialog
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const pdfButtonLabel =
    selectedTrack === 'all'
      ? 'Download All (4-Page PDF)'
      : `Download ${TRACK_MAP[selectedTrack].name} PDF`;

  return (
    <div className="cheatsheet-page-wrap mx-auto max-w-[1360px] space-y-5 px-4 py-7 sm:px-6">
      {/* Top Toolbar (hidden when printing/exporting PDF) */}
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            CodeCaml Reference Sheets
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Printable Textbook Cheatsheets
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Compact 3-column handouts designed for quick scanning, memory recall, and clean A4 Landscape PDF printing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Code Strip Light / Dark Toggle */}
          <button
            type="button"
            onClick={() => setCodeTheme((t) => (t === 'light' ? 'dark' : 'light'))}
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
          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter patterns..."
              className="w-full rounded-lg border py-2 pr-3 pl-8.5 text-xs outline-none transition-colors focus:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          {/* Primary Vector PDF Download Button */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={sheetsByTrack.length === 0}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>{pdfButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* Sharp Square Track Filter Tabs (hidden on print) */}
      <div
        className="no-print flex flex-wrap border-b"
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
          All Handouts ({CHEATSHEETS.length})
        </button>
        {TRACKS.map((track) => {
          const active = selectedTrack === track.id;
          const count = CHEATSHEETS.filter((c) => c.track === track.id).length;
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

      {/* Printable Textbook Handout Sheets */}
      {sheetsByTrack.length === 0 ? (
        <div
          className="border p-10 text-center text-sm"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          No cheatsheet items match &quot;{query}&quot;. Try &quot;loop&quot;, &quot;join&quot;, &quot;grep&quot;, or &quot;module&quot;.
        </div>
      ) : (
        <div className="cheatsheet-sheets-stack space-y-8">
          {sheetsByTrack.map(({ trackId, items }) => {
            const meta = HANDOUT_META[trackId];
            const [col1, col2, col3] = distributeIntoThreeColumns(items, !query.trim());
            const columns = [col1, col2, col3];

            return (
              <section
                key={trackId}
                className="cheatsheet-sheet border p-6 shadow-sm sm:p-8 lg:p-9"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="cheatsheet-grid-3 grid grid-cols-1 gap-x-7 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
                  {columns.map((colItems, colIdx) => {
                    let colStep = 0;
                    let colLastCategory = '';
                    return (
                      <div key={colIdx} className="cheatsheet-col flex min-w-0 flex-col gap-3.5">
                        {/* Iconic Matplotlib-style Handout Title Header at Top of Column 1 */}
                        {colIdx === 0 && (
                          <div className="pb-0.5">
                            <h2 className="cheatsheet-title flex flex-wrap items-baseline gap-2 text-[25px] leading-none tracking-tight">
                              <span className="font-extrabold" style={{ color: 'var(--text-primary)' }}>
                                {meta.titleMain}
                              </span>
                              <span className="font-light" style={{ color: meta.accentHex }}>
                                {meta.titleSub}
                              </span>
                            </h2>
                            <p
                              className="cheatsheet-intro mt-2 text-[12px] leading-[1.5]"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {meta.intro}
                            </p>
                          </div>
                        )}

                        {colItems.map((item) => {
                          const isNumberedFoundation = colIdx === 0 && colStep < 3;
                          if (isNumberedFoundation) colStep += 1;
                          const currentStep = colStep;

                          const showCategoryHeader =
                            !isNumberedFoundation && item.category !== colLastCategory;
                          colLastCategory = item.category;

                          const isDarkCode = effectiveCodeTheme === 'dark';
                          const codeStripBg = isDarkCode ? '#1e2228' : '#f1f3f5';

                          return (
                            <div key={item.id} className="cheatsheet-entry flex flex-col gap-1.5">
                              {/* Category Heading (always shown cleanly at start of each category/column) */}
                              {showCategoryHeader && (
                                <h3
                                  className="cheatsheet-cat pt-1 text-[14.5px] font-bold tracking-tight"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {item.category}
                                </h3>
                              )}

                              {/* Item Header: Numbered Square Step Badge (Col 1) or Crisp Subheading */}
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-2">
                                  {isNumberedFoundation && (
                                    <span
                                      className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center border font-mono text-[10px] font-semibold"
                                      style={{
                                        borderColor: 'var(--border-strong)',
                                        color: 'var(--text-primary)',
                                      }}
                                    >
                                      {currentStep}
                                    </span>
                                  )}
                                  <span
                                    className="cheatsheet-goal truncate text-[12.5px] font-semibold"
                                    style={{ color: 'var(--text-primary)' }}
                                  >
                                    {item.goal}
                                  </span>
                                </div>

                                <div className="no-print flex shrink-0 items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(item.id, item.syntax)}
                                    title="Copy pattern"
                                    className="flex cursor-pointer items-center gap-1 text-[11px] transition-opacity hover:opacity-75"
                                    style={{
                                      color: copiedId === item.id ? 'var(--success)' : 'var(--text-muted)',
                                    }}
                                  >
                                    {copiedId === item.id ? (
                                      <Check className="h-3 w-3" />
                                    ) : (
                                      <Copy className="h-3 w-3" />
                                    )}
                                  </button>
                                  {item.relatedQuestionId && (
                                    <button
                                      type="button"
                                      onClick={() => onStartQuestion(item.relatedQuestionId!)}
                                      title="Practice this pattern"
                                      className="flex cursor-pointer items-center gap-0.5 text-[11px] font-medium hover:underline"
                                      style={{ color: 'var(--accent)' }}
                                    >
                                      <span>Try</span>
                                      <ArrowRight className="h-2.5 w-2.5" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* Paired Flat Code Strip + Right Mini Output Swatch Box */}
                              <div className="flex items-stretch gap-1.5">
                                <pre
                                  className="cheatsheet-code-strip min-w-0 flex-1 whitespace-pre-wrap break-words px-2.5 py-2 font-mono text-[10.5px] leading-[1.48]"
                                  style={{ backgroundColor: codeStripBg }}
                                >
                                  <HighlightedCode
                                    code={item.syntax}
                                    track={item.track}
                                    theme={effectiveCodeTheme}
                                  />
                                </pre>

                                {item.miniPreview && (
                                  <div
                                    className="cheatsheet-swatch flex w-[84px] shrink-0 items-center justify-center border px-1.5 py-1 text-center font-mono text-[9px] leading-[1.3] whitespace-pre-line"
                                    style={{
                                      backgroundColor: meta.swatchBg,
                                      borderColor: meta.swatchBorder,
                                      color: 'var(--text-primary)',
                                    }}
                                  >
                                    {item.miniPreview}
                                  </div>
                                )}
                              </div>

                              {/* Concise Textbook Tip */}
                              <p
                                className="cheatsheet-tip text-[11px] leading-[1.45]"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                <InlineText text={item.plainTip} />
                              </p>
                            </div>
                          );
                        })}

                        {/* Handout Colophon at bottom of Column 3 */}
                        {colIdx === 2 && (
                          <footer
                            className="cheatsheet-colophon mt-auto border-t pt-2.5 font-mono text-[10px] leading-relaxed"
                            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                          >
                            {meta.colophon}
                          </footer>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
