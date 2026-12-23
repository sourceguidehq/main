import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  activityWindows,
  type IssueFilters,
  issuesUrl,
  noFilters,
  workTypes,
} from '@/lib/issue-filters';

type Props = {
  filters: IssueFilters;
  organizationName?: string;
  onNavigate: (url: string) => void;
};

/** One removable chip per filter in use. Sorting isn't a filter, so it stays. */
export default function ActiveFilters({ filters, organizationName, onNavigate }: Props) {
  const list = useRef<HTMLUListElement>(null);
  const removed = useRef<number | null>(null);

  // The link that was used is gone once the new results arrive. Move focus to
  // the link that took its place, or to the results when no filter is left.
  const current = issuesUrl(filters);
  useEffect(() => {
    if (removed.current === null) return;
    const left = Array.from(list.current?.querySelectorAll('a') ?? []);
    const target = left[Math.min(removed.current, left.length - 1)];
    (target ?? document.getElementById('results'))?.focus({ preventScroll: true });
    removed.current = null;
  }, [current]);

  const follow = (event: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    // Leave "open in a new tab" to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    removed.current = index;
    onNavigate(event.currentTarget.getAttribute('href') ?? '/issues');
  };

  const labelFor = (options: readonly { value: string; label: string }[], value: string) =>
    options.find((o) => o.value === value)?.label ?? '';

  const chips = (
    [
      ['q', filters.q.trim() && `“${filters.q.trim()}”`],
      ['language', filters.language],
      ['type', labelFor(workTypes, filters.type)],
      ['active', labelFor(activityWindows, filters.active)],
      ['category', filters.category],
      ['org', organizationName ?? filters.org],
      ['quiet', filters.quiet ? 'No comments yet' : ''],
      ['taken', filters.taken ? 'Including taken issues' : ''],
    ] satisfies [keyof IssueFilters, string][]
  ).filter(([, label]) => label);

  if (chips.length === 0) return null;

  // Every filtered address costs a rate-limited GitHub search, so no prefetching.
  return (
    <ul ref={list} aria-label="Active filters" className="flex min-w-0 max-w-full flex-wrap gap-x-2.5 gap-y-2">
      {chips.map(([key, label], index) => (
        <li key={key} className="min-w-0 max-w-full">
          <Link
            href={issuesUrl({ ...filters, [key]: noFilters[key] })}
            prefetch={false}
            onClick={(e) => follow(e, index)}
            aria-label={`Remove filter: ${label}`}
            className="flex h-11 items-center gap-2 rounded-md border bg-muted px-3 text-sm transition-colors hover:border-control"
          >
            <span className={key === 'q' ? 'max-w-[12rem] truncate' : 'truncate'}>{label}</span>
            <span aria-hidden="true" className="text-muted-foreground">
              ×
            </span>
          </Link>
        </li>
      ))}
      <li>
        <Link
          href={issuesUrl({ sort: filters.sort })}
          prefetch={false}
          onClick={(e) => follow(e, 0)}
          className="inline-link flex h-11 items-center text-sm"
        >
          Clear filters
        </Link>
      </li>
    </ul>
  );
}
