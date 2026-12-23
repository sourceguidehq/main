'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import IssueRow from '@/comps/IssueRow';
import type { Issue } from '@/lib/issues';
import { languages, orgs } from '@/lib/organizations';

type Filters = { q: string; language: string; org: string; unassigned: boolean };

const PAGE_SIZE = 25;
const noFilters: Filters = { q: '', language: '', org: '', unassigned: false };

function parseFilters(params: { get(key: string): string | null }): Filters {
  const pick = (options: string[], key: string) =>
    options.find((o) => o.toLowerCase() === params.get(key)?.toLowerCase()) ?? '';
  return {
    q: params.get('q') ?? '',
    language: pick(languages, 'language'),
    org: pick(orgs.map((o) => o.org), 'org'),
    unassigned: params.get('unassigned') === '1',
  };
}

function toQuery(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set('q', filters.q.trim());
  if (filters.language) params.set('language', filters.language);
  if (filters.org) params.set('org', filters.org);
  if (filters.unassigned) params.set('unassigned', '1');
  return params.toString();
}

export default function IssueBrowser({ issues }: { issues: Issue[] }) {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(() => parseFilters(searchParams));
  const [visible, setVisible] = useState(PAGE_SIZE);
  const syncedQuery = useRef(toQuery(filters));

  // Filters -> URL, so a filtered list can be shared. Debounced because
  // browsers throttle history updates while someone is typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      const query = toQuery(filters);
      if (query === syncedQuery.current) return;
      syncedQuery.current = query;
      window.history.replaceState(null, '', query ? `/issues?${query}` : '/issues');
    }, 250);
    return () => clearTimeout(timer);
  }, [filters]);

  // URL -> filters, for links that land here while the list is already open.
  useEffect(() => {
    const next = parseFilters(searchParams);
    const query = toQuery(next);
    if (query === syncedQuery.current) return;
    syncedQuery.current = query;
    setFilters(next);
    setVisible(PAGE_SIZE);
  }, [searchParams]);

  const update = (change: Partial<Filters>) => {
    setFilters({ ...filters, ...change });
    setVisible(PAGE_SIZE);
  };

  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = issues.filter((issue) => {
    if (filters.language && issue.language !== filters.language) return false;
    if (filters.org && issue.org !== filters.org) return false;
    if (filters.unassigned && issue.assigned) return false;
    const text = `${issue.title} ${issue.org}/${issue.repo} ${issue.labels.join(' ')}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const filtered = Boolean(filters.q || filters.language || filters.org || filters.unassigned);

  // Only offer organizations that fit the chosen language.
  const orgOptions = orgs.filter((o) => !filters.language || o.language === filters.language);

  return (
    <>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end"
      >
        <label className="block text-sm font-medium sm:col-span-2 lg:col-span-1">
          Search
          <input
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Title, repository or label"
            className="field mt-1.5 font-normal"
          />
        </label>
        <label className="block text-sm font-medium">
          Main language
          <select
            value={filters.language}
            onChange={(e) => {
              const language = e.target.value;
              const org = orgs.find((o) => o.org === filters.org);
              update({ language, org: language && org?.language !== language ? '' : filters.org });
            }}
            className="field mt-1.5 font-normal"
          >
            <option value="">All languages</option>
            {languages.map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Organization
          <select
            value={filters.org}
            onChange={(e) => update({ org: e.target.value })}
            className="field mt-1.5 font-normal"
          >
            <option value="">All organizations</option>
            {orgOptions.map((o) => (
              <option key={o.org}>{o.org}</option>
            ))}
          </select>
        </label>
        <label className="flex h-11 cursor-pointer items-center gap-2.5 whitespace-nowrap text-sm">
          <input
            type="checkbox"
            checked={filters.unassigned}
            onChange={(e) => update({ unassigned: e.target.checked })}
            className="h-4 w-4 accent-brand"
          />
          Hide assigned
        </label>
      </form>

      <div className="mt-8 flex min-h-[2.75rem] items-center justify-between gap-4 border-b">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {filtered ? `${matches.length} of ${issues.length} issues` : `${issues.length} open issues`}
        </p>
        {filtered ? (
          <Button variant="ghost" size="sm" className="-mr-3" onClick={() => update(noFilters)}>
            Clear filters
          </Button>
        ) : null}
      </div>

      {matches.length > 0 ? (
        <ul className="divide-y">
          {matches.slice(0, visible).map((issue) => (
            <li key={issue.id}>
              <IssueRow issue={issue} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <p className="text-lg font-medium">No open issues match these filters</p>
          <p className="mt-1 text-muted-foreground">
            Some organizations have no beginner issues open right now. Try another one, or clear the
            filters.
          </p>
        </div>
      )}

      {matches.length > visible ? (
        <Button variant="outline" className="mt-6" onClick={() => setVisible(visible + PAGE_SIZE)}>
          Show more issues
        </Button>
      ) : null}
    </>
  );
}
