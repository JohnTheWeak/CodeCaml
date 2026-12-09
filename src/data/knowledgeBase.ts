import type { TrackId, VisualSpec } from '../types';
import { LINUX_ARTICLES } from './kb/linux';
import { POWERSHELL_ARTICLES } from './kb/powershell';
import { PYTHON_ARTICLES } from './kb/python';
import { SQL_ARTICLES } from './kb/sql';

export interface ArticleSection {
  heading: string;
  /** Plain-English explanation. Supports `inline code` and **bold**. */
  body: string;
  code?: string;
  note?: string;
}

export interface CleanCodeGuide {
  title: string;
  messyCode: string;
  cleanCode: string;
  whyBetter: string;
  rules: string[];
}

export interface Gotcha {
  /** What the learner typically writes / does wrong. */
  mistake: string;
  /** Why it breaks, in one or two plain sentences. */
  why: string;
  /** The correct way (may include `inline code`). */
  fix: string;
}

export interface KnowledgeArticle {
  id: string;
  track: TrackId;
  /** Must match a group id in src/utils/topicGroups.ts for this track. */
  topicGroupId: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  /** Plain-English analogy / mental model. */
  mentalModel: string;
  sections: ArticleSection[];
  visual: VisualSpec;
  gotchas: Gotcha[];
  interviewTips: string[];
  styleGuide: CleanCodeGuide;
  /** Question ids (e.g. 'py-7') from src/data/questions that practise this concept. */
  practiceQuestionIds: string[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  ...PYTHON_ARTICLES,
  ...LINUX_ARTICLES,
  ...SQL_ARTICLES,
  ...POWERSHELL_ARTICLES,
];
