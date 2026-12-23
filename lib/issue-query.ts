import { activityWindows, type IssueFilters, type WorkType } from './issue-filters.ts';

// Nothing here needs the server or the network, so `npm test` can cover it.

type Scope = { github: string; repo?: string; categories: string[] };

const DAY = 24 * 60 * 60 * 1000;
const COMPLETED_DAYS = 30;

export const BEGINNER_LABELS = ['good first issue', 'good-first-issue'];

// GitHub only matches whole labels, so these are the spellings GSoC projects
// use most. Every one makes the address longer, so rare ones are left out.
const TYPE_LABELS: Record<WorkType, string[]> = {
  bug: ['bug', 'type: bug', 'type:bug', 'kind/bug', 'kind:bug', 'c-bug'],
  feature: [
    'enhancement',
    'type: enhancement',
    'type:enhancement',
    'type/enhancement',
    'kind/enhancement',
    'c-enhancement',
    'feature',
    'type: feature',
    'kind/feature',
    'kind:feature',
    'new feature',
    'feature request',
    'improvement',
    'rfe',
  ],
  docs: [
    'documentation',
    'docs',
    'doc',
    'area/docs',
    'kind/docs',
    'family:docs',
    'kind/documentation',
    'kind:documentation',
    'component: documentation',
    'c: doc',
  ],
  tests: [
    'tests',
    'test',
    'testing',
    'test-required',
    'need-regression-test',
    'component=test',
    'component/testing',
    'category: testing',
  ],
  design: [
    'ui',
    'ux',
    'ui/ux',
    'css',
    'design',
    'frontend',
    'accessibility',
    'area:ui',
    'component:ui',
    'topic: user interface',
    'type/visual-design',
    '🎨 new design',
  ],
};

/** Commas mean "any of these"; separate label: qualifiers must all match. */
const anyLabel = (labels: string[]) => `label:${labels.map((label) => `"${label}"`).join(',')}`;

/** Keep in step with scripts/update-gsoc-data.mjs. */
const searchScope = (o: Scope) => (o.repo ? `repo:${o.github}/${o.repo}` : `org:${o.github}`);

/** A date without a time, so the query (and its cache entry) lasts all day. */
const daysBefore = (now: Date, days: number) =>
  new Date(now.getTime() - days * DAY).toISOString().slice(0, 10);

/** Drops search operators, so typed text can only ever narrow the results. */
function plainText(text: string) {
  return text
    .slice(0, 100) // First, or cutting "NOTES" short could leave a NOT behind.
    .replace(/[^\p{L}\p{N}\s.+#_-]/gu, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^-+/, ''))
    .filter((word) => word && !['AND', 'OR', 'NOT'].includes(word))
    .join(' ');
}

/**
 * The GitHub search for these filters, or null when they leave no organization
 * to look in: without one, GitHub would search every project it hosts.
 */
export function issueQuery(filters: IssueFilters, organizations: Scope[], now: Date) {
  const { q, language, category, org, type, active, quiet, taken } = filters;
  const scope = organizations.filter(
    (o) => (!org || o.github === org) && (!category || o.categories.includes(category))
  );
  if (scope.length === 0) return null;

  const days = activityWindows.find((w) => w.value === active)?.days;
  return [
    plainText(q),
    'is:open',
    'is:issue',
    'archived:false',
    anyLabel(BEGINNER_LABELS),
    type ? anyLabel(TYPE_LABELS[type]) : '',
    language ? `language:"${language}"` : '',
    days ? `updated:>=${daysBefore(now, days)}` : '',
    quiet ? 'comments:0' : '',
    taken ? '' : 'no:assignee -linked:pr',
    ...scope.map(searchScope),
  ]
    .filter(Boolean)
    .join(' ');
}

/** Beginner issues that any of these organizations finished recently. */
export function completedQuery(organizations: Scope[], now: Date) {
  return [
    'is:issue',
    'is:closed',
    'reason:completed',
    `closed:>=${daysBefore(now, COMPLETED_DAYS)}`,
    anyLabel(BEGINNER_LABELS),
    ...organizations.map(searchScope),
  ].join(' ');
}
