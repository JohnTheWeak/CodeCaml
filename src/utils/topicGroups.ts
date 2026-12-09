import type { Question, TrackId } from '../types';

export interface TopicGroupDef {
  id: string;
  label: string;
}

export const TRACK_TOPIC_GROUPS: Record<TrackId, TopicGroupDef[]> = {
  python: [
    { id: 'basics-strings', label: 'Basics & Strings' },
    { id: 'control-loops', label: 'Conditionals & Loops' },
    { id: 'data-structures', label: 'Lists, Tuples, Sets & Dicts' },
    { id: 'functions-errors', label: 'Functions & Error Handling' },
    { id: 'files-stdlib', label: 'Files & Standard Library' },
    { id: 'oop', label: 'OOP (Classes & Inheritance)' },
    { id: 'mini-tools', label: 'Mini-Tools (Everyday Projects)' },
  ],
  linux: [
    { id: 'text-processing', label: 'Text Processing' },
    { id: 'files-nav', label: 'Files & Navigation' },
    { id: 'pipes-redirect', label: 'Pipes & Redirection' },
    { id: 'perms-links', label: 'Permissions, Links & Archives' },
    { id: 'sysadmin', label: 'Processes, Env & Services' },
  ],
  sql: [
    { id: 'query-filter', label: 'Querying, Filtering & NULLs' },
    { id: 'sort-aggregate', label: 'Sorting, Grouping & HAVING' },
    { id: 'joins-unions', label: 'Joins & Set Operations' },
    { id: 'cte-window', label: 'Subqueries, CTEs & Windows' },
    { id: 'dml', label: 'Modifying Data (UPDATE)' },
  ],
  powershell: [
    { id: 'basics-discovery', label: 'Variables & Discovery' },
    { id: 'pipeline', label: 'Object Pipeline & Metrics' },
    { id: 'files-logs', label: 'Files & Log Search' },
    { id: 'control-loops', label: 'Control Flow & Loops' },
    { id: 'objects-json', label: 'Custom Objects & JSON' },
    { id: 'modules', label: 'Modules (Public & Private)' },
    { id: 'mini-tools', label: 'Mini-Tools (Everyday Projects)' },
  ],
};

/**
 * Maps each question cleanly to a learner-friendly topic group for dropdown filtering.
 */
export function getQuestionTopicGroup(q: Question): string {
  const t = q.topic.toLowerCase();

  if (q.track === 'python') {
    if (t.includes('mini-tool')) return 'mini-tools';
    if (t.startsWith('oop')) return 'oop';
    if (t.includes('file') || t.includes('standard library') || t.includes('json')) return 'files-stdlib';
    if (t.includes('function') || t.includes('error')) return 'functions-errors';
    if (
      t.includes('list') ||
      t.includes('dict') ||
      t.includes('set') ||
      t.includes('tuple') ||
      t.includes('built-in')
    ) {
      return 'data-structures';
    }
    if (t.includes('conditional') || t.includes('loop') || t.includes('enumerate') || t.includes('membership')) {
      return 'control-loops';
    }
    return 'basics-strings';
  }

  if (q.track === 'linux') {
    if (
      t.includes('text processing') ||
      t.includes('searching text') ||
      t.includes('viewing files') ||
      t.includes('sort & deduplicate') ||
      t.includes('extracting columns')
    ) {
      return 'text-processing';
    }
    if (t.includes('pipe') || t.includes('redirection') || t.includes('error')) return 'pipes-redirect';
    if (t.includes('permission') || t.includes('link') || t.includes('archiving')) return 'perms-links';
    if (t.includes('process') || t.includes('environment') || t.includes('service')) return 'sysadmin';
    return 'files-nav';
  }

  if (q.track === 'sql') {
    if (t.includes('modifying')) return 'dml';
    if (t.includes('subquer') || t.includes('cte') || t.includes('window')) return 'cte-window';
    if (t.includes('join') || t.includes('union') || t.includes('set operation')) return 'joins-unions';
    if (t.includes('group') || t.includes('having') || t.includes('aggregat') || t.includes('order by')) {
      return 'sort-aggregate';
    }
    return 'query-filter';
  }

  // powershell
  if (t.includes('mini-tool')) return 'mini-tools';
  if (t.includes('module')) return 'modules';
  if (t.includes('custom object') || t.includes('json')) return 'objects-json';
  if (t.includes('control flow') || t.includes('loop') || t.includes('error')) return 'control-loops';
  if (t.includes('file') || t.includes('log') || t.includes('select-string') || t.includes('test-path')) {
    return 'files-logs';
  }
  if (t.includes('variable') || t.includes('discovery')) return 'basics-discovery';
  return 'pipeline';
}

export function getTopicGroupLabel(track: TrackId, groupId: string): string {
  if (groupId === 'all') return 'All Topics';
  return TRACK_TOPIC_GROUPS[track].find((g) => g.id === groupId)?.label ?? groupId;
}
