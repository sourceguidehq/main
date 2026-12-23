import 'server-only';
import { unstable_cache } from 'next/cache';
import type { IssueFilters } from './issue-filters';
import { BEGINNER_LABELS, completedQuery, issueQuery } from './issue-query';
import { repoLanguage } from './languages';
import { githubOrganizations } from './organizations';
import { rankIssues } from './ranking';

export type Issue = {
  id: number;
  title: string;
  url: string;
  org: string;
  repo: string;
  language: string;
  labels: string[];
  comments: number;
  assigned: boolean;
  createdAt: string;
  updatedAt: string;
  /** Opened by someone who maintains the project. */
  byMaintainer: boolean;
  /**
   * Beginner issues this repository finished recently, counting only the 100
   * latest across all projects. So it can be too low, and 0 may mean unknown.
   */
  recentlyCompleted: number;
};

type SearchItem = {
  id: number;
  title: string;
  html_url: string;
  repository_url: string;
  labels: { name: string }[];
  comments: number;
  assignees: unknown[];
  created_at: string;
  updated_at: string;
  author_association: string;
  body: string | null;
};

export type IssuePage = { total: number; issues: Issue[] };

export const PER_PAGE = 25;
// GitHub search never returns more than its first 1000 results.
export const MAX_RESULTS = 1000;

// GitHub's largest page. One search then covers four of ours.
const BATCH_SIZE = 100;
const HOUR = 60 * 60;
const RETRY_COMPLETED_MS = 10 * 60 * 1000;
const MAINTAINERS = ['OWNER', 'MEMBER', 'COLLABORATOR'];

type FoundIssue = Omit<Issue, 'recentlyCompleted'> & { descriptionLength: number };
/** Dates don't survive the cache, so `fetchedAt` is a string. */
type Batch = { total: number; fetchedAt: string; issues: FoundIssue[] };

function request(url: string, token?: string) {
  return fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });
}

/** Throws when GitHub fails, so that a failure is never cached. */
async function searchGitHub(query: string, sort: 'created' | 'updated', batch = 1) {
  const params = new URLSearchParams({
    q: query,
    sort,
    per_page: String(BATCH_SIZE),
    page: String(batch),
  });
  const url = `https://api.github.com/search/issues?${params}`;

  // Server-only on purpose: a NEXT_PUBLIC_ variable would ship the token to
  // every visitor. It works without a token too, at a lower rate limit.
  const token = process.env.GITHUB_TOKEN;
  let res = await request(url, token);
  if (res.status === 401 && token) {
    console.warn('GITHUB_TOKEN was rejected; searching without it.');
    res = await request(url);
  }
  if (!res.ok) throw new Error(`GitHub search failed with ${res.status}`);
  return (await res.json()) as { total_count: number; items: SearchItem[] };
}

const repoName = (item: SearchItem) => item.repository_url.split('/').slice(-2).join('/');

function toIssue(item: SearchItem): FoundIssue {
  const [org, repo] = repoName(item).split('/');
  return {
    id: item.id,
    title: item.title,
    url: item.html_url,
    org,
    repo,
    language: repoLanguage(`${org}/${repo}`),
    labels: item.labels
      .map((l) => l.name)
      .filter((name) => !BEGINNER_LABELS.includes(name.toLowerCase())),
    comments: item.comments,
    assigned: item.assignees.length > 0,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
    byMaintainer: MAINTAINERS.includes(item.author_association),
    // Only the length, to keep the cache small. Issue templates leave long
    // hidden comments behind, which describe nothing.
    descriptionLength: (item.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim().length,
  };
}

/** Each distinct search is shared by all visitors for an hour. */
const loadBatch = unstable_cache(
  async (query: string, sort: 'created' | 'updated', batch: number): Promise<Batch> => {
    const { total_count, items } = await searchGitHub(query, sort, batch);
    return { total: total_count, fetchedAt: new Date().toISOString(), issues: items.map(toIssue) };
  },
  ['issue-batch'],
  { revalidate: HOUR }
);

/** Finished beginner issues per repository, from the 100 latest of them all. */
async function countCompleted() {
  const { items } = await searchGitHub(completedQuery(githubOrganizations, new Date()), 'updated');
  const counts: Record<string, number> = {};
  for (const repo of items.map(repoName)) counts[repo] = (counts[repo] ?? 0) + 1;
  return counts;
}

// Failures are not cached, so without this every visit during an outage would
// search again and use up the rate limit the issues themselves need. Visits
// within ten minutes share one attempt, whether it worked or not.
let attempt: { at: number; counts: Promise<Record<string, number>> } | undefined;

const loadCompleted = unstable_cache(
  () => {
    if (!attempt || Date.now() - attempt.at > RETRY_COMPLETED_MS) {
      attempt = { at: Date.now(), counts: countCompleted() };
      attempt.counts.catch((error) => console.error('Could not count finished issues:', error));
    }
    return attempt.counts;
  },
  ['completed-issues'],
  { revalidate: 24 * HOUR }
);

/** One page of matching issues, or null when GitHub can't be reached. */
export async function loadIssues(filters: IssueFilters, page = 1): Promise<IssuePage | null> {
  const query = issueQuery(filters, githubOrganizations, new Date());
  if (!query) return { total: 0, issues: [] };

  const start = (page - 1) * PER_PAGE;
  const sort = filters.sort === 'newest' ? 'created' : 'updated';
  try {
    const [batch, completed] = await Promise.all([
      loadBatch(query, sort, Math.floor(start / BATCH_SIZE) + 1),
      // Only an extra: the page works without it.
      loadCompleted().catch((): Record<string, number> => ({})),
    ]);
    const found = batch.issues.map((issue) => ({
      ...issue,
      recentlyCompleted: completed[`${issue.org}/${issue.repo}`] ?? 0,
    }));
    // Ranked as of the search, not of this visit, so that all pages cut from
    // one batch agree on the order.
    const ordered =
      filters.sort === 'recommended' ? rankIssues(found, new Date(batch.fetchedAt)) : found;
    const first = start % BATCH_SIZE;
    return {
      total: batch.total,
      issues: ordered
        .slice(first, first + PER_PAGE)
        .map(({ descriptionLength, ...issue }): Issue => issue),
    };
  } catch (error) {
    console.error('Could not load issues:', error);
    return null;
  }
}
