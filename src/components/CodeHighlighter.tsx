import { Fragment, useMemo } from 'react';
import type { ThemeMode, TrackId } from '../types';

type TokenKind =
  | 'plain'
  | 'comment'
  | 'string'
  | 'keyword'
  | 'builtin'
  | 'variable'
  | 'number'
  | 'flag'
  | 'operator';

interface Token {
  kind: TokenKind;
  value: string;
}

const TOKEN_COLORS: Record<ThemeMode, Record<TokenKind, string>> = {
  dark: {
    plain: '#abb2bf',
    comment: '#6b7280',
    string: '#98c379',
    keyword: '#c678dd',
    builtin: '#61afef',
    variable: '#e06c75',
    number: '#d19a66',
    flag: '#e5c07b',
    operator: '#56b6c2',
  },
  light: {
    plain: '#1d1d1f',
    comment: '#6e7781',
    string: '#0a7d39',
    keyword: '#9a24c7',
    builtin: '#0062cc',
    variable: '#c7254e',
    number: '#b35900',
    flag: '#8a5a00',
    operator: '#0b7285',
  },
};

export const EDITOR_PALETTE: Record<
  ThemeMode,
  { bg: string; gutterBg: string; gutterText: string; border: string; caret: string; text: string }
> = {
  dark: {
    bg: '#1e2228',
    gutterBg: '#191c22',
    gutterText: '#5c6370',
    border: '#323842',
    caret: '#61afef',
    text: '#abb2bf',
  },
  light: {
    bg: '#ffffff',
    gutterBg: '#f5f5f7',
    gutterText: '#86868b',
    border: 'rgba(0, 0, 0, 0.09)',
    caret: '#0071e3',
    text: '#1d1d1f',
  },
};

const PYTHON_KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'True', 'False', 'None', 'import', 'from', 'as', 'pass', 'break', 'continue',
  'try', 'except', 'finally', 'raise', 'with', 'class', 'lambda', 'is',
]);

const PYTHON_BUILTINS = new Set([
  'print', 'len', 'range', 'sum', 'min', 'max', 'sorted', 'int', 'float', 'str',
  'list', 'dict', 'set', 'tuple', 'bool', 'enumerate', 'zip', 'round', 'abs', 'type',
]);

const SQL_KEYWORDS = new Set([
  'select', 'from', 'where', 'order', 'by', 'asc', 'desc', 'limit', 'offset',
  'group', 'having', 'as', 'distinct', 'inner', 'left', 'right', 'full', 'outer',
  'join', 'on', 'and', 'or', 'not', 'in', 'between', 'like', 'ilike', 'is', 'null',
  'case', 'when', 'then', 'else', 'end', 'union', 'all', 'create', 'table', 'insert',
  'into', 'values', 'update', 'set', 'delete', 'with', 'over', 'partition',
]);

const SQL_BUILTINS = new Set([
  'count', 'sum', 'avg', 'min', 'max', 'coalesce', 'nullif', 'upper', 'lower',
  'length', 'round', 'abs', 'substr', 'trim', 'row_number', 'rank', 'dense_rank',
]);

const LINUX_COMMANDS = new Set([
  'ls', 'cd', 'pwd', 'cat', 'head', 'tail', 'grep', 'wc', 'sort', 'uniq', 'find',
  'mkdir', 'touch', 'cp', 'mv', 'rm', 'chmod', 'echo', 'export', 'sed', 'awk',
  'cut', 'tr', 'diff', 'tar', 'gzip', 'zip', 'unzip', 'curl', 'wget', 'ssh', 'sudo',
  'ln', 'df', 'ps', 'free', 'systemctl', 'journalctl', 'ss', 'env', 'set', 'test', 'exit', 'sudo',
]);

const PS_KEYWORDS = new Set([
  'if', 'elseif', 'else', 'foreach', 'for', 'while', 'switch', 'function', 'param',
  'return', 'try', 'catch', 'finally', 'throw', 'true', 'false',
]);

function tokenizeLine(line: string, track: TrackId): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];
    const rest = line.slice(i);

    // Comments
    if ((track === 'sql' && rest.startsWith('--')) || (track !== 'sql' && ch === '#')) {
      tokens.push({ kind: 'comment', value: rest });
      break;
    }

    // Python f-strings or quoted strings
    if (
      (track === 'python' && (rest.startsWith('f"') || rest.startsWith("f'"))) ||
      ch === '"' ||
      ch === "'"
    ) {
      let start = i;
      let quoteChar = ch;
      if (track === 'python' && ch === 'f') {
        quoteChar = line[i + 1];
        i += 2;
      } else {
        i += 1;
      }
      while (i < line.length && line[i] !== quoteChar) {
        if (line[i] === '\\' && i + 1 < line.length) i += 2;
        else i += 1;
      }
      if (i < line.length) i += 1;
      tokens.push({ kind: 'string', value: line.slice(start, i) });
      continue;
    }

    // PowerShell [PSCustomObject] / [int] type brackets
    if (track === 'powershell' && ch === '[') {
      const m = rest.match(/^\[[A-Za-z0-9_.]+\]/);
      if (m) {
        tokens.push({ kind: 'keyword', value: m[0] });
        i += m[0].length;
        continue;
      }
    }

    // PowerShell / Bash variables ($name, $_, $PSItem)
    if ((track === 'powershell' || track === 'linux') && ch === '$') {
      const m = rest.match(/^\$[A-Za-z0-9_]+/);
      if (m) {
        tokens.push({ kind: 'variable', value: m[0] });
        i += m[0].length;
        continue;
      }
    }

    // Flags & PowerShell operators (-gt, -eq, -Filter, -la, -name, +x)
    if ((track === 'linux' || track === 'powershell') && (ch === '-' || (track === 'linux' && ch === '+'))) {
      const prev = i > 0 ? line[i - 1] : ' ';
      if (/\s|\(/.test(prev)) {
        const m = rest.match(/^[+-][A-Za-z0-9_-]+/);
        if (m) {
          tokens.push({ kind: 'flag', value: m[0] });
          i += m[0].length;
          continue;
        }
      }
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      const m = rest.match(/^\d+(?:\.\d+)?/);
      if (m) {
        tokens.push({ kind: 'number', value: m[0] });
        i += m[0].length;
        continue;
      }
    }

    // PowerShell Verb-Noun cmdlets (e.g., Get-Process, Where-Object)
    if (track === 'powershell' && /[A-Za-z]/.test(ch)) {
      const cmdlet = rest.match(/^[A-Za-z]+-[A-Za-z]+/);
      if (cmdlet) {
        tokens.push({ kind: 'builtin', value: cmdlet[0] });
        i += cmdlet[0].length;
        continue;
      }
    }

    // Words / Identifiers
    if (/[A-Za-z_]/.test(ch)) {
      const m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (m) {
        const word = m[0];
        let kind: TokenKind = 'plain';
        if (track === 'python') {
          if (PYTHON_KEYWORDS.has(word)) kind = 'keyword';
          else if (PYTHON_BUILTINS.has(word)) kind = 'builtin';
        } else if (track === 'sql') {
          const low = word.toLowerCase();
          if (SQL_KEYWORDS.has(low)) kind = 'keyword';
          else if (SQL_BUILTINS.has(low)) kind = 'builtin';
        } else if (track === 'linux') {
          if (LINUX_COMMANDS.has(word)) kind = 'builtin';
        } else if (track === 'powershell') {
          if (PS_KEYWORDS.has(word.toLowerCase())) kind = 'keyword';
        }
        tokens.push({ kind, value: word });
        i += word.length;
        continue;
      }
    }

    // Operators & Pipes
    const opMatch = rest.match(/^(?:==|!=|<=|>=|<>|\+=|-=|&&|\|\||>>|\||>|<|=|\+|-|\*|\/)/);
    if (opMatch) {
      tokens.push({ kind: 'operator', value: opMatch[0] });
      i += opMatch[0].length;
      continue;
    }

    tokens.push({ kind: 'plain', value: ch });
    i += 1;
  }

  return tokens;
}

interface HighlightedCodeProps {
  code: string;
  track: TrackId;
  theme: ThemeMode;
  className?: string;
}

export function HighlightedCode({ code, track, theme, className = '' }: HighlightedCodeProps) {
  const lines = useMemo(() => code.split('\n'), [code]);
  const colors = TOKEN_COLORS[theme];

  const blankStyle = {
    backgroundColor: theme === 'dark' ? 'rgba(245, 158, 11, 0.24)' : 'rgba(245, 158, 11, 0.22)',
    color: theme === 'dark' ? '#fbbf24' : '#b45309',
    borderRadius: '3px',
    boxShadow:
      theme === 'dark'
        ? 'inset 0 -1.5px 0 rgba(251, 191, 36, 0.7)'
        : 'inset 0 -1.5px 0 rgba(180, 83, 9, 0.55)',
    fontWeight: 600,
  } as const;

  return (
    <code className={`font-mono ${className}`}>
      {lines.map((line, lineIdx) => {
        const tokens = tokenizeLine(line, track);
        return (
          <Fragment key={lineIdx}>
            {tokens.map((t, ti) => {
              if (t.value.includes('BLANK') || t.value.includes('___')) {
                const segs = t.value.split(/(BLANK|___)/g);
                return (
                  <Fragment key={ti}>
                    {segs.map((seg, si) =>
                      seg === 'BLANK' || seg === '___' ? (
                        <span key={si} style={blankStyle}>
                          {seg}
                        </span>
                      ) : seg ? (
                        <span
                          key={si}
                          style={{
                            color: colors[t.kind],
                            fontStyle: t.kind === 'comment' ? 'italic' : undefined,
                            fontWeight: t.kind === 'keyword' ? 500 : undefined,
                          }}
                        >
                          {seg}
                        </span>
                      ) : null
                    )}
                  </Fragment>
                );
              }
              return (
                <span
                  key={ti}
                  style={{
                    color: colors[t.kind],
                    fontStyle: t.kind === 'comment' ? 'italic' : undefined,
                    fontWeight: t.kind === 'keyword' ? 500 : undefined,
                  }}
                >
                  {t.value}
                </span>
              );
            })}
            {lineIdx < lines.length - 1 ? '\n' : ''}
          </Fragment>
        );
      })}
    </code>
  );
}
