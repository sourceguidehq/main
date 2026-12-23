export type IssueFilters = {
  q: string;
  language: string;
  org: string;
  unassigned: boolean;
};

export const noFilters: IssueFilters = { q: '', language: '', org: '', unassigned: false };

/** The /issues address for a set of filters, leaving out anything unset. */
export function issuesUrl(filters: Partial<IssueFilters>, page = 1) {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set('q', filters.q.trim());
  if (filters.language) params.set('language', filters.language);
  if (filters.org) params.set('org', filters.org);
  if (filters.unassigned) params.set('unassigned', '1');
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/issues?${query}` : '/issues';
}
