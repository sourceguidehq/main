type Option = { value: string; label: string };

/** The first one is the default, so it never appears in the address. */
export const sorts = [
  { value: 'recommended', label: 'Best to start with' },
  { value: 'newest', label: 'Newest' },
  { value: 'active', label: 'Recently active' },
] as const satisfies readonly Option[];

export const workTypes = [
  { value: 'bug', label: 'Bug fixes' },
  { value: 'feature', label: 'New features' },
  { value: 'docs', label: 'Documentation' },
  { value: 'tests', label: 'Tests' },
  { value: 'design', label: 'Design and UI' },
] as const satisfies readonly Option[];

export const activityWindows = [
  { value: 'week', label: 'Last 7 days', days: 7 },
  { value: 'month', label: 'Last 30 days', days: 30 },
  { value: 'quarter', label: 'Last 90 days', days: 90 },
] as const satisfies readonly (Option & { days: number })[];

export type Sort = (typeof sorts)[number]['value'];
export type WorkType = (typeof workTypes)[number]['value'];
export type ActivityWindow = (typeof activityWindows)[number]['value'];

export type IssueFilters = {
  q: string;
  language: string;
  /** A GSoC category, such as "Security". */
  category: string;
  /** GitHub login. */
  org: string;
  type: WorkType | '';
  active: ActivityWindow | '';
  /** Only issues nobody has commented on. */
  quiet: boolean;
  /** Also show issues that are assigned or already have a pull request. */
  taken: boolean;
  sort: Sort;
};

export const noFilters: IssueFilters = {
  q: '',
  language: '',
  category: '',
  org: '',
  type: '',
  active: '',
  quiet: false,
  taken: false,
  sort: 'recommended',
};

/** The /issues address for a set of filters, leaving out anything unset. */
export function issuesUrl(filters: Partial<IssueFilters>, page = 1) {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set('q', filters.q.trim());
  for (const key of ['language', 'category', 'org', 'type', 'active'] as const) {
    const value = filters[key];
    if (value) params.set(key, value);
  }
  if (filters.quiet) params.set('quiet', '1');
  if (filters.taken) params.set('taken', '1');
  if (filters.sort && filters.sort !== noFilters.sort) params.set('sort', filters.sort);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/issues?${query}` : '/issues';
}
