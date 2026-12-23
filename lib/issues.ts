import 'server-only';
import { unstable_cache } from 'next/cache';
import type { IssueFilters } from './issue-filters';
import { repoLanguage } from './languages';
import { githubOrganizations } from './organizations';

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
};

export type IssuePage = { total: number; issues: Issue[] };

export const PER_PAGE = 30;
// GitHub search never returns more than its first 1000 results.
export const MAX_RESULTS = 1000;

const BEGINNER_LABELS = ['good first issue', 'good-first-issue'];

type GitHubOrganization = (typeof githubOrganizations)[number];

/** Keep in step with scripts/update-gsoc-data.mjs. */
const searchScope = (o: GitHubOrganization) =>
  o.repo ? `repo:${o.github}/${o.repo}` : `org:${o.github}`;

/** Drops search operators, so typed text can only ever narrow the results. */
function plainText(text: string) {
  return text
    .replace(/[^\p{L}\p{N}\s.+#_-]/gu, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^-+/, ''))
    .filter((word) => word && !['AND', 'OR', 'NOT'].includes(word))
    .join(' ')
    .slice(0, 100);
}

function buildQuery({ q, language, org, unassigned }: IssueFilters) {
  const scope = org ? githubOrganizations.filter((o) => o.github === org) : githubOrganizations;
  return [
    plainText(q),
    'is:open',
    'is:issue',
    'archived:false',
    `label:${BEGINNER_LABELS.map((label) => `"${label}"`).join(',')}`,
    language ? `language:"${language}"` : '',
    unassigned ? 'no:assignee' : '',
    ...scope.map(searchScope),
  ]
    .filter(Boolean)
    .join(' ');
}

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

function toIssue(item: SearchItem): Issue {
  const [org, repo] = item.repository_url.split('/').slice(-2);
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
  };
}

/**
 * One search covers every organization, newest issue first. Each distinct
 * search is shared by all visitors for an hour. Failures throw, so they are
 * never cached.
 */
const search = unstable_cache(
  async (query: string, page: number, perPage: number): Promise<IssuePage> => {
    const params = new URLSearchParams({
      q: query,
      sort: 'created',
      per_page: String(perPage),
      page: String(page),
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

    const body = (await res.json()) as { total_count: number; items: SearchItem[] };
    return { total: body.total_count, issues: body.items.map(toIssue) };
  },
  ['issue-search'],
  { revalidate: 3600 }
);

/** One page of matching issues, or null when GitHub can't be reached. */
export async function loadIssues(
  filters: IssueFilters,
  page = 1,
  perPage = PER_PAGE
): Promise<IssuePage | null> {
  try {
    return await search(buildQuery(filters), page, perPage);
  } catch (error) {
    console.error('Could not load issues:', error);
    return null;
  }
}
