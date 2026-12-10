import type { TrackId } from '../types';

export interface CompletionItem {
  label: string;
  insertText: string;
  kind: 'kw' | 'fn' | 'cmd' | 'flag' | 'var' | 'prop';
  /** Optional cursor offset backwards from end of insertText (e.g. 1 puts cursor inside `()`) */
  cursorBack?: number;
}

const STATIC_COMPLETIONS: Record<TrackId, CompletionItem[]> = {
  python: [
    // Keywords
    { label: 'def', insertText: 'def ', kind: 'kw' },
    { label: 'return', insertText: 'return ', kind: 'kw' },
    { label: 'class', insertText: 'class ', kind: 'kw' },
    { label: 'import', insertText: 'import ', kind: 'kw' },
    { label: 'from', insertText: 'from ', kind: 'kw' },
    { label: 'elif', insertText: 'elif ', kind: 'kw' },
    { label: 'else:', insertText: 'else:', kind: 'kw' },
    { label: 'for', insertText: 'for ', kind: 'kw' },
    { label: 'while', insertText: 'while ', kind: 'kw' },
    { label: 'with open()', insertText: 'with open()', kind: 'kw', cursorBack: 1 },
    { label: 'try:', insertText: 'try:', kind: 'kw' },
    { label: 'except', insertText: 'except ', kind: 'kw' },
    { label: 'finally:', insertText: 'finally:', kind: 'kw' },
    { label: 'raise', insertText: 'raise ', kind: 'kw' },
    { label: 'ValueError', insertText: 'ValueError', kind: 'kw' },
    { label: 'FileNotFoundError', insertText: 'FileNotFoundError', kind: 'kw' },
    { label: 'KeyError', insertText: 'KeyError', kind: 'kw' },
    { label: 'True', insertText: 'True', kind: 'kw' },
    { label: 'False', insertText: 'False', kind: 'kw' },
    { label: 'None', insertText: 'None', kind: 'kw' },
    // Built-ins
    { label: 'print()', insertText: 'print()', kind: 'fn', cursorBack: 1 },
    { label: 'len()', insertText: 'len()', kind: 'fn', cursorBack: 1 },
    { label: 'range()', insertText: 'range()', kind: 'fn', cursorBack: 1 },
    { label: 'sum()', insertText: 'sum()', kind: 'fn', cursorBack: 1 },
    { label: 'sorted()', insertText: 'sorted()', kind: 'fn', cursorBack: 1 },
    { label: 'enumerate()', insertText: 'enumerate()', kind: 'fn', cursorBack: 1 },
    { label: 'isinstance()', insertText: 'isinstance()', kind: 'fn', cursorBack: 1 },
    { label: 'set()', insertText: 'set()', kind: 'fn', cursorBack: 1 },
    { label: 'list()', insertText: 'list()', kind: 'fn', cursorBack: 1 },
    { label: 'dict()', insertText: 'dict()', kind: 'fn', cursorBack: 1 },
    { label: 'int()', insertText: 'int()', kind: 'fn', cursorBack: 1 },
    { label: 'str()', insertText: 'str()', kind: 'fn', cursorBack: 1 },
    { label: 'float()', insertText: 'float()', kind: 'fn', cursorBack: 1 },
    { label: 'max()', insertText: 'max()', kind: 'fn', cursorBack: 1 },
    { label: 'min()', insertText: 'min()', kind: 'fn', cursorBack: 1 },
    { label: 'super().__init__()', insertText: 'super().__init__()', kind: 'fn', cursorBack: 1 },
    { label: '__init__', insertText: '__init__(self)', kind: 'fn', cursorBack: 1 },
    { label: '__str__', insertText: '__str__(self)', kind: 'fn' },
    // Methods & stdlib
    { label: 'strip()', insertText: 'strip()', kind: 'prop' },
    { label: 'lower()', insertText: 'lower()', kind: 'prop' },
    { label: 'upper()', insertText: 'upper()', kind: 'prop' },
    { label: 'split()', insertText: 'split()', kind: 'prop', cursorBack: 1 },
    { label: 'splitlines()', insertText: 'splitlines()', kind: 'prop' },
    { label: 'append()', insertText: 'append()', kind: 'prop', cursorBack: 1 },
    { label: 'sort()', insertText: 'sort()', kind: 'prop' },
    { label: 'get()', insertText: 'get()', kind: 'prop', cursorBack: 1 },
    { label: 'read()', insertText: 'read()', kind: 'prop' },
    { label: 'write()', insertText: 'write()', kind: 'prop', cursorBack: 1 },
    { label: 'loads()', insertText: 'loads()', kind: 'fn', cursorBack: 1 },
    { label: 'findall()', insertText: 'findall()', kind: 'fn', cursorBack: 1 },
    { label: 'DictReader()', insertText: 'DictReader()', kind: 'fn', cursorBack: 1 },
    { label: 'StringIO()', insertText: 'StringIO()', kind: 'fn', cursorBack: 1 },
    { label: 'ZeroDivisionError', insertText: 'ZeroDivisionError', kind: 'kw' },
  ],
  linux: [
    { label: 'ls', insertText: 'ls ', kind: 'cmd' },
    { label: 'pwd', insertText: 'pwd', kind: 'cmd' },
    { label: 'cd', insertText: 'cd ', kind: 'cmd' },
    { label: 'cat', insertText: 'cat ', kind: 'cmd' },
    { label: 'head', insertText: 'head -n ', kind: 'cmd' },
    { label: 'tail', insertText: 'tail -n ', kind: 'cmd' },
    { label: 'grep', insertText: 'grep ', kind: 'cmd' },
    { label: 'wc', insertText: 'wc -l', kind: 'cmd' },
    { label: 'sort', insertText: 'sort', kind: 'cmd' },
    { label: 'uniq', insertText: 'uniq -c', kind: 'cmd' },
    { label: 'find', insertText: 'find . -name ', kind: 'cmd' },
    { label: 'mkdir', insertText: 'mkdir ', kind: 'cmd' },
    { label: 'touch', insertText: 'touch ', kind: 'cmd' },
    { label: 'cp', insertText: 'cp ', kind: 'cmd' },
    { label: 'mv', insertText: 'mv ', kind: 'cmd' },
    { label: 'rm', insertText: 'rm ', kind: 'cmd' },
    { label: 'chmod', insertText: 'chmod +x ', kind: 'cmd' },
    { label: 'echo', insertText: 'echo ', kind: 'cmd' },
    { label: 'export', insertText: 'export ', kind: 'cmd' },
    { label: 'cut', insertText: 'cut -d, -f1 ', kind: 'cmd' },
    { label: 'tr', insertText: "tr 'a-z' 'A-Z'", kind: 'cmd' },
    { label: 'sed', insertText: "sed 's///g' ", kind: 'cmd', cursorBack: 5 },
    { label: 'awk', insertText: "awk '{print $1}' ", kind: 'cmd', cursorBack: 4 },
    { label: 'ln', insertText: 'ln -s ', kind: 'cmd' },
    { label: 'tar', insertText: 'tar -czf ', kind: 'cmd' },
    { label: 'df', insertText: 'df -h', kind: 'cmd' },
    { label: 'ps', insertText: 'ps aux', kind: 'cmd' },
    { label: 'systemctl', insertText: 'systemctl status ', kind: 'cmd' },
    { label: 'systemctl --failed', insertText: 'systemctl --failed', kind: 'cmd' },
    { label: 'systemctl daemon-reload', insertText: 'systemctl daemon-reload', kind: 'cmd' },
    { label: 'journalctl', insertText: 'journalctl -u ', kind: 'cmd' },
    { label: 'ss', insertText: 'ss -tulnp', kind: 'cmd' },
    { label: 'set -euo pipefail', insertText: 'set -euo pipefail', kind: 'cmd' },
    { label: '2>/dev/null', insertText: '2>/dev/null', kind: 'flag' },
    // Common sandbox files & flags
    { label: 'server.log', insertText: 'server.log', kind: 'var' },
    { label: 'auth.log', insertText: 'auth.log', kind: 'var' },
    { label: 'notes.txt', insertText: 'notes.txt', kind: 'var' },
    { label: 'users.csv', insertText: 'users.csv', kind: 'var' },
    { label: 'names.txt', insertText: 'names.txt', kind: 'var' },
    { label: 'scripts/backup.sh', insertText: 'scripts/backup.sh', kind: 'var' },
    { label: '-name', insertText: '-name ', kind: 'flag' },
    { label: '-tulnp', insertText: '-tulnp', kind: 'flag' },
    { label: '-czf', insertText: '-czf ', kind: 'flag' },
    { label: '-nr', insertText: '-nr', kind: 'flag' },
  ],
  sql: [
    { label: 'SELECT', insertText: 'SELECT ', kind: 'kw' },
    { label: 'DISTINCT', insertText: 'DISTINCT ', kind: 'kw' },
    { label: 'FROM', insertText: 'FROM ', kind: 'kw' },
    { label: 'WHERE', insertText: 'WHERE ', kind: 'kw' },
    { label: 'ORDER BY', insertText: 'ORDER BY ', kind: 'kw' },
    { label: 'GROUP BY', insertText: 'GROUP BY ', kind: 'kw' },
    { label: 'HAVING', insertText: 'HAVING ', kind: 'kw' },
    { label: 'LIMIT', insertText: 'LIMIT ', kind: 'kw' },
    { label: 'OFFSET', insertText: 'OFFSET ', kind: 'kw' },
    { label: 'INNER JOIN', insertText: 'INNER JOIN ', kind: 'kw' },
    { label: 'LEFT JOIN', insertText: 'LEFT JOIN ', kind: 'kw' },
    { label: 'UNION', insertText: 'UNION', kind: 'kw' },
    { label: 'WITH', insertText: 'WITH ', kind: 'kw' },
    { label: 'CASE', insertText: 'CASE', kind: 'kw' },
    { label: 'WHEN', insertText: 'WHEN ', kind: 'kw' },
    { label: 'THEN', insertText: 'THEN ', kind: 'kw' },
    { label: 'ELSE', insertText: 'ELSE ', kind: 'kw' },
    { label: 'END', insertText: 'END', kind: 'kw' },
    { label: 'DESC', insertText: 'DESC', kind: 'kw' },
    { label: 'ASC', insertText: 'ASC', kind: 'kw' },
    { label: 'IS NULL', insertText: 'IS NULL', kind: 'kw' },
    { label: 'LIKE', insertText: 'LIKE ', kind: 'kw' },
    { label: 'UPDATE', insertText: 'UPDATE ', kind: 'kw' },
    { label: 'SET', insertText: 'SET ', kind: 'kw' },
    { label: 'OVER ()', insertText: 'OVER ()', kind: 'kw', cursorBack: 1 },
    { label: 'PARTITION BY', insertText: 'PARTITION BY ', kind: 'kw' },
    // Functions
    { label: 'COUNT(*)', insertText: 'COUNT(*)', kind: 'fn' },
    { label: 'SUM()', insertText: 'SUM()', kind: 'fn', cursorBack: 1 },
    { label: 'AVG()', insertText: 'AVG()', kind: 'fn', cursorBack: 1 },
    { label: 'ROUND()', insertText: 'ROUND()', kind: 'fn', cursorBack: 1 },
    { label: 'COALESCE()', insertText: 'COALESCE()', kind: 'fn', cursorBack: 1 },
    { label: 'ROW_NUMBER()', insertText: 'ROW_NUMBER()', kind: 'fn' },
    // Tables
    { label: 'employees', insertText: 'employees', kind: 'var' },
    { label: 'products', insertText: 'products', kind: 'var' },
    { label: 'customers', insertText: 'customers', kind: 'var' },
    { label: 'orders', insertText: 'orders', kind: 'var' },
    { label: 'contacts', insertText: 'contacts', kind: 'var' },
    { label: 'accounts', insertText: 'accounts', kind: 'var' },
    { label: 'department', insertText: 'department', kind: 'prop' },
    { label: 'salary', insertText: 'salary', kind: 'prop' },
    { label: 'customer_id', insertText: 'customer_id', kind: 'prop' },
  ],
  powershell: [
    { label: 'Get-Process', insertText: 'Get-Process', kind: 'cmd' },
    { label: 'Get-Service', insertText: 'Get-Service', kind: 'cmd' },
    { label: 'Get-ChildItem', insertText: 'Get-ChildItem', kind: 'cmd' },
    { label: 'Get-Content', insertText: 'Get-Content ', kind: 'cmd' },
    { label: 'Get-Member', insertText: 'Get-Member', kind: 'cmd' },
    { label: 'Where-Object', insertText: 'Where-Object { $_.', kind: 'cmd' },
    { label: 'Sort-Object', insertText: 'Sort-Object ', kind: 'cmd' },
    { label: 'Select-Object', insertText: 'Select-Object ', kind: 'cmd' },
    { label: 'Measure-Object', insertText: 'Measure-Object', kind: 'cmd' },
    { label: 'Group-Object', insertText: 'Group-Object ', kind: 'cmd' },
    { label: 'Select-String', insertText: 'Select-String ', kind: 'cmd' },
    { label: 'Test-Path', insertText: 'Test-Path ', kind: 'cmd' },
    { label: 'Write-Output', insertText: 'Write-Output ', kind: 'cmd' },
    { label: 'ConvertTo-Json', insertText: 'ConvertTo-Json', kind: 'cmd' },
    { label: 'Export-ModuleMember', insertText: 'Export-ModuleMember -Function ', kind: 'cmd' },
    { label: 'New-ModuleManifest', insertText: 'New-ModuleManifest -Path ', kind: 'cmd' },
    { label: 'Import-Module', insertText: 'Import-Module ', kind: 'cmd' },
    { label: 'Get-Command', insertText: 'Get-Command -Module ', kind: 'cmd' },
    { label: '$PSScriptRoot', insertText: '$PSScriptRoot', kind: 'var' },
    { label: '-RootModule', insertText: '-RootModule ', kind: 'flag' },
    { label: '-ModuleVersion', insertText: '-ModuleVersion ', kind: 'flag' },
    { label: '-FunctionsToExport', insertText: '-FunctionsToExport @()', kind: 'flag', cursorBack: 1 },
    { label: 'ForEach-Object', insertText: 'ForEach-Object { }', kind: 'cmd', cursorBack: 2 },
    { label: '[PSCustomObject]@{', insertText: '[PSCustomObject]@{}', kind: 'kw', cursorBack: 1 },
    { label: 'function', insertText: 'function ', kind: 'kw' },
    { label: 'param()', insertText: 'param()', kind: 'kw', cursorBack: 1 },
    { label: 'foreach', insertText: 'foreach ()', kind: 'kw', cursorBack: 1 },
    { label: 'elseif', insertText: 'elseif ()', kind: 'kw', cursorBack: 1 },
    { label: 'try', insertText: 'try { }', kind: 'kw', cursorBack: 2 },
    { label: 'catch', insertText: 'catch { }', kind: 'kw', cursorBack: 2 },
    { label: 'finally', insertText: 'finally { }', kind: 'kw', cursorBack: 2 },
    { label: 'throw', insertText: 'throw ', kind: 'kw' },
    { label: '$ErrorActionPreference', insertText: '$ErrorActionPreference = "Stop"', kind: 'var' },
    { label: '-ErrorAction', insertText: '-ErrorAction Stop', kind: 'flag' },
    // Flags & Operators
    { label: '-Descending', insertText: '-Descending', kind: 'flag' },
    { label: '-First', insertText: '-First ', kind: 'flag' },
    { label: '-Filter', insertText: '-Filter ', kind: 'flag' },
    { label: '-Property', insertText: '-Property ', kind: 'flag' },
    { label: '-Sum', insertText: '-Sum', kind: 'flag' },
    { label: '-Pattern', insertText: '-Pattern ', kind: 'flag' },
    { label: '-Path', insertText: '-Path ', kind: 'flag' },
    { label: '-eq', insertText: '-eq ', kind: 'flag' },
    { label: '-ne', insertText: '-ne ', kind: 'flag' },
    { label: '-gt', insertText: '-gt ', kind: 'flag' },
    { label: '-lt', insertText: '-lt ', kind: 'flag' },
    { label: '-ge', insertText: '-ge ', kind: 'flag' },
    { label: '-le', insertText: '-le ', kind: 'flag' },
    { label: '-and', insertText: '-and ', kind: 'flag' },
    { label: '-or', insertText: '-or ', kind: 'flag' },
    // Properties
    { label: 'MemoryMB', insertText: 'MemoryMB', kind: 'prop' },
    { label: 'DisplayName', insertText: 'DisplayName', kind: 'prop' },
    { label: 'Status', insertText: 'Status', kind: 'prop' },
    { label: 'Length', insertText: 'Length', kind: 'prop' },
  ],
};

/**
 * Extracts live variables / identifiers defined in the user's current editor text.
 */
function extractDocumentIdentifiers(code: string, track: TrackId): CompletionItem[] {
  const seen = new Set<string>();
  const items: CompletionItem[] = [];
  const rx = track === 'powershell' ? /\$[A-Za-z_][A-Za-z0-9_]*/g : /\b[A-Za-z_][A-Za-z0-9_]{2,}\b/g;

  for (const line of code.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('#') || trimmed.startsWith('--')) continue;
    for (const m of line.matchAll(rx)) {
      const word = m[0];
      if (!seen.has(word)) {
        seen.add(word);
        items.push({ label: word, insertText: word, kind: 'var' });
      }
    }
  }
  return items;
}

/**
 * Returns the word prefix immediately before `cursorPos` and its start index.
 */
export function getWordBeforeCursor(
  code: string,
  cursorPos: number,
  track: TrackId
): { prefix: string; start: number } {
  const before = code.slice(0, cursorPos);
  const pattern =
    track === 'powershell'
      ? /(\$[A-Za-z0-9_]*|\[[A-Za-z0-9_]*|-[A-Za-z0-9_-]*|[A-Za-z][A-Za-z0-9_-]*)$/
      : track === 'linux'
        ? /(-[A-Za-z0-9_-]*|[A-Za-z0-9_./-]+)$/
        : /([A-Za-z_][A-Za-z0-9_]*)$/;

  const match = before.match(pattern);
  if (!match) return { prefix: '', start: cursorPos };
  const prefix = match[1];
  return { prefix, start: cursorPos - prefix.length };
}

export function getCompletions(
  code: string,
  cursorPos: number,
  track: TrackId
): { items: CompletionItem[]; start: number; prefix: string } {
  const { prefix, start } = getWordBeforeCursor(code, cursorPos, track);
  if (prefix.length < 1) return { items: [], start, prefix };

  // Avoid triggering inside comment lines
  const lineStart = code.lastIndexOf('\n', cursorPos - 1) + 1;
  const lineUpToCursor = code.slice(lineStart, cursorPos).trimStart();
  if (
    (track === 'sql' && lineUpToCursor.startsWith('--')) ||
    (track !== 'sql' && lineUpToCursor.startsWith('#'))
  ) {
    return { items: [], start, prefix };
  }

  const lowPrefix = prefix.toLowerCase();
  const staticList = STATIC_COMPLETIONS[track] ?? [];
  const docList = extractDocumentIdentifiers(code, track);

  const merged = new Map<string, CompletionItem>();
  for (const item of staticList) {
    merged.set(item.label.toLowerCase(), item);
  }
  for (const item of docList) {
    const key = item.label.toLowerCase();
    if (!merged.has(key) && item.label !== prefix) {
      merged.set(key, item);
    }
  }

  const matches: CompletionItem[] = [];
  for (const item of merged.values()) {
    const lblLow = item.label.toLowerCase();
    const insLow = item.insertText.toLowerCase();
    if (
      (lblLow.startsWith(lowPrefix) || insLow.startsWith(lowPrefix)) &&
      item.insertText.trim().toLowerCase() !== lowPrefix
    ) {
      matches.push(item);
    }
  }

  matches.sort((a, b) => {
    const aExact = a.label.toLowerCase().startsWith(lowPrefix) ? 0 : 1;
    const bExact = b.label.toLowerCase().startsWith(lowPrefix) ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    return a.label.length - b.label.length;
  });

  return { items: matches.slice(0, 6), start, prefix };
}
