import { useEffect, useRef } from 'react';
import type { ThemeMode, TrackId } from '../types';
import { type CompletionItem, getCompletions } from '../utils/completions';
import { EDITOR_PALETTE, HighlightedCode } from './CodeHighlighter';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onRun: () => void;
  track: TrackId;
  editorTheme: ThemeMode;
  autocompleteEnabled: boolean;
}

interface TabCycleState {
  start: number;
  end: number;
  cursor: number;
  items: CompletionItem[];
  index: number;
}

const AUTO_PAIRS: Record<string, string> = {
  '(': ')',
  '[': ']',
  '{': '}',
  '"': '"',
  "'": "'",
};

const CLOSING_CHARS = new Set([')', ']', '}', '"', "'"]);

export function CodeEditor({
  value,
  onChange,
  onRun,
  track,
  editorTheme,
  autocompleteEnabled,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const tabCycleRef = useRef<TabCycleState | null>(null);

  const palette = EDITOR_PALETTE[editorTheme];
  const lineCount = Math.max(10, value.split('\n').length);

  // Reset active Tab cycle when autocomplete is toggled or track changes
  useEffect(() => {
    tabCycleRef.current = null;
  }, [autocompleteEnabled, track]);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const { scrollTop, scrollLeft } = e.currentTarget;
    if (preRef.current) {
      preRef.current.scrollTop = scrollTop;
      preRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    tabCycleRef.current = null;
    onChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;

    // Run shortcut
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      tabCycleRef.current = null;
      onRun();
      return;
    }

    // Silent Tab autocomplete (no pop-out menu; press Tab again to cycle matches)
    if (e.key === 'Tab') {
      e.preventDefault();

      if (autocompleteEnabled && start === end) {
        const cycle = tabCycleRef.current;

        // Continue cycling through matches if cursor hasn't moved since last Tab
        if (cycle && cycle.cursor === start && cycle.items.length > 1) {
          const step = e.shiftKey ? -1 : 1;
          const nextIdx = (cycle.index + step + cycle.items.length) % cycle.items.length;
          const item = cycle.items[nextIdx];
          const next = value.slice(0, cycle.start) + item.insertText + value.slice(cycle.end);
          const nextEnd = cycle.start + item.insertText.length;
          const nextCursor = nextEnd - (item.cursorBack ?? 0);

          tabCycleRef.current = {
            start: cycle.start,
            end: nextEnd,
            cursor: nextCursor,
            items: cycle.items,
            index: nextIdx,
          };
          onChange(next);
          requestAnimationFrame(() => {
            target.selectionStart = target.selectionEnd = nextCursor;
          });
          return;
        }

        // Fresh Tab completion for the word immediately before cursor
        const { items, start: replaceStart } = getCompletions(value, start, track);
        if (items.length > 0) {
          const item = items[0];
          const next = value.slice(0, replaceStart) + item.insertText + value.slice(start);
          const nextEnd = replaceStart + item.insertText.length;
          const nextCursor = nextEnd - (item.cursorBack ?? 0);

          tabCycleRef.current = {
            start: replaceStart,
            end: nextEnd,
            cursor: nextCursor,
            items,
            index: 0,
          };
          onChange(next);
          requestAnimationFrame(() => {
            target.selectionStart = target.selectionEnd = nextCursor;
          });
          return;
        }
      }

      // Default Tab behavior: insert 4 spaces
      tabCycleRef.current = null;
      const updated = value.slice(0, start) + '    ' + value.slice(end);
      onChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
      return;
    }

    // Any non-Tab key resets the Tab completion cycle
    tabCycleRef.current = null;

    // Smart Overtype: skip over an already-inserted closing quote or bracket
    if (
      start === end &&
      CLOSING_CHARS.has(e.key) &&
      value[start] === e.key &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      // For quotes, only skip if not opening a fresh quote right after whitespace or =
      const prevChar = value[start - 1] ?? '';
      const isQuote = e.key === '"' || e.key === "'";
      if (!isQuote || (prevChar !== '\\' && value[start] === e.key)) {
        e.preventDefault();
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + 1;
        });
        return;
      }
    }

    // Auto-Closing Pairs: (), [], {}, "", '' (and wrap selected text!)
    if (AUTO_PAIRS[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const openChar = e.key;
      const closeChar = AUTO_PAIRS[openChar];
      const isQuote = openChar === '"' || openChar === "'";
      const nextChar = value[end] ?? '';
      const prevChar = value[start - 1] ?? '';

      // Avoid double-closing a single quote inside contractions/words (e.g. don't)
      if (isQuote && start === end && /[A-Za-z0-9_]/.test(prevChar)) {
        return;
      }

      // If text is selected, wrap it; otherwise insert pair if next char isn't alphanumeric
      if (start !== end || !/[A-Za-z0-9_]/.test(nextChar)) {
        e.preventDefault();
        const selected = value.slice(start, end);
        const updated = value.slice(0, start) + openChar + selected + closeChar + value.slice(end);
        onChange(updated);
        requestAnimationFrame(() => {
          if (start === end) {
            target.selectionStart = target.selectionEnd = start + 1;
          } else {
            target.selectionStart = start + 1;
            target.selectionEnd = end + 1;
          }
        });
        return;
      }
    }

    // Smart Backspace: delete empty auto-closed pair together (e.g. () or "")
    if (
      e.key === 'Backspace' &&
      start === end &&
      start > 0 &&
      AUTO_PAIRS[value[start - 1]] === value[start]
    ) {
      e.preventDefault();
      const updated = value.slice(0, start - 1) + value.slice(start + 1);
      onChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start - 1;
      });
      return;
    }

    // Smart Enter: preserve indentation + extra indent after `:` or `{`, and expand `{|}`
    if (e.key === 'Enter' && start === end) {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^(\s*)/);
      const baseIndent = indentMatch ? indentMatch[1] : '';
      const trimmedEnd = currentLine.trimEnd();
      const nextChar = value[start] ?? '';

      if (trimmedEnd.endsWith('{') && nextChar === '}') {
        e.preventDefault();
        const insertion = `\n${baseIndent}    \n${baseIndent}`;
        const updated = value.slice(0, start) + insertion + value.slice(end);
        onChange(updated);
        const nextCursor = start + 1 + baseIndent.length + 4;
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = nextCursor;
        });
        return;
      }

      const needsExtraIndent = trimmedEnd.endsWith(':') || trimmedEnd.endsWith('{');
      if (baseIndent.length > 0 || needsExtraIndent) {
        e.preventDefault();
        const extra = needsExtraIndent ? '    ' : '';
        const insertion = `\n${baseIndent}${extra}`;
        const updated = value.slice(0, start) + insertion + value.slice(end);
        onChange(updated);
        const nextCursor = start + insertion.length;
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = nextCursor;
        });
      }
    }
  };

  return (
    <div
      className="relative flex min-h-[260px] flex-1 overflow-hidden font-mono transition-colors"
      style={{ backgroundColor: palette.bg }}
    >
      {/* Line Numbers Gutter */}
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="select-none overflow-hidden border-r px-3 py-4 text-right text-[13px] leading-6 transition-colors"
        style={{
          borderColor: palette.border,
          color: palette.gutterText,
          backgroundColor: palette.gutterBg,
        }}
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      {/* Synchronized Highlighted Layer + Editable Textarea */}
      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-4 font-mono text-[13px] leading-6"
        >
          <HighlightedCode code={value + '\n'} track={track} theme={editorTheme} />
        </pre>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          onClick={(e) => {
            tabCycleRef.current = null;
            const ta = e.currentTarget;
            if (ta.selectionStart !== ta.selectionEnd) return;
            const pos = ta.selectionStart;
            // One-click auto-select any `BLANK` (or legacy `___`) placeholder slot!
            const rx = /BLANK|___/g;
            let m: RegExpExecArray | null;
            while ((m = rx.exec(value)) !== null) {
              const s = m.index;
              const end = s + m[0].length;
              if (pos >= s && pos <= end) {
                requestAnimationFrame(() => {
                  ta.setSelectionRange(s, end);
                });
                break;
              }
            }
          }}
          onBlur={() => {
            tabCycleRef.current = null;
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label="Code editor"
          className="code-font relative z-10 h-full min-h-[260px] w-full resize-none overflow-auto whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent outline-none"
          style={{
            caretColor: palette.caret,
            WebkitTextFillColor: 'transparent',
          }}
        />
      </div>
    </div>
  );
}
