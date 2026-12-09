import type { Question, RunResult, TestCheckResult } from '../types';

type PSObject = Record<string, string | number | boolean>;
type PSValue = string | number | PSObject | (string | number | PSObject)[];

const PROCESSES: PSObject[] = [
  { Name: 'chrome', Id: 4120, CPU: 84.2, MemoryMB: 920 },
  { Name: 'code', Id: 2208, CPU: 62.5, MemoryMB: 640 },
  { Name: 'pwsh', Id: 5012, CPU: 12.1, MemoryMB: 115 },
  { Name: 'notepad', Id: 1844, CPU: 1.4, MemoryMB: 28 },
  { Name: 'sqlservr', Id: 1104, CPU: 95.0, MemoryMB: 1420 },
  { Name: 'explorer', Id: 980, CPU: 18.3, MemoryMB: 210 },
];

const SERVICES: PSObject[] = [
  { Name: 'Spooler', Status: 'Stopped', DisplayName: 'Print Spooler' },
  { Name: 'wuauserv', Status: 'Running', DisplayName: 'Windows Update' },
  { Name: 'WinRM', Status: 'Stopped', DisplayName: 'Windows Remote Management' },
  { Name: 'Dhcp', Status: 'Running', DisplayName: 'DHCP Client' },
  { Name: 'BITS', Status: 'Stopped', DisplayName: 'Background Transfer' },
  { Name: 'Dnscache', Status: 'Running', DisplayName: 'DNS Client' },
];

const FILES: PSObject[] = [
  { Name: 'app.log', Length: 4280, Extension: '.log' },
  { Name: 'error.log', Length: 1890, Extension: '.log' },
  { Name: 'notes.txt', Length: 640, Extension: '.txt' },
  { Name: 'deploy.ps1', Length: 2150, Extension: '.ps1' },
  { Name: 'config.json', Length: 910, Extension: '.json' },
  { Name: 'audit.log', Length: 7340, Extension: '.log' },
];

const FILE_CONTENTS: Record<string, string[]> = {
  'app.log': [
    '2026-12-07 09:00:01 INFO Web service booted',
    '2026-12-07 09:02:14 ERROR Failed to reach database',
    '2026-12-07 09:05:30 WARN Disk space at 86%',
    '2026-12-07 09:08:45 ERROR Timeout connecting to Redis',
  ],
  'error.log': [
    'ERROR Payment gateway timeout',
    'ERROR Certificate expires in 3 days',
  ],
  'notes.txt': ['Check services', 'Verify backups'],
};

function stripQuotes(s: string): string {
  const t = s.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

function interpolate(text: string, vars: Record<string, PSValue>): string {
  let out = text;
  // Support $($_.Exception.Message) / $($PSItem.Exception.Message)
  out = out.replace(
    /\$\(\$(?:_|PSItem)\.Exception\.Message\)/gi,
    () => {
      const errObj = vars._ ?? vars.psitem;
      if (errObj && typeof errObj === 'object' && !Array.isArray(errObj) && 'Message' in errObj) {
        return String(errObj.Message);
      }
      return '';
    }
  );
  // Support $($var.Prop)
  out = out.replace(/\$\(\$([A-Za-z_]\w*)\.([A-Za-z_]\w*)\)/g, (_, vName: string, prop: string) => {
    const val = vars[vName.toLowerCase()];
    if (Array.isArray(val)) {
      if (prop.toLowerCase() === 'count' || prop.toLowerCase() === 'length') return String(val.length);
      return '';
    }
    if (val && typeof val === 'object') {
      const key = Object.keys(val).find((k) => k.toLowerCase() === prop.toLowerCase());
      return key ? String(val[key]) : '';
    }
    if (typeof val === 'string' && prop.toLowerCase() === 'length') return String(val.length);
    return '';
  });
  // Support $var
  out = out.replace(/\$([A-Za-z_]\w*)/g, (_, vName: string) => {
    const val = vars[vName.toLowerCase()];
    if (val === undefined) return '';
    if (Array.isArray(val)) return val.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ');
    return typeof val === 'object' ? JSON.stringify(val) : String(val);
  });
  return out;
}

function splitTopLevelOp(expr: string, ops: string[]): { left: string; op: string; right: string } | null {
  let depth = 0;
  let quote: '"' | "'" | null = null;
  // Scan right-to-left for left-associative binary operators (+, -, *, /, %)
  for (let i = expr.length - 1; i >= 0; i--) {
    const ch = expr[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') {
      depth++;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') {
      depth--;
      continue;
    }
    if (depth !== 0) continue;

    if (ops.includes(ch)) {
      const before = expr.slice(0, i).trim();
      const after = expr.slice(i + 1).trim();
      if (!before || !after) continue;
      // Avoid splitting PowerShell dash flags/operators like `-gt`, `-eq`, `-Name` or hyphenated cmdlets
      if (ch === '-' && /^[A-Za-z]/.test(expr.slice(i + 1))) continue;
      if (ch === '-' && /[+\-*/%(]$/.test(before)) continue;
      return { left: before, op: ch, right: after };
    }
  }
  return null;
}

function splitTopLevelCommas(text: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === quote) quote = null;
      cur += ch;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if ((ch === ',' || ch === '\n') && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function hasOuterParens(s: string): boolean {
  if (!s.startsWith('(') || !s.endsWith(')')) return false;
  let depth = 0;
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0 && i < s.length - 1) return false;
    }
  }
  return depth === 0;
}

function evalScalar(expr: string, vars: Record<string, PSValue>): string | number {
  const t = expr.trim();
  if (!t) return '';

  if (hasOuterParens(t)) {
    return evalScalar(t.slice(1, -1), vars);
  }

  // [math]::Round(expr, digits)
  const roundMatch = t.match(/^\[math\]::Round\(([\s\S]+)\)$/i);
  if (roundMatch) {
    const args = splitTopLevelCommas(roundMatch[1]);
    const val = Number(evalScalar(args[0] ?? '0', vars));
    const digits = args[1] !== undefined ? Number(evalScalar(args[1], vars)) : 0;
    return Number(val.toFixed(Math.max(0, digits)));
  }

  // Binary + / - (lowest precedence)
  const addSub = splitTopLevelOp(t, ['+', '-']);
  if (addSub) {
    const l = evalScalar(addSub.left, vars);
    const r = evalScalar(addSub.right, vars);
    if (addSub.op === '+') {
      if (typeof l === 'string' || typeof r === 'string') return String(l) + String(r);
      return Number(l) + Number(r);
    }
    return Number(l) - Number(r);
  }

  // Binary * / % (higher precedence — supports PowerShell string repeat: "*" * 5)
  const mulDiv = splitTopLevelOp(t, ['*', '/', '%']);
  if (mulDiv) {
    const l = evalScalar(mulDiv.left, vars);
    const r = evalScalar(mulDiv.right, vars);
    if (mulDiv.op === '*') {
      if (typeof l === 'string') return l.repeat(Math.max(0, Math.floor(Number(r))));
      return Number(l) * Number(r);
    }
    if (mulDiv.op === '/') return Number(l) / Number(r);
    return Number(l) % Number(r);
  }

  if (/^\$(?:_|PSItem)\.Exception\.Message$/i.test(t)) {
    const errObj = vars._ ?? vars.psitem;
    if (errObj && typeof errObj === 'object' && !Array.isArray(errObj) && 'Message' in errObj) {
      return String(errObj.Message);
    }
    return '';
  }

  const methodMatch = t.match(/^\$([A-Za-z_]\w*)\.(ToUpper|ToLower|Trim)\(\)$/i);
  if (methodMatch) {
    const val = String(vars[methodMatch[1].toLowerCase()] ?? '');
    const m = methodMatch[2].toLowerCase();
    if (m === 'toupper') return val.toUpperCase();
    if (m === 'tolower') return val.toLowerCase();
    if (m === 'trim') return val.trim();
  }

  // Property access: $var.Count, $var.Length, $obj.Prop
  const propMatch = t.match(/^\$([A-Za-z_]\w*)\.([A-Za-z_]\w*)$/);
  if (propMatch) {
    const val = vars[propMatch[1].toLowerCase()];
    const prop = propMatch[2].toLowerCase();
    if (Array.isArray(val)) {
      if (prop === 'count' || prop === 'length') return val.length;
      if (val.length === 1 && typeof val[0] === 'object') {
        const pv = getPropCI(val[0], prop);
        if (typeof pv === 'string' || typeof pv === 'number') return pv;
      }
      return 0;
    }
    if (val && typeof val === 'object') {
      const pv = getPropCI(val, prop);
      if (typeof pv === 'string' || typeof pv === 'number') return pv;
      if (prop === 'count') return 1;
    }
    if (typeof val === 'string' && (prop === 'length' || prop === 'count')) return val.length;
    if (val === undefined && (prop === 'count' || prop === 'length')) return 0;
    return '';
  }

  if (t.startsWith('"') && t.endsWith('"')) {
    return interpolate(t.slice(1, -1), vars);
  }
  if (t.startsWith("'") && t.endsWith("'")) {
    return t.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    return Number(t);
  }
  if (t.startsWith('$')) {
    const val = vars[t.slice(1).toLowerCase()];
    if (typeof val === 'string' || typeof val === 'number') return val;
  }
  return t;
}

function evalRangeOrArray(
  expr: string,
  vars: Record<string, PSValue>
): (string | number | PSObject)[] | null {
  const t = expr.trim();
  // Range: 1..4, 5..1, 1..$rows
  const rangeMatch = t.match(/^([^.]+)\.\.([^.]+)$/);
  if (rangeMatch) {
    const start = Number(evalScalar(rangeMatch[1], vars));
    const end = Number(evalScalar(rangeMatch[2], vars));
    if (!Number.isNaN(start) && !Number.isNaN(end)) {
      const out: number[] = [];
      const step = start <= end ? 1 : -1;
      for (let n = start; step > 0 ? n <= end : n >= end; n += step) {
        out.push(n);
        if (out.length > 500) break;
      }
      return out;
    }
  }
  // Array literal: @(...)
  if (/^@\([\s\S]*\)$/.test(t)) {
    const inner = t.slice(2, -1).trim();
    if (!inner) return [];
    return splitTopLevelCommas(inner).map((item) => {
      if (/^\[PSCustomObject\]/i.test(item)) {
        return parsePSCustomObject(item, vars) ?? {};
      }
      return evalScalar(item, vars);
    });
  }
  // Bare array variable
  if (/^\$[A-Za-z_]\w*$/.test(t)) {
    const v = vars[t.slice(1).toLowerCase()];
    if (Array.isArray(v)) return v;
    if (v !== undefined) return [v];
    return [];
  }
  return null;
}

function getPropCI(obj: PSObject, prop: string): string | number | boolean | undefined {
  const key = Object.keys(obj).find((k) => k.toLowerCase() === prop.toLowerCase());
  return key ? obj[key] : undefined;
}

function matchLike(value: string, pattern: string): boolean {
  const regexStr =
    '^' +
    pattern
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '.*')
      .replace(/\?/g, '.') +
    '$';
  return new RegExp(regexStr, 'i').test(value);
}

function evalCondition(obj: PSObject, expr: string): boolean {
  const cleaned = expr.trim().replace(/^\{/, '').replace(/\}$/, '').trim();
  if (/\s+-and\s+/i.test(cleaned)) {
    return cleaned.split(/\s+-and\s+/i).every((part) => evalCondition(obj, part));
  }
  if (/\s+-or\s+/i.test(cleaned)) {
    return cleaned.split(/\s+-or\s+/i).some((part) => evalCondition(obj, part));
  }
  const match = cleaned.match(
    /^(?:\$_\.|\$PSItem\.)?([A-Za-z_]\w*)\s+(-eq|-ne|-gt|-lt|-ge|-le|-like|-match)\s+(.+)$/i
  );
  if (!match) return false;
  const [, prop, op, rawVal] = match;
  const actual = getPropCI(obj, prop);
  if (actual === undefined) return false;

  const expectedStr = stripQuotes(rawVal);
  const expectedNum = Number(expectedStr);
  const opLower = op.toLowerCase();

  switch (opLower) {
    case '-eq':
      return String(actual).toLowerCase() === expectedStr.toLowerCase();
    case '-ne':
      return String(actual).toLowerCase() !== expectedStr.toLowerCase();
    case '-gt':
      return Number(actual) > expectedNum;
    case '-lt':
      return Number(actual) < expectedNum;
    case '-ge':
      return Number(actual) >= expectedNum;
    case '-le':
      return Number(actual) <= expectedNum;
    case '-like':
      return matchLike(String(actual), expectedStr);
    case '-match':
      return new RegExp(expectedStr, 'i').test(String(actual));
    default:
      return false;
  }
}

function formatObjectsTable(items: PSObject[]): string {
  if (items.length === 0) return '';
  const keys = Object.keys(items[0]);
  const widths = keys.map((k) =>
    Math.max(k.length, ...items.map((item) => String(item[k] ?? '').length))
  );
  const header = keys.map((k, i) => k.padEnd(widths[i])).join('  ');
  const divider = widths.map((w) => '-'.repeat(w)).join('  ');
  const rows = items.map((item) =>
    keys.map((k, i) => String(item[k] ?? '').padEnd(widths[i])).join('  ')
  );
  return [header, divider, ...rows].join('\n');
}

function parsePSCustomObject(
  expr: string,
  vars: Record<string, PSValue>
): PSObject | null {
  const m = expr.match(/\[PSCustomObject\]\s*@\{([\s\S]*)\}/i);
  if (!m) return null;
  const body = m[1].trim();
  const obj: PSObject = {};
  const entries = body
    .split(/[;\n]/)
    .map((e) => e.trim())
    .filter(Boolean);

  for (const entry of entries) {
    const eq = entry.indexOf('=');
    if (eq === -1) continue;
    const key = stripQuotes(entry.slice(0, eq).trim());
    const val = evalScalar(entry.slice(eq + 1).trim(), vars);
    obj[key] = val;
  }
  return obj;
}

function extractErrorAction(
  argStr: string,
  vars: Record<string, PSValue>
): { cleanArgs: string; action: 'continue' | 'stop' | 'silentlycontinue' } {
  const m = argStr.match(/(?:^|\s)-(?:ErrorAction|EA)\s+(['"]?)(Stop|SilentlyContinue|Continue|Ignore)\1(?=\s|$)/i);
  if (m) {
    const val = m[2].toLowerCase();
    const action = val === 'stop' ? 'stop' : val === 'silentlycontinue' || val === 'ignore' ? 'silentlycontinue' : 'continue';
    const cleanArgs = argStr.replace(m[0], ' ').trim();
    return { cleanArgs, action };
  }
  const pref = String(vars.erroractionpreference ?? 'continue').toLowerCase();
  const action = pref === 'stop' ? 'stop' : pref === 'silentlycontinue' ? 'silentlycontinue' : 'continue';
  return { cleanArgs: argStr, action };
}

function runPipeline(
  pipeline: string,
  vars: Record<string, PSValue>
): { objects: PSObject[]; scalars?: (string | number)[]; text: string; error?: string; terminating?: boolean } {
  const stages = pipeline.split('|').map((s) => s.trim()).filter(Boolean);
  let objects: PSObject[] = [];
  let scalars: (string | number)[] = [];
  let textLines: string[] = [];

  for (let i = 0; i < stages.length; i++) {
    const stage = stages[i];

    // Check if stage is a bare $variable (PSObject, array of PSObjects, or scalar/array)
    if (/^\$[A-Za-z_]\w*$/.test(stage)) {
      const val = vars[stage.slice(1).toLowerCase()];
      if (val === undefined) {
        return { objects: [], text: '', error: `Variable ${stage} is not defined.`, terminating: true };
      }
      if (Array.isArray(val)) {
        if (val.length > 0 && typeof val[0] === 'object') {
          objects = val as PSObject[];
        } else {
          scalars = val as (string | number)[];
          textLines = scalars.map(String);
        }
      } else if (typeof val === 'object') {
        objects = [val];
      } else {
        scalars = [val];
        textLines.push(String(val));
      }
      continue;
    }

    // Check [PSCustomObject]@{ ... }
    if (/^\[PSCustomObject\]/i.test(stage)) {
      const parsed = parsePSCustomObject(stage, vars);
      if (!parsed) return { objects: [], text: '', error: 'Invalid [PSCustomObject] syntax.', terminating: true };
      objects = [parsed];
      continue;
    }

    const cmdMatch = stage.match(/^([A-Za-z0-9_?-]+)(?:\s+([\s\S]*))?$/);
    if (!cmdMatch) {
      return { objects: [], text: '', error: `Cannot parse command: ${stage}`, terminating: true };
    }
    const cmd = cmdMatch[1].toLowerCase();
    const rawArgStr = (cmdMatch[2] ?? '').trim();
    const { cleanArgs: argStr, action: errorAction } = extractErrorAction(rawArgStr, vars);

    if (cmd === 'throw') {
      const msg = argStr ? String(evalScalar(argStr, vars)) : 'ScriptHalted';
      return { objects: [], text: '', error: msg, terminating: true };
    } else if (cmd === 'get-process' || cmd === 'gps' || cmd === 'ps') {
      objects = PROCESSES.map((p) => ({ ...p }));
      const nameMatch = argStr.match(/-name\s+(['"][^'"]+['"]|\S+)/i) ?? (argStr && !argStr.startsWith('-') ? [argStr, argStr] : null);
      if (nameMatch) {
        const target = stripQuotes(nameMatch[1]);
        const matched = objects.filter((p) => matchLike(String(p.Name), target));
        if (matched.length === 0) {
          if (errorAction === 'silentlycontinue') {
            objects = [];
          } else {
            return {
              objects: [],
              text: '',
              error: `Cannot find a process with the name "${target}".`,
              terminating: errorAction === 'stop',
            };
          }
        } else {
          objects = matched;
        }
      }
    } else if (cmd === 'get-service' || cmd === 'gsv') {
      objects = SERVICES.map((s) => ({ ...s }));
      const nameMatch = argStr.match(/-name\s+(['"][^'"]+['"]|\S+)/i) ?? (argStr && !argStr.startsWith('-') ? [argStr, argStr] : null);
      if (nameMatch) {
        const target = stripQuotes(nameMatch[1]);
        const matched = objects.filter((s) => matchLike(String(s.Name), target));
        if (matched.length === 0) {
          if (errorAction === 'silentlycontinue') {
            objects = [];
          } else {
            return {
              objects: [],
              text: '',
              error: `Cannot find any service with service name '${target}'.`,
              terminating: errorAction === 'stop',
            };
          }
        } else {
          objects = matched;
        }
      }
    } else if (cmd === 'get-childitem' || cmd === 'gci' || cmd === 'dir' || cmd === 'ls') {
      objects = FILES.map((f) => ({ ...f }));
      const filterMatch = argStr.match(/-Filter\s+([^\s]+)/i) ?? argStr.match(/^(['"]?[^-\s]+['"]?)$/);
      if (filterMatch) {
        const pattern = stripQuotes(filterMatch[1]);
        objects = objects.filter((f) => matchLike(String(f.Name), pattern));
      }
    } else if (cmd === 'where-object' || cmd === 'where' || cmd === '?') {
      if (!argStr) return { objects: [], text: '', error: 'Where-Object requires a filter condition.' };
      objects = objects.filter((o) => evalCondition(o, argStr));
    } else if (cmd === 'sort-object' || cmd === 'sort') {
      const descending = /-desc(ending)?\b/i.test(argStr);
      const unique = /-unique\b/i.test(argStr);
      const propCleaned = argStr
        .replace(/-desc(ending)?\b/gi, '')
        .replace(/-unique\b/gi, '')
        .replace(/-property\b/gi, '')
        .trim();
      const prop = stripQuotes(propCleaned.split(/\s+/)[0] || '');
      if (scalars.length > 0 && objects.length === 0) {
        let arr = [...scalars].sort((a, b) => {
          if (typeof a === 'number' && typeof b === 'number') return descending ? b - a : a - b;
          const cmp = String(a).localeCompare(String(b));
          return descending ? -cmp : cmp;
        });
        if (unique) {
          const seen = new Set<string>();
          arr = arr.filter((x) => {
            const k = String(x).toLowerCase();
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          });
        }
        scalars = arr;
        textLines = arr.map(String);
      } else if (prop) {
        objects = [...objects].sort((a, b) => {
          const av = getPropCI(a, prop);
          const bv = getPropCI(b, prop);
          if (typeof av === 'number' && typeof bv === 'number') {
            return descending ? bv - av : av - bv;
          }
          const cmp = String(av ?? '').localeCompare(String(bv ?? ''));
          return descending ? -cmp : cmp;
        });
        if (unique) {
          const seen = new Set<string>();
          objects = objects.filter((o) => {
            const k = String(getPropCI(o, prop) ?? '').toLowerCase();
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          });
        }
      }
    } else if (cmd === 'select-object' || cmd === 'select') {
      const firstMatch = argStr.match(/-first\s+(\d+)/i);
      const lastMatch = argStr.match(/-last\s+(\d+)/i);
      const propRaw = argStr
        .replace(/-first\s+\d+/gi, '')
        .replace(/-last\s+\d+/gi, '')
        .replace(/-property\b/gi, '')
        .trim();

      if (propRaw) {
        const props = propRaw
          .split(',')
          .map((p) => stripQuotes(p.trim()))
          .filter(Boolean);
        objects = objects.map((obj) => {
          const next: PSObject = {};
          for (const p of props) {
            const actualKey = Object.keys(obj).find((k) => k.toLowerCase() === p.toLowerCase());
            if (actualKey) next[actualKey] = obj[actualKey];
          }
          return next;
        });
      }
      if (firstMatch) objects = objects.slice(0, Number(firstMatch[1]));
      if (lastMatch) objects = objects.slice(-Number(lastMatch[1]));
    } else if (cmd === 'measure-object' || cmd === 'measure') {
      const sumFlag = /-sum\b/i.test(argStr);
      const propClean = argStr
        .replace(/-sum\b/gi, '')
        .replace(/-property\b/gi, '')
        .trim();
      const prop = stripQuotes(propClean.split(/\s+/)[0] || '');
      if (sumFlag && prop) {
        const total = objects.reduce((acc, o) => acc + Number(getPropCI(o, prop) ?? 0), 0);
        objects = [{ Count: objects.length, Sum: Number(total.toFixed(1)), Property: prop }];
      } else {
        objects = [{ Count: objects.length }];
      }
    } else if (cmd === 'group-object' || cmd === 'group') {
      const prop = stripQuotes(argStr.replace(/-property\b/gi, '').trim().split(/\s+/)[0] || '');
      const counts = new Map<string, number>();
      if (scalars.length > 0 && objects.length === 0) {
        for (const s of scalars) {
          const key = String(s);
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }
        scalars = [];
        textLines = [];
      } else {
        for (const o of objects) {
          const key = String(getPropCI(o, prop) ?? 'Unknown');
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }
      }
      objects = Array.from(counts.entries()).map(([Name, Count]) => ({ Count, Name }));
    } else if (cmd === 'get-member' || cmd === 'gm') {
      if (objects.length > 0) {
        objects = Object.keys(objects[0]).map((k) => ({
          Name: k,
          MemberType: 'Property',
          TypeName: typeof objects[0][k] === 'number' ? 'Double' : 'String',
        }));
      }
    } else if (cmd === 'get-content' || cmd === 'gc' || cmd === 'cat') {
      const fileName = stripQuotes(argStr.replace(/-path\b/gi, '').trim());
      const content = FILE_CONTENTS[fileName.toLowerCase()];
      if (!content) {
        if (errorAction === 'silentlycontinue') {
          textLines = [];
          objects = [];
          continue;
        }
        return {
          objects: [],
          text: '',
          error: `Cannot find path '${fileName}' because it does not exist.`,
          terminating: errorAction === 'stop',
        };
      }
      textLines = [...content];
      objects = content.map((line, idx) => ({ LineNumber: idx + 1, Line: line }));
    } else if (cmd === 'select-string' || cmd === 'sls') {
      const patMatch = argStr.match(/-pattern\s+(['"][^'"]+['"]|\S+)/i);
      const pathMatch = argStr.match(/-path\s+(['"][^'"]+['"]|\S+)/i);
      let pattern = patMatch ? stripQuotes(patMatch[1]) : '';
      let pathArg = pathMatch ? stripQuotes(pathMatch[1]) : '';
      if (!pattern) {
        const cleaned = argStr.replace(/-path\s+(['"][^'"]+['"]|\S+)/i, '').trim();
        const parts = cleaned.match(/(['"][^'"]+['"]|\S+)/g) ?? [];
        pattern = stripQuotes(parts[0] ?? '');
        if (!pathArg && parts[1]) pathArg = stripQuotes(parts[1]);
      }
      let sourceLines = textLines;
      if (pathArg) {
        const content = FILE_CONTENTS[pathArg.toLowerCase()];
        if (!content) return { objects: [], text: '', error: `Select-String: Cannot find file '${pathArg}'.` };
        sourceLines = content;
      }
      const rx = new RegExp(pattern, 'i');
      const matched = sourceLines.filter((l) => rx.test(l));
      textLines = matched;
      objects = matched.map((l, idx) => ({ LineNumber: idx + 1, Line: l }));
    } else if (cmd === 'test-path') {
      const target = stripQuotes(argStr.replace(/-path\b/gi, '').trim()).toLowerCase();
      const exists = FILES.some((f) => String(f.Name).toLowerCase() === target);
      textLines = [exists ? 'True' : 'False'];
      objects = [];
    } else if (cmd === 'convertto-json') {
      const jsonOut = JSON.stringify(objects.length === 1 ? objects[0] : objects, null, 2);
      textLines = [jsonOut];
    } else if (cmd === 'foreach-object' || cmd === '%') {
      const body = argStr.trim().replace(/^\{/, '').replace(/\}$/, '').trim();
      const outLines: string[] = [];
      for (const o of objects) {
        const localVars: Record<string, string | number | PSObject> = { ...vars, _: o, psitem: o };
        if (body.startsWith('"') && body.endsWith('"')) {
          outLines.push(interpolate(body.slice(1, -1), localVars));
        } else {
          const propMatch = body.match(/^(?:\$_\.|\$PSItem\.)([A-Za-z_]\w*)$/i);
          if (propMatch) {
            outLines.push(String(getPropCI(o, propMatch[1]) ?? ''));
          } else {
            outLines.push(interpolate(stripQuotes(body), localVars));
          }
        }
      }
      textLines = outLines;
    } else if (cmd === 'write-output' || cmd === 'write-host' || cmd === 'write-warning' || cmd === 'echo') {
      const val = evalScalar(argStr, vars);
      textLines.push(String(val));
    } else if (cmd === 'import-module' || cmd === 'ipmo') {
      // Simulated module import — succeeds cleanly
    } else if (cmd === 'new-modulemanifest') {
      const pathM = argStr.match(/-Path\s+(['"][^'"]+['"]|\S+)/i);
      const rootM = argStr.match(/-RootModule\s+(['"][^'"]+['"]|\S+)/i);
      const verM = argStr.match(/-ModuleVersion\s+(['"][^'"]+['"]|\S+)/i);
      const fnArrM = argStr.match(/-FunctionsToExport\s+@\(([^)]*)\)/i);
      const fnSingleM = !fnArrM ? argStr.match(/-FunctionsToExport\s+((?:['"][^'"]+['"]|[^\s-]+)(?:\s*,\s*(?:['"][^'"]+['"]|[^\s-]+))*)/i) : null;
      const manifestPath = pathM ? stripQuotes(pathM[1]) : 'Module.psd1';
      const rootModule = rootM ? stripQuotes(rootM[1]) : '';
      const moduleVersion = verM ? stripQuotes(verM[1]) : '1.0.0';
      const rawFns = fnArrM ? fnArrM[1] : fnSingleM ? fnSingleM[1] : '';
      const fns = rawFns
        ? rawFns
            .split(',')
            .map((s) => stripQuotes(s.trim()))
            .filter(Boolean)
        : [];
      const manifestObj: PSObject = {
        Path: manifestPath,
        RootModule: rootModule,
        ModuleVersion: moduleVersion,
        FunctionsToExport: fns.join(', '),
      };
      objects = [manifestObj];
      textLines.push(
        `Created manifest ${manifestPath} (RootModule: ${rootModule || '(none)'}, Version: ${moduleVersion}, FunctionsToExport: ${fns.join(', ') || '(none)'})`
      );
    } else if (cmd === 'format-table' || cmd === 'ft') {
      // Already formatted as table at end
    } else {
      return {
        objects: [],
        text: '',
        error: `The term '${cmdMatch[1]}' is not recognized as a cmdlet in this sandbox.`,
      };
    }
  }

  const text =
    textLines.length > 0
      ? textLines.join('\n')
      : objects.length > 0
        ? formatObjectsTable(objects)
        : '';

  return { objects, scalars: scalars.length > 0 ? scalars : undefined, text };
}

function evalScalarCondition(
  condExpr: string,
  vars: Record<string, PSValue>
): boolean {
  const cleaned = condExpr.trim();
  if (/\s+-and\s+/i.test(cleaned)) {
    return cleaned.split(/\s+-and\s+/i).every((p) => evalScalarCondition(p, vars));
  }
  if (/\s+-or\s+/i.test(cleaned)) {
    return cleaned.split(/\s+-or\s+/i).some((p) => evalScalarCondition(p, vars));
  }
  const cmp = cleaned.match(/^(.+?)\s+(-eq|-ne|-gt|-lt|-ge|-le|-match|-like)\s+(.+)$/i);
  if (!cmp) return false;
  const lhs = evalScalar(cmp[1], vars);
  const op = cmp[2].toLowerCase();
  const rhs = evalScalar(cmp[3], vars);
  if (op === '-eq') return String(lhs).toLowerCase() === String(rhs).toLowerCase();
  if (op === '-ne') return String(lhs).toLowerCase() !== String(rhs).toLowerCase();
  if (op === '-gt') return Number(lhs) > Number(rhs);
  if (op === '-lt') return Number(lhs) < Number(rhs);
  if (op === '-ge') return Number(lhs) >= Number(rhs);
  if (op === '-le') return Number(lhs) <= Number(rhs);
  if (op === '-match') return new RegExp(String(rhs), 'i').test(String(lhs));
  if (op === '-like') return matchLike(String(lhs), String(rhs));
  return false;
}

function splitTopLevelStatements(codeBlock: string): string[] {
  const rawLines = codeBlock.split('\n').filter((l) => !l.trim().startsWith('#'));
  const statements: string[] = [];
  let buffer = '';
  let braceDepth = 0;
  let parenDepth = 0;

  for (const line of rawLines) {
    const trimmed = line.trim();
    if (!trimmed && braceDepth === 0 && parenDepth === 0) continue;
    buffer += (buffer ? '\n' : '') + trimmed;
    let quote: '"' | "'" | null = null;
    for (const ch of trimmed) {
      if (quote) {
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === '{') braceDepth++;
      else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
      else if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    }
    if (braceDepth === 0 && parenDepth === 0) {
      // Attach trailing elseif / else / catch / finally blocks to previous if/try block
      if (/^(elseif|else|catch|finally)\b/i.test(buffer.trim()) && statements.length > 0) {
        statements[statements.length - 1] += ' ' + buffer;
      } else {
        statements.push(buffer);
      }
      buffer = '';
    }
  }
  if (buffer.trim()) statements.push(buffer.trim());
  return statements;
}

function parseTryChain(stmt: string): {
  tryBody: string;
  catchBody: string | null;
  finallyBody: string | null;
} | null {
  const s = stmt.trim();
  if (!/^try\s*\{/i.test(s)) return null;

  const extractBlock = (startPos: number): { body: string; nextPos: number } | null => {
    let pos = startPos;
    while (pos < s.length && /\s/.test(s[pos])) pos++;
    if (s[pos] !== '{') return null;
    let depth = 0;
    const bodyStart = pos + 1;
    while (pos < s.length) {
      if (s[pos] === '{') depth++;
      if (s[pos] === '}') {
        depth--;
        if (depth === 0) return { body: s.slice(bodyStart, pos), nextPos: pos + 1 };
      }
      pos++;
    }
    return null;
  };

  let pos = s.indexOf('{');
  const tryBlock = extractBlock(pos);
  if (!tryBlock) return null;
  pos = tryBlock.nextPos;

  let catchBody: string | null = null;
  let finallyBody: string | null = null;

  while (pos < s.length) {
    while (pos < s.length && /\s/.test(s[pos])) pos++;
    const rest = s.slice(pos);
    if (/^catch\b/i.test(rest)) {
      const bracePos = s.indexOf('{', pos);
      if (bracePos === -1) return null;
      const blk = extractBlock(bracePos);
      if (!blk) return null;
      catchBody = blk.body;
      pos = blk.nextPos;
    } else if (/^finally\b/i.test(rest)) {
      const bracePos = s.indexOf('{', pos);
      if (bracePos === -1) return null;
      const blk = extractBlock(bracePos);
      if (!blk) return null;
      finallyBody = blk.body;
      pos = blk.nextPos;
    } else {
      break;
    }
  }

  return { tryBody: tryBlock.body, catchBody, finallyBody };
}

function parseIfChain(stmt: string): { cond: string | null; body: string }[] | null {
  if (!/^if\s*\(/i.test(stmt.trim())) return null;
  const branches: { cond: string | null; body: string }[] = [];
  let pos = 0;
  const s = stmt.trim();

  while (pos < s.length) {
    while (pos < s.length && /\s/.test(s[pos])) pos++;
    if (pos >= s.length) break;

    const rest = s.slice(pos);
    let cond: string | null = null;
    if (/^(?:if|elseif)\s*\(/i.test(rest)) {
      const openParen = s.indexOf('(', pos);
      const closeParen = s.indexOf(')', openParen);
      if (closeParen === -1) return null;
      cond = s.slice(openParen + 1, closeParen).trim();
      pos = closeParen + 1;
    } else if (/^else\b/i.test(rest)) {
      pos += 4;
    } else {
      return null;
    }

    while (pos < s.length && /\s/.test(s[pos])) pos++;
    if (s[pos] !== '{') return null;
    let depth = 0;
    const bodyStart = pos + 1;
    while (pos < s.length) {
      if (s[pos] === '{') depth++;
      if (s[pos] === '}') {
        depth--;
        if (depth === 0) break;
      }
      pos++;
    }
    const body = s.slice(bodyStart, pos);
    pos++;
    branches.push({ cond, body });
  }
  return branches.length > 0 ? branches : null;
}

export async function runPowerShellQuestion(
  code: string,
  question: Question
): Promise<RunResult> {
  const statements = splitTopLevelStatements(code);

  if (statements.length === 0) {
    return {
      passed: false,
      stdout: '',
      stderr: 'Write your PowerShell command(s) below the comments, then click Run.',
      checks: [{ label: 'Command written', passed: false, detail: 'No PowerShell statements found.' }],
      runtimeLabel: 'Virtual PowerShell 7 Engine',
    };
  }

  const vars: Record<string, PSValue> = {
    psscriptroot: 'C:\\Modules\\ServerTools',
  };
  const funcs: Record<string, { name: string; params: string[]; body: string }> = {};
  let exportedFunctions: string[] | null = null;
  const allStdout: string[] = [];
  let lastObjects: PSObject[] = [];
  let errMsg = '';
  let errTerminating = false;

  const tokenizeCallArgs = (rawArgs: string): string[] => {
    const tokens: string[] = [];
    let cur = '';
    let depth = 0;
    let quote: '"' | "'" | null = null;
    for (let i = 0; i < rawArgs.length; i++) {
      const ch = rawArgs[i];
      if (quote) {
        if (ch === quote) quote = null;
        cur += ch;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
        continue;
      }
      if (ch === '(' || ch === '{' || ch === '[') depth++;
      else if (ch === ')' || ch === '}' || ch === ']') depth--;
      if (/\s/.test(ch) && depth === 0) {
        if (cur) {
          tokens.push(cur);
          cur = '';
        }
        continue;
      }
      cur += ch;
    }
    if (cur) tokens.push(cur);
    return tokens;
  };

  const invokeUserFunction = (
    fnKey: string,
    rawArgs: string,
    outputTarget: string[],
    insideTry: boolean
  ) => {
    const fn = funcs[fnKey];
    if (!fn) return;
    const savedVars = { ...vars };
    if (rawArgs) {
      const tokens = tokenizeCallArgs(rawArgs);
      let posIdx = 0;
      for (let ti = 0; ti < tokens.length; ti++) {
        if (tokens[ti].startsWith('-') && tokens[ti + 1] !== undefined) {
          const pName = tokens[ti].slice(1).toLowerCase();
          const argVal = tokens[ti + 1];
          const arrVal = evalRangeOrArray(argVal, savedVars);
          vars[pName] = arrVal !== null ? arrVal : evalScalar(argVal, savedVars);
          ti++;
        } else if (fn.params[posIdx]) {
          const argVal = tokens[ti];
          const arrVal = evalRangeOrArray(argVal, savedVars);
          vars[fn.params[posIdx]] = arrVal !== null ? arrVal : evalScalar(argVal, savedVars);
          posIdx++;
        }
      }
    }
    execBlock(splitTopLevelStatements(fn.body), insideTry, outputTarget);
    Object.keys(vars).forEach((k) => {
      if (!(k in savedVars)) delete vars[k];
      else vars[k] = savedVars[k];
    });
  };

  const execBlock = (stmts: string[], insideTry = false, outputTarget: string[] = allStdout) => {
    for (const stmt of stmts) {
      if (errMsg && errTerminating) break;

      // Try / Catch / Finally block
      const tryChain = parseTryChain(stmt);
      if (tryChain) {
        const prevErr = errMsg;
        const prevTerm = errTerminating;
        errMsg = '';
        errTerminating = false;

        execBlock(splitTopLevelStatements(tryChain.tryBody), true, outputTarget);

        if (errMsg && errTerminating && tryChain.catchBody !== null) {
          const caughtMessage = errMsg;
          errMsg = '';
          errTerminating = false;
          const prevUnder = vars._;
          const prevPsItem = vars.psitem;
          vars._ = { Message: caughtMessage };
          vars.psitem = { Message: caughtMessage };
          execBlock(splitTopLevelStatements(tryChain.catchBody), insideTry, outputTarget);
          if (prevUnder === undefined) delete vars._;
          else vars._ = prevUnder;
          if (prevPsItem === undefined) delete vars.psitem;
          else vars.psitem = prevPsItem;
        } else if (prevErr && !errMsg) {
          errMsg = prevErr;
          errTerminating = prevTerm;
        }

        if (tryChain.finallyBody !== null) {
          const savedErr = errMsg;
          const savedTerm = errTerminating;
          errMsg = '';
          errTerminating = false;
          execBlock(splitTopLevelStatements(tryChain.finallyBody), insideTry, outputTarget);
          if (!errMsg && savedErr) {
            errMsg = savedErr;
            errTerminating = savedTerm;
          }
        }
        continue;
      }

      // Function definition: function Verb-Noun { param($a, $b) ... }
      const fnMatch = stmt.match(/^function\s+([A-Za-z0-9_-]+)\s*\{([\s\S]*)\}$/i);
      if (fnMatch) {
        const [, fnName, rawBody] = fnMatch;
        let body = rawBody.trim();
        let params: string[] = [];
        const paramMatch = body.match(/^param\s*\(([^)]*)\)/i);
        if (paramMatch) {
          params = paramMatch[1]
            .split(',')
            .map((p) => {
              const vm = p.match(/\$([A-Za-z_]\w*)/);
              return vm ? vm[1].toLowerCase() : '';
            })
            .filter(Boolean);
          body = body.slice(paramMatch[0].length).trim();
        }
        funcs[fnName.toLowerCase()] = { name: fnName, params, body };
        continue;
      }

      // Export-ModuleMember -Function Func1, Func2 (or @('Func1') or $var)
      const exportMatch = stmt.match(/^export-modulemember\s+([\s\S]+)$/i);
      if (exportMatch) {
        const argPart = exportMatch[1].trim();
        const fnListMatch = argPart.match(/-function\s+([\s\S]+)$/i);
        const rawList = (fnListMatch ? fnListMatch[1] : argPart).trim();
        let names: string[] = [];
        if (rawList.startsWith('$')) {
          const v = vars[rawList.slice(1).toLowerCase()];
          names = String(v ?? '')
            .split(',')
            .map((s) => stripQuotes(s.trim()))
            .filter(Boolean);
        } else {
          const unwrapped = rawList.replace(/^@\(/, '').replace(/\)$/, '');
          names = unwrapped
            .split(',')
            .map((s) => stripQuotes(s.trim()))
            .filter(Boolean);
        }
        if (names.includes('*')) {
          exportedFunctions = Object.values(funcs).map((f) => f.name);
        } else {
          const resolved: string[] = [];
          for (const n of names) {
            const found = funcs[n.toLowerCase()];
            if (!found) {
              errMsg = `Export-ModuleMember: Function '${n}' is not defined in this module.`;
              errTerminating = true;
              break;
            }
            if (!resolved.includes(found.name)) resolved.push(found.name);
          }
          if (!errMsg) {
            exportedFunctions = resolved;
          }
        }
        continue;
      }

      // Get-Command -Module <name> (lists ONLY exported public functions!)
      const getCmdMatch = stmt.match(/^get-command\s+.*-module\s+(['"][^'"]+['"]|\S+)/i);
      if (getCmdMatch) {
        const modName = stripQuotes(getCmdMatch[1]);
        const visible = exportedFunctions ?? Object.values(funcs).map((f) => f.name);
        const objs: PSObject[] = visible.map((name) => ({
          CommandType: 'Function',
          Name: name,
          Source: modName,
        }));
        lastObjects = objs;
        if (objs.length > 0) {
          outputTarget.push(formatObjectsTable(objs));
        }
        continue;
      }

      // Standard for ($i = 1; $i -le 4; $i++) { ... } loop
      const forMatch = stmt.match(
        /^for\s*\(\s*([^;]+);\s*([^;]+);\s*([^)]+)\)\s*\{([\s\S]*)\}$/i
      );
      if (forMatch) {
        const [, initPart, condPart, stepPart, body] = forMatch;
        const innerStmts = splitTopLevelStatements(body);
        execBlock([initPart.trim()], insideTry, outputTarget);
        let guard = 0;
        while (evalScalarCondition(condPart.trim(), vars) && guard < 200) {
          guard++;
          execBlock(innerStmts, insideTry, outputTarget);
          if (errMsg && (errTerminating || !insideTry)) break;
          const stepTrim = stepPart.trim();
          const incM = stepTrim.match(/^\$([A-Za-z_]\w*)\s*(\+\+|--)$/);
          if (incM) {
            const k = incM[1].toLowerCase();
            vars[k] = Number(vars[k] ?? 0) + (incM[2] === '++' ? 1 : -1);
          } else {
            execBlock([stepTrim], insideTry, outputTarget);
          }
        }
        continue;
      }

      // Foreach loop (supports ranges 1..4 / 5..1, arrays @(...), and $var arrays!)
      const foreachMatch = stmt.match(
        /^foreach\s*\(\s*\$([A-Za-z_]\w*)\s+in\s+([\s\S]+?)\)\s*\{([\s\S]*)\}$/i
      );
      if (foreachMatch) {
        const [, iterVar, sourceExpr, body] = foreachMatch;
        const rawItems = evalRangeOrArray(sourceExpr.trim(), vars) ?? [];
        const innerStmts = splitTopLevelStatements(body);
        for (const item of rawItems) {
          vars[iterVar.toLowerCase()] = item;
          execBlock(innerStmts, insideTry, outputTarget);
          if (errMsg && (errTerminating || !insideTry)) break;
        }
        continue;
      }

      // Compound assignment: $total += $x or $total -= $x
      const compAssign = stmt.match(/^\$([A-Za-z_]\w*)\s*(\+=|-=)\s*([\s\S]+)$/);
      if (compAssign) {
        const [, vName, op, rhs] = compAssign;
        const k = vName.toLowerCase();
        const rhsVal = evalScalar(rhs, vars);
        const prev = vars[k];
        if (op === '+=') {
          vars[k] = typeof prev === 'string' || typeof rhsVal === 'string'
            ? String(prev ?? '') + String(rhsVal)
            : Number(prev ?? 0) + Number(rhsVal);
        } else {
          vars[k] = Number(prev ?? 0) - Number(rhsVal);
        }
        continue;
      }

      // If / elseif / else chain
      const ifBranches = parseIfChain(stmt);
      if (ifBranches) {
        for (const br of ifBranches) {
          if (br.cond === null || evalScalarCondition(br.cond, vars)) {
            execBlock(splitTopLevelStatements(br.body), insideTry, outputTarget);
            break;
          }
        }
        continue;
      }

      // Variable assignment (supports arrays, ranges, pipelines, PSCustomObject, & function calls!)
      const assignMatch = stmt.match(/^\$([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/);
      if (assignMatch) {
        const [, vName, rhs] = assignMatch;
        const rhsTrim = rhs.trim();
        const rhsCall = rhsTrim.match(/^([A-Za-z0-9_-]+)(?:\s+([\s\S]*))?$/);
        if (rhsCall && funcs[rhsCall[1].toLowerCase()]) {
          const captured: string[] = [];
          invokeUserFunction(rhsCall[1].toLowerCase(), (rhsCall[2] ?? '').trim(), captured, insideTry);
          vars[vName.toLowerCase()] = captured.join('\n');
        } else if (/^\[PSCustomObject\]/i.test(rhsTrim)) {
          const parsed = parsePSCustomObject(rhsTrim, vars);
          if (!parsed) {
            errMsg = 'Check your [PSCustomObject]@{ Key = Value } syntax.';
            break;
          }
          vars[vName.toLowerCase()] = parsed;
        } else if (rhsTrim.includes('|')) {
          const pipeRes = runPipeline(rhsTrim, vars);
          if (pipeRes.error) {
            errMsg = pipeRes.error;
            errTerminating = Boolean(pipeRes.terminating);
            if (errTerminating || !insideTry) break;
          } else if (pipeRes.objects.length > 0) {
            vars[vName.toLowerCase()] = pipeRes.objects.length === 1 ? pipeRes.objects[0] : pipeRes.objects;
          } else if (pipeRes.scalars) {
            vars[vName.toLowerCase()] = pipeRes.scalars;
          } else {
            vars[vName.toLowerCase()] = pipeRes.text;
          }
        } else {
          const arrOrRange = evalRangeOrArray(rhsTrim, vars);
          if (arrOrRange !== null && (/^@\(|^\S+\.\.\S+$/.test(rhsTrim))) {
            vars[vName.toLowerCase()] = arrOrRange;
          } else {
            vars[vName.toLowerCase()] = evalScalar(rhsTrim, vars);
          }
        }
        continue;
      }

      // User-defined function call: Test-DiskHealth -Percent 92 OR Test-DiskHealth 92
      const callMatch = stmt.match(/^([A-Za-z0-9_-]+)(?:\s+([\s\S]*))?$/);
      if (callMatch && funcs[callMatch[1].toLowerCase()]) {
        invokeUserFunction(callMatch[1].toLowerCase(), (callMatch[2] ?? '').trim(), outputTarget, insideTry);
        continue;
      }

      // Return statement inside function
      if (/^return\s+/i.test(stmt)) {
        const val = evalScalar(stmt.replace(/^return\s+/i, '').trim(), vars);
        outputTarget.push(String(val));
        continue;
      }

      const res = runPipeline(stmt, vars);
      if (res.error) {
        errMsg = res.error;
        errTerminating = Boolean(res.terminating);
        if (errTerminating || !insideTry) break;
        // Non-terminating error inside try{} does NOT jump to catch{} — authentic PowerShell!
        continue;
      }
      if (res.objects.length > 0) lastObjects = res.objects;
      if (res.text) outputTarget.push(res.text);
    }
  };

  execBlock(statements);

  const stdout = allStdout.join('\n');
  const checks: TestCheckResult[] = [];
  const fullCode = statements.join('\n');

  const CMDLET_SYNONYMS: Record<string, string[]> = {
    'get-process': ['get-process', 'gps', 'ps'],
    'where-object': ['where-object', 'where', '?'],
    'select-object': ['select-object', 'select'],
    'sort-object': ['sort-object', 'sort'],
    'get-service': ['get-service', 'gsv'],
    'get-childitem': ['get-childitem', 'gci', 'dir', 'ls'],
    'measure-object': ['measure-object', 'measure'],
    'group-object': ['group-object', 'group'],
    'get-member': ['get-member', 'gm'],
    'get-content': ['get-content', 'gc', 'cat'],
    'select-string': ['select-string', 'sls'],
    'write-output': ['write-output', 'write-host', 'write-warning', 'echo'],
    'foreach-object': ['foreach-object', 'foreach', '%'],
    '-erroraction': ['-erroraction', '-ea'],
  };

  const normLines = (s: string) =>
    s
      .replace(/^\n+|\n+$/g, '')
      .split('\n')
      .map((l) => l.trimEnd())
      .join('\n');

  for (const check of question.validation.psChecks ?? []) {
    if (errMsg) {
      checks.push({ label: check.label, passed: false, detail: 'Fix the error first.' });
      continue;
    }
    switch (check.type) {
      case 'stdout_includes': {
        const target = String(check.expected ?? check.target ?? '');
        const ok = stdout.toLowerCase().includes(target.toLowerCase());
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected output to include "${target}"`,
        });
        break;
      }
      case 'stdout_exact': {
        const target = String(check.expected ?? check.target ?? '');
        const ok = normLines(stdout).toLowerCase() === normLines(target).toLowerCase();
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected "${target}", got "${stdout.trim() || '(empty)'}"`,
        });
        break;
      }
      case 'object_count': {
        const expectedCount = Number(check.expected ?? 0);
        const ok = lastObjects.length === expectedCount;
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected ${expectedCount} object(s), got ${lastObjects.length}`,
        });
        break;
      }
      case 'object_field_values': {
        const field = check.target ?? 'Name';
        const expectedList = Array.isArray(check.expected) ? check.expected : [];
        const actualList = lastObjects.map((o) => String(getPropCI(o, field) ?? ''));
        const requiresOrder = /ordered|then/i.test(check.label);
        const ok = requiresOrder
          ? actualList.length === expectedList.length &&
            actualList.every((v, idx) => v.toLowerCase() === expectedList[idx].toLowerCase())
          : actualList.length === expectedList.length &&
            [...actualList]
              .map((v) => v.toLowerCase())
              .sort()
              .every(
                (v, idx) =>
                  v ===
                  [...expectedList]
                    .map((e) => e.toLowerCase())
                    .sort()[idx]
              );
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected [${expectedList.join(', ')}], got [${actualList.join(', ')}]`,
        });
        break;
      }
      case 'command_includes': {
        const target = String(check.expected ?? check.target ?? '').toLowerCase();
        const candidates = CMDLET_SYNONYMS[target] ?? [target];
        const lowerCode = fullCode.toLowerCase();
        const ok = candidates.some((c) => {
          if (c === '?' || c === '%') {
            return new RegExp(`(^|[|\\s])${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(lowerCode);
          }
          if (c.startsWith('[') || c.startsWith('-')) {
            return lowerCode.includes(c);
          }
          return new RegExp(`(^|[^a-z0-9_-])${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9_-]|$)`).test(lowerCode);
        });
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Try using ${check.expected ?? check.target}`,
        });
        break;
      }
      case 'exported_functions': {
        const expectedList = Array.isArray(check.expected)
          ? check.expected.map((s) => s.toLowerCase()).sort()
          : [];
        const actualRaw = exportedFunctions ?? Object.values(funcs).map((f) => f.name);
        const actualSorted = actualRaw.map((s) => s.toLowerCase()).sort();
        const ok =
          exportedFunctions !== null &&
          actualSorted.length === expectedList.length &&
          actualSorted.every((v, idx) => v === expectedList[idx]);
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok
            ? undefined
            : exportedFunctions === null
              ? 'Call Export-ModuleMember -Function ... so private helpers stay hidden.'
              : `Exported [${actualRaw.join(', ')}], expected only [${(Array.isArray(check.expected) ? check.expected : []).join(', ')}]`,
        });
        break;
      }
    }
  }

  const passed = !errMsg && checks.length > 0 && checks.every((c) => c.passed);

  return {
    passed,
    stdout,
    stderr: errMsg || undefined,
    checks,
    runtimeLabel: 'Virtual PowerShell 7 Engine',
  };
}
