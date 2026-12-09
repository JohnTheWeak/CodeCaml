import type { Question, RunResult, TestCheckResult } from '../types';

interface VNode {
  type: 'file' | 'dir';
  mode: string; // e.g. '644' or '755'
  content?: string;
}

type VFS = Record<string, VNode>;

function createInitialFS(): VFS {
  return {
    '/': { type: 'dir', mode: '755' },
    '/home': { type: 'dir', mode: '755' },
    '/home/learner': { type: 'dir', mode: '755' },
    '/home/learner/.env': {
      type: 'file',
      mode: '600',
      content: 'APP_ENV=development\nPORT=3000\n',
    },
    '/home/learner/.bashrc': {
      type: 'file',
      mode: '644',
      content: 'export PATH="$HOME/bin:$PATH"\n',
    },
    '/home/learner/notes.txt': {
      type: 'file',
      mode: '644',
      content: 'Review Linux paths\nPractice grep and pipes\nCheck script permissions\n',
    },
    '/home/learner/server.log': {
      type: 'file',
      mode: '644',
      content: [
        '2026-12-07 09:00:01 INFO Server started on port 8080',
        '2026-12-07 09:04:12 ERROR Database connection timed out',
        '2026-12-07 09:05:44 WARN High memory usage detected',
        '2026-12-07 09:08:19 INFO User alex logged in',
        '2026-12-07 09:11:03 ERROR Failed to write session file',
        '2026-12-07 09:14:50 ERROR Cache server unreachable',
        '2026-12-07 09:19:22 INFO Health check passed',
      ].join('\n') + '\n',
    },
    '/home/learner/auth.log': {
      type: 'file',
      mode: '644',
      content: [
        'Dec 07 08:10:01 sshd Accepted password for maya',
        'Dec 07 08:12:44 sshd Failed password for root from 10.0.0.5',
        'Dec 07 08:13:02 sshd Failed password for admin from 10.0.0.5',
        'Dec 07 08:14:15 sshd Accepted publickey for dev',
        'Dec 07 08:16:30 sshd Failed password for guest from 10.0.0.9',
        'Dec 07 08:19:11 sshd Failed password for root from 10.0.0.5',
      ].join('\n') + '\n',
    },
    '/home/learner/scripts': { type: 'dir', mode: '755' },
    '/home/learner/scripts/backup.sh': {
      type: 'file',
      mode: '644',
      content: '#!/usr/bin/env bash\necho "Backup complete"\n',
    },
    '/home/learner/logs': { type: 'dir', mode: '755' },
    '/home/learner/logs/app.log': {
      type: 'file',
      mode: '644',
      content: 'INFO App booted\nINFO Ready\n',
    },
    '/home/learner/docs': { type: 'dir', mode: '755' },
    '/home/learner/docs/guide.md': {
      type: 'file',
      mode: '644',
      content: '# CodeCaml Linux Guide\n',
    },
    '/home/learner/users.csv': {
      type: 'file',
      mode: '644',
      content: 'maya,engineering\nliam,sales\nnoah,engineering\nava,support\n',
    },
    '/home/learner/names.txt': {
      type: 'file',
      mode: '644',
      content: 'zoe\nmaya\nliam\nmaya\nava\nliam\n',
    },
    '/home/learner/temp.tmp': {
      type: 'file',
      mode: '644',
      content: 'old cache data\n',
    },
  };
}

function resolvePath(cwd: string, target: string): string {
  if (!target || target === '.') return cwd;
  let path = target.replace(/^~(?=\/|$)/, '/home/learner');
  if (!path.startsWith('/')) {
    path = `${cwd === '/' ? '' : cwd}/${path}`;
  }
  const parts = path.split('/').filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') stack.pop();
    else stack.push(part);
  }
  return '/' + stack.join('/');
}

function modeToRwx(type: 'file' | 'dir', mode: string): string {
  const digits = mode.padStart(3, '0').slice(-3).split('').map(Number);
  const map = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'];
  return (type === 'dir' ? 'd' : '-') + digits.map((d) => map[d] ?? '---').join('');
}

function tokenize(cmd: string): string[] {
  const tokens: string[] = [];
  let cur = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (quote) {
      if (ch === quote) quote = null;
      else cur += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (cur) {
        tokens.push(cur);
        cur = '';
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);
  return tokens;
}

function globToRegex(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
  return new RegExp(`^${escaped}$`);
}

function parentDir(path: string): string {
  const idx = path.lastIndexOf('/');
  return idx <= 0 ? '/' : path.slice(0, idx);
}

function baseName(path: string): string {
  const idx = path.lastIndexOf('/');
  return path.slice(idx + 1);
}

function expandEnvVars(cmd: string, env: Record<string, string>, lastExitCode = 0): string {
  let out = '';
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      out += ch;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      out += ch;
      continue;
    }
    if (ch === '$' && !inSingle) {
      if (cmd[i + 1] === '?') {
        out += String(lastExitCode);
        i += 1;
        continue;
      }
      const m = cmd.slice(i + 1).match(/^([A-Za-z_][A-Za-z0-9_]*)/);
      if (m) {
        out += env[m[1]] ?? '';
        i += m[1].length;
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function executeSingle(
  rawCmd: string,
  stdin: string,
  fs: VFS,
  state: { cwd: string; env: Record<string, string>; lastExitCode: number; strictExit: boolean }
): { stdout: string; stderr: string; exitCode?: number } {
  const expandedCmd = expandEnvVars(rawCmd, state.env, state.lastExitCode);
  const tokens = tokenize(expandedCmd.trim());
  if (tokens.length === 0) return { stdout: '', stderr: '', exitCode: 0 };

  const cmd = tokens[0];
  const args = tokens.slice(1);

  switch (cmd) {
    case 'pwd':
      return { stdout: state.cwd + '\n', stderr: '' };

    case 'echo':
      return { stdout: args.join(' ') + '\n', stderr: '' };

    case 'cd': {
      const target = resolvePath(state.cwd, args[0] ?? '~');
      if (!fs[target] || fs[target].type !== 'dir') {
        return { stdout: '', stderr: `cd: no such directory: ${args[0]}` };
      }
      state.cwd = target;
      return { stdout: '', stderr: '' };
    }

    case 'ls': {
      let showAll = false;
      let longFmt = false;
      const paths: string[] = [];
      for (const a of args) {
        if (a.startsWith('-')) {
          if (a.includes('a')) showAll = true;
          if (a.includes('l')) longFmt = true;
        } else {
          paths.push(a);
        }
      }
      const target = resolvePath(state.cwd, paths[0] ?? '.');
      const node = fs[target];
      if (!node) return { stdout: '', stderr: `ls: cannot access '${paths[0]}': No such file or directory` };

      if (node.type === 'file') {
        const name = baseName(target);
        return {
          stdout: longFmt ? `${modeToRwx('file', node.mode)} 1 learner learner ${node.content?.length ?? 0} ${name}\n` : `${name}\n`,
          stderr: '',
        };
      }

      const prefix = target === '/' ? '/' : `${target}/`;
      const children = Object.keys(fs)
        .filter((k) => k.startsWith(prefix) && !k.slice(prefix.length).includes('/'))
        .map((k) => ({ name: baseName(k), node: fs[k] }))
        .filter((item) => showAll || !item.name.startsWith('.'))
        .sort((a, b) => a.name.localeCompare(b.name));

      const entries = showAll
        ? [{ name: '.', node }, { name: '..', node }, ...children]
        : children;

      if (longFmt) {
        return {
          stdout:
            entries
              .map(
                (e) =>
                  `${modeToRwx(e.node.type, e.node.mode)} 1 learner learner ${String(e.node.content?.length ?? 4096).padStart(4, ' ')} ${e.name}`
              )
              .join('\n') + '\n',
          stderr: '',
        };
      }
      return { stdout: entries.map((e) => e.name).join('  ') + '\n', stderr: '' };
    }

    case 'cat': {
      if (args.length === 0) return { stdout: stdin, stderr: '' };
      let out = '';
      for (const a of args) {
        const p = resolvePath(state.cwd, a);
        const n = fs[p];
        if (!n) return { stdout: '', stderr: `cat: ${a}: No such file or directory` };
        if (n.type === 'dir') return { stdout: '', stderr: `cat: ${a}: Is a directory` };
        out += n.content ?? '';
      }
      return { stdout: out, stderr: '' };
    }

    case 'head':
    case 'tail': {
      let count = 10;
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) {
          count = parseInt(args[i + 1], 10) || 10;
          i++;
        } else if (/^-\d+$/.test(args[i])) {
          count = parseInt(args[i].slice(1), 10) || 10;
        } else {
          files.push(args[i]);
        }
      }
      let text = stdin;
      if (files.length > 0) {
        const p = resolvePath(state.cwd, files[0]);
        if (!fs[p] || fs[p].type !== 'file') {
          return { stdout: '', stderr: `${cmd}: cannot open '${files[0]}'` };
        }
        text = fs[p].content ?? '';
      }
      const lines = text.replace(/\n$/, '').split('\n');
      const sliced = cmd === 'head' ? lines.slice(0, count) : lines.slice(-count);
      return { stdout: sliced.join('\n') + '\n', stderr: '' };
    }

    case 'grep': {
      let ignoreCase = false;
      let countOnly = false;
      let lineNumbers = false;
      let invert = false;
      let quiet = false;
      const rest: string[] = [];

      for (const a of args) {
        if (a.startsWith('-')) {
          if (a.includes('i')) ignoreCase = true;
          if (a.includes('c')) countOnly = true;
          if (a.includes('n')) lineNumbers = true;
          if (a.includes('v')) invert = true;
          if (a.includes('q')) quiet = true;
        } else {
          rest.push(a);
        }
      }
      const pattern = rest[0];
      if (!pattern) return { stdout: '', stderr: 'grep: missing search pattern', exitCode: 2 };
      const fileArg = rest[1];
      let text = stdin;
      if (fileArg) {
        const p = resolvePath(state.cwd, fileArg);
        if (!fs[p] || fs[p].type !== 'file') {
          return { stdout: '', stderr: `grep: ${fileArg}: No such file or directory`, exitCode: 2 };
        }
        text = fs[p].content ?? '';
      }

      const regex = new RegExp(pattern, ignoreCase ? 'i' : '');
      const lines = text.replace(/\n$/, '').split('\n').filter((l) => l.length > 0);
      const matched: string[] = [];
      lines.forEach((line, idx) => {
        const hit = regex.test(line);
        if (invert ? !hit : hit) {
          matched.push(lineNumbers ? `${idx + 1}:${line}` : line);
        }
      });

      const exitCode = matched.length > 0 ? 0 : 1;
      if (quiet) return { stdout: '', stderr: '', exitCode };
      if (countOnly) return { stdout: `${matched.length}\n`, stderr: '', exitCode };
      return { stdout: matched.length ? matched.join('\n') + '\n' : '', stderr: '', exitCode };
    }

    case 'wc': {
      let linesOnly = false;
      let wordsOnly = false;
      const files: string[] = [];
      for (const a of args) {
        if (a === '-l') linesOnly = true;
        else if (a === '-w') wordsOnly = true;
        else if (!a.startsWith('-')) files.push(a);
      }
      let text = stdin;
      if (files[0]) {
        const p = resolvePath(state.cwd, files[0]);
        if (!fs[p] || fs[p].type !== 'file') {
          return { stdout: '', stderr: `wc: ${files[0]}: No such file or directory` };
        }
        text = fs[p].content ?? '';
      }
      const lineCount = text ? text.replace(/\n$/, '').split('\n').filter(Boolean).length : 0;
      const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
      const byteCount = text.length;

      if (linesOnly) return { stdout: `${lineCount}\n`, stderr: '' };
      if (wordsOnly) return { stdout: `${wordCount}\n`, stderr: '' };
      return { stdout: `${lineCount} ${wordCount} ${byteCount}\n`, stderr: '' };
    }

    case 'sort': {
      let reverse = false;
      let unique = false;
      let numeric = false;
      let fileArg: string | undefined;
      for (const a of args) {
        if (a.startsWith('-')) {
          if (a.includes('r')) reverse = true;
          if (a.includes('u')) unique = true;
          if (a.includes('n')) numeric = true;
        } else {
          fileArg = a;
        }
      }
      let text = stdin;
      if (fileArg) {
        const p = resolvePath(state.cwd, fileArg);
        if (!fs[p] || fs[p].type !== 'file') return { stdout: '', stderr: `sort: ${fileArg}: No such file` };
        text = fs[p].content ?? '';
      }
      let lines = text.replace(/\n$/, '').split('\n').filter(Boolean);
      if (numeric) {
        lines.sort((a, b) => {
          const na = parseFloat(a.trim()) || 0;
          const nb = parseFloat(b.trim()) || 0;
          return na !== nb ? na - nb : a.localeCompare(b);
        });
      } else {
        lines.sort();
      }
      if (reverse) lines.reverse();
      if (unique) lines = Array.from(new Set(lines));
      return { stdout: lines.join('\n') + (lines.length ? '\n' : ''), stderr: '' };
    }

    case 'uniq': {
      const count = args.includes('-c');
      const fileArg = args.find((a) => !a.startsWith('-'));
      let text = stdin;
      if (fileArg) {
        const p = resolvePath(state.cwd, fileArg);
        if (!fs[p] || fs[p].type !== 'file') return { stdout: '', stderr: `uniq: ${fileArg}: No such file` };
        text = fs[p].content ?? '';
      }
      const lines = text.replace(/\n$/, '').split('\n').filter(Boolean);
      const out: string[] = [];
      let i = 0;
      while (i < lines.length) {
        let j = i + 1;
        while (j < lines.length && lines[j] === lines[i]) j++;
        out.push(count ? `${j - i} ${lines[i]}` : lines[i]);
        i = j;
      }
      return { stdout: out.join('\n') + (out.length ? '\n' : ''), stderr: '' };
    }

    case 'cut': {
      let delim = '\t';
      let field = 1;
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-d' && args[i + 1]) {
          delim = args[i + 1];
          i++;
        } else if (args[i].startsWith('-d') && args[i].length > 2) {
          delim = args[i].slice(2);
        } else if (args[i] === '-f' && args[i + 1]) {
          field = parseInt(args[i + 1], 10) || 1;
          i++;
        } else if (args[i].startsWith('-f') && args[i].length > 2) {
          field = parseInt(args[i].slice(2), 10) || 1;
        } else {
          files.push(args[i]);
        }
      }
      let text = stdin;
      if (files[0]) {
        const p = resolvePath(state.cwd, files[0]);
        if (!fs[p] || fs[p].type !== 'file') return { stdout: '', stderr: `cut: ${files[0]}: No such file` };
        text = fs[p].content ?? '';
      }
      const out = text
        .replace(/\n$/, '')
        .split('\n')
        .filter(Boolean)
        .map((line) => line.split(delim)[field - 1] ?? '');
      return { stdout: out.join('\n') + (out.length ? '\n' : ''), stderr: '' };
    }

    case 'tr': {
      const cleanArgs = args.filter((a) => !a.startsWith('-'));
      if (cleanArgs.length < 2) {
        return { stdout: '', stderr: 'tr: usage tr <set1> <set2>' };
      }
      const [fromSet, toSet] = cleanArgs;
      let out = stdin;
      if ((fromSet === 'a-z' || fromSet === '[:lower:]') && (toSet === 'A-Z' || toSet === '[:upper:]')) {
        out = stdin.toUpperCase();
      } else if ((fromSet === 'A-Z' || fromSet === '[:upper:]') && (toSet === 'a-z' || toSet === '[:lower:]')) {
        out = stdin.toLowerCase();
      } else {
        const escaped = fromSet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        out = stdin.replace(new RegExp(escaped, 'g'), toSet);
      }
      return { stdout: out, stderr: '' };
    }

    case 'sed': {
      const expr = args[0];
      if (!expr || !expr.startsWith('s/')) {
        return { stdout: '', stderr: "sed: expected substitution like sed 's/old/new/g' file" };
      }
      const parts = expr.split('/');
      if (parts.length < 4) {
        return { stdout: '', stderr: 'sed: invalid substitution expression' };
      }
      const [, search, replace, flags] = parts;
      const fileArg = args[1];
      let text = stdin;
      if (fileArg) {
        const p = resolvePath(state.cwd, fileArg);
        if (!fs[p] || fs[p].type !== 'file') return { stdout: '', stderr: `sed: ${fileArg}: No such file` };
        text = fs[p].content ?? '';
      }
      const regex = new RegExp(search, flags.includes('g') ? 'g' : '');
      const out = text
        .replace(/\n$/, '')
        .split('\n')
        .map((line) => line.replace(regex, replace))
        .join('\n');
      return { stdout: out + '\n', stderr: '' };
    }

    case 'awk': {
      let delim: string | RegExp = /\s+/;
      let program = '';
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-F' && args[i + 1]) {
          delim = args[i + 1];
          i++;
        } else if (args[i].startsWith('-F') && args[i].length > 2) {
          delim = args[i].slice(2);
        } else if (!program) {
          program = args[i];
        } else {
          files.push(args[i]);
        }
      }
      let text = stdin;
      if (files[0]) {
        const p = resolvePath(state.cwd, files[0]);
        if (!fs[p] || fs[p].type !== 'file') return { stdout: '', stderr: `awk: ${files[0]}: No such file` };
        text = fs[p].content ?? '';
      }
      const printMatch = program.match(/print\s+([^}]+)/);
      if (!printMatch) {
        return { stdout: '', stderr: "awk: expected pattern like '{print $1}'" };
      }
      const colTokens = printMatch[1]
        .trim()
        .split(/[,\s]+/)
        .filter((t) => /^\$(\d+|NF)$/.test(t));

      const out = text
        .replace(/\n$/, '')
        .split('\n')
        .filter(Boolean)
        .map((line) => {
          const cols = typeof delim === 'string' ? line.split(delim) : line.trim().split(delim);
          return colTokens
            .map((tok) => {
              if (tok === '$NF') return cols[cols.length - 1] ?? '';
              const n = parseInt(tok.slice(1), 10);
              return n === 0 ? line : cols[n - 1] ?? '';
            })
            .join(' ');
        })
        .join('\n');
      return { stdout: out + (out ? '\n' : ''), stderr: '' };
    }

    case 'ln': {
      const cleanArgs = args.filter((a) => !a.startsWith('-'));
      if (cleanArgs.length < 2) return { stdout: '', stderr: 'ln: usage ln -s <target> <link_name>' };
      const targetPath = resolvePath(state.cwd, cleanArgs[0]);
      if (!fs[targetPath]) return { stdout: '', stderr: `ln: target '${cleanArgs[0]}' does not exist` };
      const linkPath = resolvePath(state.cwd, cleanArgs[1]);
      fs[linkPath] = { type: 'file', mode: '777', content: fs[targetPath].content ?? '' };
      return { stdout: '', stderr: '' };
    }

    case 'tar': {
      const archiveArg = args.find((a) => a.endsWith('.tar.gz') || a.endsWith('.tgz') || a.endsWith('.tar'));
      if (!archiveArg) return { stdout: '', stderr: 'tar: specify an archive name like backup.tar.gz' };
      const archivePath = resolvePath(state.cwd, archiveArg);
      const sources = args.filter((a) => !a.startsWith('-') && a !== archiveArg);
      if (sources.length === 0) return { stdout: '', stderr: 'tar: missing files or folder to archive' };
      for (const s of sources) {
        const sp = resolvePath(state.cwd, s);
        if (!fs[sp]) return { stdout: '', stderr: `tar: ${s}: Cannot stat: No such file or directory` };
      }
      fs[archivePath] = { type: 'file', mode: '644', content: `ARCHIVE:${sources.join(',')}\n` };
      return { stdout: '', stderr: '' };
    }

    case 'export': {
      const assignment = args.join(' ');
      const eq = assignment.indexOf('=');
      if (eq === -1) return { stdout: '', stderr: 'export: usage export NAME=VALUE' };
      const key = assignment.slice(0, eq).trim();
      const val = assignment.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      state.env[key] = val;
      return { stdout: '', stderr: '' };
    }

    case 'env': {
      const lines = Object.entries(state.env).map(([k, v]) => `${k}=${v}`);
      return { stdout: lines.join('\n') + '\n', stderr: '' };
    }

    case 'df': {
      return {
        stdout: [
          'Filesystem      Size  Used Avail Use% Mounted on',
          '/dev/sda1        50G   44G  6.0G  88% /',
          '/dev/sdb1       100G   32G   68G  32% /var/log',
        ].join('\n') + '\n',
        stderr: '',
      };
    }

    case 'ps': {
      return {
        stdout: [
          'USER       PID %CPU %MEM COMMAND',
          'root       412  0.2  1.1 /usr/sbin/sshd -D',
          'www-data   890  2.4  3.5 nginx: worker process',
          'postgres  1024  4.8  8.2 postgres: main server',
          'learner   1488  0.5  1.4 python3 monitor.py',
        ].join('\n') + '\n',
        stderr: '',
      };
    }

    case 'systemctl': {
      const [action, service] = args;
      if (!action || !service) return { stdout: '', stderr: 'systemctl: usage systemctl status <service>' };
      const services: Record<string, string> = {
        nginx: '● nginx.service - High Performance Web Server\n   Active: active (running) since Mon 08:00:00 UTC',
        postgresql: '● postgresql.service - PostgreSQL Database\n   Active: active (running) since Mon 08:00:02 UTC',
        redis: '● redis.service - Redis In-Memory Store\n   Active: inactive (dead)',
      };
      const cleanSvc = service.replace(/\.service$/, '');
      if (action === 'status') {
        if (!services[cleanSvc]) return { stdout: '', stderr: `Unit ${service}.service could not be found.` };
        return { stdout: services[cleanSvc] + '\n', stderr: '' };
      }
      return { stdout: `${action} ${cleanSvc}.service completed\n`, stderr: '' };
    }

    case 'ss': {
      return {
        stdout: [
          'Netid State  Local Address:Port   Process',
          'tcp   LISTEN 0.0.0.0:22           users:(("sshd",pid=412))',
          'tcp   LISTEN 0.0.0.0:80           users:(("nginx",pid=890))',
          'tcp   LISTEN 0.0.0.0:443          users:(("nginx",pid=890))',
          'tcp   LISTEN 127.0.0.1:5432       users:(("postgres",pid=1024))',
        ].join('\n') + '\n',
        stderr: '',
      };
    }

    case 'mkdir': {
      const paths = args.filter((a) => !a.startsWith('-'));
      if (paths.length === 0) return { stdout: '', stderr: 'mkdir: missing folder name' };
      for (const pArg of paths) {
        const full = resolvePath(state.cwd, pArg);
        if (fs[full]) {
          if (!args.includes('-p')) return { stdout: '', stderr: `mkdir: cannot create directory '${pArg}': File exists` };
          continue;
        }
        const par = parentDir(full);
        if (!fs[par]) {
          if (args.includes('-p')) {
            const segs = full.split('/').filter(Boolean);
            let cur = '';
            for (const s of segs) {
              cur += '/' + s;
              if (!fs[cur]) fs[cur] = { type: 'dir', mode: '755' };
            }
          } else {
            return { stdout: '', stderr: `mkdir: cannot create directory '${pArg}': No such parent directory` };
          }
        } else {
          fs[full] = { type: 'dir', mode: '755' };
        }
      }
      return { stdout: '', stderr: '' };
    }

    case 'touch': {
      const paths = args.filter((a) => !a.startsWith('-'));
      for (const pArg of paths) {
        const full = resolvePath(state.cwd, pArg);
        if (!fs[full]) {
          fs[full] = { type: 'file', mode: '644', content: '' };
        }
      }
      return { stdout: '', stderr: '' };
    }

    case 'mv':
    case 'cp': {
      const cleanArgs = args.filter((a) => !a.startsWith('-'));
      if (cleanArgs.length < 2) return { stdout: '', stderr: `${cmd}: missing destination` };
      const src = resolvePath(state.cwd, cleanArgs[0]);
      if (!fs[src]) return { stdout: '', stderr: `${cmd}: cannot stat '${cleanArgs[0]}': No such file or directory` };
      let dst = resolvePath(state.cwd, cleanArgs[1]);
      if (fs[dst] && fs[dst].type === 'dir') {
        dst = `${dst === '/' ? '' : dst}/${baseName(src)}`;
      }
      fs[dst] = { ...fs[src] };
      if (cmd === 'mv') delete fs[src];
      return { stdout: '', stderr: '' };
    }

    case 'rm': {
      const paths = args.filter((a) => !a.startsWith('-'));
      for (const pArg of paths) {
        const full = resolvePath(state.cwd, pArg);
        if (!fs[full]) return { stdout: '', stderr: `rm: cannot remove '${pArg}': No such file` };
        delete fs[full];
      }
      return { stdout: '', stderr: '' };
    }

    case 'chmod': {
      if (args.length < 2) return { stdout: '', stderr: 'chmod: usage chmod <mode> <file>' };
      const [modeSpec, fileArg] = args;
      const full = resolvePath(state.cwd, fileArg);
      const node = fs[full];
      if (!node) return { stdout: '', stderr: `chmod: cannot access '${fileArg}': No such file or directory` };

      if (/^[0-7]{3}$/.test(modeSpec)) {
        node.mode = modeSpec;
      } else if (modeSpec === '+x' || modeSpec === 'a+x') {
        const d = node.mode.padStart(3, '0').split('').map((n) => Number(n) | 1);
        node.mode = d.join('');
      } else if (modeSpec === 'u+x') {
        const d = node.mode.padStart(3, '0').split('').map(Number);
        d[0] = d[0] | 1;
        node.mode = d.join('');
      } else if (modeSpec === '-x') {
        const d = node.mode.padStart(3, '0').split('').map((n) => Number(n) & 6);
        node.mode = d.join('');
      } else {
        return { stdout: '', stderr: `chmod: unsupported mode '${modeSpec}'` };
      }
      return { stdout: '', stderr: '' };
    }

    case 'find': {
      const startArg = args[0] && !args[0].startsWith('-') ? args[0] : '.';
      const startPath = resolvePath(state.cwd, startArg);
      if (!fs[startPath]) return { stdout: '', stderr: `find: '${startArg}': No such file or directory` };

      let namePattern: RegExp | null = null;
      let typeFilter: 'file' | 'dir' | null = null;
      for (let i = 0; i < args.length; i++) {
        if ((args[i] === '-name' || args[i] === '-iname') && args[i + 1]) {
          namePattern = globToRegex(args[i + 1]);
          i++;
        } else if (args[i] === '-type' && args[i + 1]) {
          if (args[i + 1] === 'f') typeFilter = 'file';
          if (args[i + 1] === 'd') typeFilter = 'dir';
          i++;
        }
      }

      const prefix = startPath === '/' ? '/' : `${startPath}/`;
      const matches = Object.keys(fs)
        .filter((p) => p === startPath || p.startsWith(prefix))
        .filter((p) => !typeFilter || fs[p].type === typeFilter)
        .filter((p) => !namePattern || namePattern.test(baseName(p)))
        .sort()
        .map((p) => {
          if (startArg === '.' && p.startsWith(state.cwd + '/')) {
            return './' + p.slice(state.cwd.length + 1);
          }
          if (startArg === '.' && p === state.cwd) return '.';
          return p;
        });

      return { stdout: matches.length ? matches.join('\n') + '\n' : '', stderr: '', exitCode: 0 };
    }

    case 'set': {
      if (args.some((a) => a.startsWith('-') && a.includes('e'))) {
        state.strictExit = true;
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    case 'true':
      return { stdout: '', stderr: '', exitCode: 0 };

    case 'false':
      return { stdout: '', stderr: '', exitCode: 1 };

    case 'test':
    case '[': {
      const cleaned = cmd === '[' && args[args.length - 1] === ']' ? args.slice(0, -1) : args;
      const flag = cleaned[0];
      const target = cleaned[1];
      if (flag && target) {
        const p = resolvePath(state.cwd, target);
        const node = fs[p];
        if (flag === '-f') return { stdout: '', stderr: '', exitCode: node?.type === 'file' ? 0 : 1 };
        if (flag === '-d') return { stdout: '', stderr: '', exitCode: node?.type === 'dir' ? 0 : 1 };
        if (flag === '-e') return { stdout: '', stderr: '', exitCode: node ? 0 : 1 };
        if (flag === '-s') {
          return {
            stdout: '',
            stderr: '',
            exitCode: node?.type === 'file' && (node.content?.length ?? 0) > 0 ? 0 : 1,
          };
        }
      }
      return { stdout: '', stderr: '', exitCode: 1 };
    }

    default:
      return { stdout: '', stderr: `bash: ${cmd}: command not found`, exitCode: 127 };
  }
}

interface ShellChainItem {
  stmt: string;
  op: ';' | '&&' | '||' | null;
}

function splitShellChain(line: string): ShellChainItem[] {
  const items: ShellChainItem[] = [];
  let cur = '';
  let nextOp: ';' | '&&' | '||' | null = null;
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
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
    if (ch === '&' && line[i + 1] === '&') {
      if (cur.trim()) items.push({ stmt: cur.trim(), op: nextOp });
      cur = '';
      nextOp = '&&';
      i++;
      continue;
    }
    if (ch === '|' && line[i + 1] === '|') {
      if (cur.trim()) items.push({ stmt: cur.trim(), op: nextOp });
      cur = '';
      nextOp = '||';
      i++;
      continue;
    }
    if (ch === ';') {
      if (cur.trim()) items.push({ stmt: cur.trim(), op: nextOp });
      cur = '';
      nextOp = ';';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) items.push({ stmt: cur.trim(), op: nextOp });
  return items;
}

function splitPipes(pipelineStr: string): string[] {
  const stages: string[] = [];
  let cur = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < pipelineStr.length; i++) {
    const ch = pipelineStr[i];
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
    if (ch === '|') {
      if (cur.trim()) stages.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) stages.push(cur.trim());
  return stages;
}

function parseRedirections(stmt: string): {
  pipelineStr: string;
  stdoutTarget: { file: string; append: boolean } | null;
  stderrTarget: { file: string; append: boolean } | null;
  mergeStderr: boolean;
} {
  let working = stmt.trim();
  let mergeStderr = false;
  let stdoutTarget: { file: string; append: boolean } | null = null;
  let stderrTarget: { file: string; append: boolean } | null = null;

  // Handle `2>&1`
  if (/\s2>&1(?=\s|$)/.test(working)) {
    mergeStderr = true;
    working = working.replace(/\s2>&1(?=\s|$)/g, ' ').trim();
  }

  // Handle `2>> file` or `2> file` (with or without space after `2>`)
  const errMatch = working.match(/(?:^|\s)2(>>|>)\s*([^\s]+)/);
  if (errMatch) {
    stderrTarget = { file: errMatch[2], append: errMatch[1] === '>>' };
    working = working.replace(errMatch[0], ' ').trim();
  }

  // Handle `&>> file` or `&> file`
  const bothMatch = working.match(/(?:^|\s)&(>>|>)\s*([^\s]+)/);
  if (bothMatch) {
    const target = { file: bothMatch[2], append: bothMatch[1] === '>>' };
    stdoutTarget = target;
    stderrTarget = target;
    working = working.replace(bothMatch[0], ' ').trim();
  }

  // Handle `1>> file`, `1> file`, `>> file`, or `> file`
  const outMatch = working.match(/(?:^|\s)1?(>>|>)\s*([^\s]+)$/);
  if (outMatch) {
    stdoutTarget = { file: outMatch[2], append: outMatch[1] === '>>' };
    working = working.slice(0, working.length - outMatch[0].length).trim();
  }

  return { pipelineStr: working, stdoutTarget, stderrTarget, mergeStderr };
}

export async function runLinuxQuestion(
  code: string,
  question: Question
): Promise<RunResult> {
  const lines = code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  if (lines.length === 0) {
    return {
      passed: false,
      stdout: '',
      stderr: 'Type your Linux command(s) below the comments, then click Run.',
      checks: [{ label: 'Command entered', passed: false, detail: 'No command to run.' }],
      runtimeLabel: 'Virtual Bash Sandbox',
    };
  }

  const fs = createInitialFS();
  const state = {
    cwd: '/home/learner',
    env: {
      USER: 'learner',
      HOME: '/home/learner',
      PATH: '/usr/local/bin:/usr/bin:/bin',
    } as Record<string, string>,
    lastExitCode: 0,
    strictExit: false,
  };
  let totalStdout = '';
  let totalStderr = '';

  const chain: ShellChainItem[] = lines.flatMap((line) => splitShellChain(line));

  for (let ci = 0; ci < chain.length; ci++) {
    const { stmt, op } = chain[ci];
    if (op === '&&' && state.lastExitCode !== 0) continue;
    if (op === '||' && state.lastExitCode === 0) continue;

    const { pipelineStr, stdoutTarget, stderrTarget, mergeStderr } = parseRedirections(stmt);
    const stages = splitPipes(pipelineStr);
    let pipeData = '';
    let stageErr = '';
    let exitCode = 0;

    for (const stage of stages) {
      const res = executeSingle(stage, pipeData, fs, state);
      exitCode = res.exitCode ?? (res.stderr ? 1 : 0);
      if (res.stderr) {
        stageErr = res.stderr;
        break;
      }
      pipeData = res.stdout;
    }

    state.lastExitCode = exitCode;

    if (stageErr) {
      if (mergeStderr) {
        pipeData += stageErr + '\n';
        stageErr = '';
      } else if (stderrTarget) {
        if (stderrTarget.file !== '/dev/null') {
          const full = resolvePath(state.cwd, stderrTarget.file);
          const prev = stderrTarget.append ? fs[full]?.content ?? '' : '';
          fs[full] = { type: 'file', mode: '644', content: prev + stageErr + '\n' };
        }
        stageErr = '';
      } else {
        totalStderr += (totalStderr ? '\n' : '') + stageErr;
        const nextOp = chain[ci + 1]?.op;
        if (nextOp !== '||' && nextOp !== ';') break;
      }
    }

    if (stdoutTarget) {
      if (stdoutTarget.file !== '/dev/null') {
        const full = resolvePath(state.cwd, stdoutTarget.file);
        const prev = stdoutTarget.append ? fs[full]?.content ?? '' : '';
        fs[full] = { type: 'file', mode: '644', content: prev + pipeData };
      }
    } else if (pipeData) {
      totalStdout += pipeData;
    }

    if (state.strictExit && exitCode !== 0 && chain[ci + 1]?.op !== '||') {
      break;
    }
  }

  const checks: TestCheckResult[] = [];
  const fullCommandText = lines.join('\n');

  for (const check of question.validation.linuxChecks ?? []) {
    if (totalStderr) {
      checks.push({ label: check.label, passed: false, detail: 'Fix command error first' });
      continue;
    }
    switch (check.type) {
      case 'stdout_includes': {
        const ok = totalStdout.includes(check.target);
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected output to include "${check.target}"`,
        });
        break;
      }
      case 'stdout_exact': {
        const norm = (s: string) =>
          s
            .trim()
            .split('\n')
            .map((l) => l.trimEnd())
            .join('\n');
        const ok = norm(totalStdout) === norm(check.target);
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected "${check.target}", got "${totalStdout.trim() || '(empty)'}"`,
        });
        break;
      }
      case 'dir_exists': {
        const node = fs[check.target];
        const ok = Boolean(node && node.type === 'dir');
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Folder ${check.target} was not found`,
        });
        break;
      }
      case 'file_exists': {
        const node = fs[check.target];
        const ok = Boolean(node && node.type === 'file');
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `File ${check.target} was not found`,
        });
        break;
      }
      case 'file_missing': {
        const ok = !fs[check.target];
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected ${check.target} to be moved or removed`,
        });
        break;
      }
      case 'file_mode': {
        const node = fs[check.target];
        const mode = node?.mode ?? '';
        const ok = check.expected === 'executable'
          ? Boolean(node && (Number(mode[0]) & 1) === 1)
          : mode === check.expected;
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Current permissions on ${check.target}: ${node ? modeToRwx(node.type, mode) : 'missing'}`,
        });
        break;
      }
      case 'command_includes': {
        const lower = fullCommandText.toLowerCase();
        const t = check.target.toLowerCase();
        let ok = lower.includes(t);
        if (!ok && t === 'ln -s') {
          ok = /\bln\s+-[a-z]*s/.test(lower) || /\bln\s+--symbolic/.test(lower);
        }
        if (!ok && t === '|') {
          ok = /\bgrep\s+-[a-z]*c/.test(lower);
        }
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Try using ${check.target}`,
        });
        break;
      }
      case 'file_content_includes': {
        const node = fs[check.target];
        const ok = Boolean(node && node.type === 'file' && (node.content ?? '').includes(check.expected ?? ''));
        checks.push({
          label: check.label,
          passed: ok,
          detail: ok ? undefined : `Expected ${check.target} to contain "${check.expected}"`,
        });
        break;
      }
    }
  }

  const passed = !totalStderr && checks.length > 0 && checks.every((c) => c.passed);

  return {
    passed,
    stdout: totalStdout.trimEnd() || (passed ? '(Command completed with no errors)' : ''),
    stderr: totalStderr || undefined,
    checks,
    runtimeLabel: 'Virtual Bash Sandbox',
  };
}
