import type { TrackId, TrackInfo } from '../types';

export const TRACKS: TrackInfo[] = [
  {
    id: 'python',
    name: 'Python',
    shortTag: 'General Scripting',
    description: 'Write clean scripts for variables, loops, lists, dictionaries, and reusable functions.',
    colorVar: 'var(--track-python)',
    fileExt: '.py',
    promptSymbol: '>>>',
  },
  {
    id: 'linux',
    name: 'Linux',
    shortTag: 'Terminal & Shell',
    description: 'Move around folders, search logs, chain commands with pipes, and manage file permissions.',
    colorVar: 'var(--track-linux)',
    fileExt: '.sh',
    promptSymbol: '$',
  },
  {
    id: 'sql',
    name: 'SQL',
    shortTag: 'Database Queries',
    description: 'Filter tables, sort results, count groups, and join data across real SQLite tables.',
    colorVar: 'var(--track-sql)',
    fileExt: '.sql',
    promptSymbol: 'SQL>',
  },
  {
    id: 'powershell',
    name: 'PowerShell',
    shortTag: 'Windows & Automation',
    description: 'Filter live system objects, sort processes, inspect services, and build clean reports.',
    colorVar: 'var(--track-powershell)',
    fileExt: '.ps1',
    promptSymbol: 'PS>',
  },
];

export const TRACK_MAP: Record<TrackId, TrackInfo> = TRACKS.reduce(
  (acc, track) => {
    acc[track.id] = track;
    return acc;
  },
  {} as Record<TrackId, TrackInfo>
);
