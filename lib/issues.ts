import 'server-only';
import { unstable_cache } from 'next/cache';
import { orgs } from './organizations';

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

const PER_PAGE = 100;
// GitHub search never returns more than 1000 results.
const MAX_PAGES = 10;
const BEGINNER_LABELS = ['good first issue', 'good-first-issue'];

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

async function searchPage(page: number) {
  const query = [
    'is:open',
    'is:issue',
    `label:${BEGINNER_LABELS.map((l) => `"${l}"`).join(',')}`,
    ...orgs.map((o) => `org:${o.org}`),
  ].join(' ');
  const params = new URLSearchParams({
    q: query,
    sort: 'created',
    per_page: String(PER_PAGE),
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
  return (await res.json()) as { total_count: number; items: SearchItem[] };
}

const orgByLogin = new Map(
  orgs.map((o) => [o.org.toLowerCase(), o] as const)
);

function toIssue(item: SearchItem): Issue {
  const [owner, repo] = item.repository_url.split('/').slice(-2);
  const known = orgByLogin.get(owner.toLowerCase());
  return {
    id: item.id,
    title: item.title,
    url: item.html_url,
    org: known?.org ?? owner,
    repo,
    language: known?.language ?? '',
    labels: item.labels
      .map((l) => l.name)
      .filter((name) => !BEGINNER_LABELS.includes(name.toLowerCase())),
    comments: item.comments,
    assigned: item.assignees.length > 0,
    createdAt: item.created_at,
  };
}

/**
 * Every open beginner issue across the listed organizations, newest first.
 * One search covers all of them, and the result is shared by all visitors for
 * an hour. Failures throw, so they are never cached.
 */
const getIssues = unstable_cache(
  async (): Promise<Issue[]> => {
    const first = await searchPage(1);
    const pages = Math.min(Math.ceil(first.total_count / PER_PAGE), MAX_PAGES);
    const rest = await Promise.all(
      Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => searchPage(i + 2))
    );
    return [first, ...rest].flatMap((page) => page.items).map(toIssue);
  },
  ['beginner-issues'],
  { revalidate: 3600 }
);

/** The issues, or null when GitHub can't be reached. */
export async function loadIssues(): Promise<Issue[] | null> {
  try {
    return await getIssues();
  } catch (error) {
    console.error('Could not load issues:', error);
    return null;
  }
}
