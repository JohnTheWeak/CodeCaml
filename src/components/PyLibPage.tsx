import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, Search, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PYLIB_CATEGORIES,
  PYTHON_LIBRARIES,
  type PyLibCategory,
} from '../data/pylibs';
import type { ThemeMode } from '../types';
import { EDITOR_PALETTE, HighlightedCode } from './CodeHighlighter';
import { InlineText } from './InlineText';
import { TrackLogo } from './TrackLogo';

export function PyLibPage() {
  const [selectedCategory, setSelectedCategory] = useState<PyLibCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('psutil');
  const [codeTheme, setCodeTheme] = useState<ThemeMode>('dark');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PYTHON_LIBRARIES.filter((lib) => {
      if (selectedCategory !== 'all' && lib.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        lib.name.toLowerCase().includes(q) ||
        lib.tagline.toLowerCase().includes(q) ||
        lib.explanation.toLowerCase().includes(q) ||
        lib.category.toLowerCase().includes(q) ||
        lib.bestFor.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1400);
  };

  const palette = EDITOR_PALETTE[codeTheme];

  return (
    <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <TrackLogo track="python" size={18} />
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              PyLib · Python Library Guide
            </p>
          </div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Practical Python Libraries
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Click any library below to expand what it does, how to install it, its top functions, and a quick example.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCodeTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            className="cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            Code: {codeTheme === 'dark' ? 'Dark' : 'Light'}
          </button>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search library or task (e.g. Excel, API)..."
              className="w-full rounded-xl border py-2 pr-3 pl-9 text-sm outline-none transition-colors focus:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Completely Square / Sharp Category Tabs */}
      <div
        className="flex flex-wrap border-b"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-surface)' }}
      >
        <button
          type="button"
          data-active={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className="sharp-tab cursor-pointer border-r px-5 py-3 text-sm font-medium"
          style={{
            borderColor: 'var(--border)',
            color: selectedCategory === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
            backgroundColor: selectedCategory === 'all' ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          All ({PYTHON_LIBRARIES.length})
        </button>

        {PYLIB_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const count = PYTHON_LIBRARIES.filter((l) => l.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              data-active={active}
              onClick={() => setSelectedCategory(cat)}
              className="sharp-tab flex cursor-pointer items-center gap-2 border-r px-5 py-3 text-sm font-medium"
              style={{
                borderColor: 'var(--border)',
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
              }}
            >
              <span>{cat}</span>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Square Expandable Row List (matching All Practice Questions layout) */}
      {filtered.length === 0 ? (
        <div
          className="border p-10 text-center text-sm"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          No Python libraries match &quot;{query}&quot;. Try &quot;json&quot;, &quot;csv&quot;, &quot;api&quot;, or &quot;excel&quot;.
        </div>
      ) : (
        <div
          className="overflow-hidden border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          {filtered.map((lib) => {
            const isOpen = expandedId === lib.id;
            return (
              <div
                key={lib.id}
                className="border-b last:border-b-0"
                style={{ borderColor: 'var(--border)' }}
              >
                {/* Clickable Row Header */}
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  onClick={() => setExpandedId(isOpen ? null : lib.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--bg-hover)]"
                  style={{
                    backgroundColor: isOpen ? 'var(--bg-hover)' : 'transparent',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <TrackLogo track="python" size={16} />

                    <span
                      className="w-32 shrink-0 font-mono text-sm font-semibold"
                      style={{ color: 'var(--track-python)' }}
                    >
                      {lib.name}
                    </span>

                    <span
                      className="hidden w-16 shrink-0 rounded-full px-2 py-0.5 text-center text-[10px] font-semibold sm:inline-block"
                      style={{
                        backgroundColor: lib.builtin ? 'var(--success-soft)' : 'var(--accent-soft)',
                        color: lib.builtin ? 'var(--success)' : 'var(--accent)',
                      }}
                    >
                      {lib.builtin ? 'Built-in' : 'pip'}
                    </span>

                    <span
                      className="hidden w-24 shrink-0 text-xs md:inline-block"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {lib.category}
                    </span>

                    <span className="truncate text-sm" style={{ color: 'var(--text-primary)' }}>
                      {lib.tagline}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <span className="hidden sm:inline">{isOpen ? 'Hide' : 'Details'}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </div>
                </motion.button>

                {/* Expandable Details Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg-subtle)',
                      }}
                    >
                      <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-12">
                        {/* Left: Plain Explanation + Key Functions */}
                        <div className="space-y-4 lg:col-span-7">
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                              What {lib.name} does
                            </div>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                              <InlineText text={lib.explanation} />
                            </p>
                            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              <strong>Best for:</strong> {lib.bestFor}
                            </p>
                          </div>

                          {/* Install / Import Bar */}
                          <div
                            className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5"
                            style={{ backgroundColor: 'var(--bg-surface)' }}
                          >
                            <div className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--text-primary)' }}>
                              <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              <span>
                                <InlineText text={lib.installCmd} />
                              </span>
                            </div>
                            {!lib.builtin && (
                              <button
                                type="button"
                                onClick={() => handleCopy(`${lib.id}-install`, lib.installCmd)}
                                className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px]"
                                style={{
                                  backgroundColor: 'var(--bg-subtle)',
                                  color: copiedKey === `${lib.id}-install` ? 'var(--success)' : 'var(--text-secondary)',
                                }}
                              >
                                {copiedKey === `${lib.id}-install` ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                <span>{copiedKey === `${lib.id}-install` ? 'Copied' : 'Copy'}</span>
                              </button>
                            )}
                          </div>

                          {/* Common Functions / Tools */}
                          <div className="space-y-2">
                            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                              Common tools inside {lib.name}
                            </div>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {lib.keyTools.map((tool) => (
                                <div
                                  key={tool.name}
                                  className="rounded-xl p-3"
                                  style={{ backgroundColor: 'var(--bg-surface)' }}
                                >
                                  <code
                                    className="block font-mono text-xs font-semibold"
                                    style={{ color: 'var(--accent)' }}
                                  >
                                    {tool.name}
                                  </code>
                                  <span className="mt-1 block text-xs" style={{ color: 'var(--text-secondary)' }}>
                                    <InlineText text={tool.desc} />
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right: IDE Syntax-Highlighted Example */}
                        <div className="flex flex-col lg:col-span-5">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                              Quick Example
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(`${lib.id}-code`, lib.example)}
                              className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px]"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                color: copiedKey === `${lib.id}-code` ? 'var(--success)' : 'var(--text-secondary)',
                              }}
                            >
                              {copiedKey === `${lib.id}-code` ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              <span>{copiedKey === `${lib.id}-code` ? 'Copied' : 'Copy code'}</span>
                            </button>
                          </div>
                          <pre
                            className="flex-1 overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed transition-colors"
                            style={{
                              backgroundColor: palette.bg,
                              borderColor: palette.border,
                            }}
                          >
                            <HighlightedCode code={lib.example} track="python" theme={codeTheme} />
                          </pre>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
