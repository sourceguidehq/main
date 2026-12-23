import Link from 'next/link';
import {
  activityWindows,
  type IssueFilters,
  issuesUrl,
  noFilters,
  workTypes,
} from '@/lib/issue-filters';

type Props = { filters: IssueFilters; organizationName?: string };

/** One removable chip per filter in use. Sorting isn't a filter, so it stays. */
export default function ActiveFilters({ filters, organizationName }: Props) {
  const labelFor = (options: readonly { value: string; label: string }[], value: string) =>
    options.find((o) => o.value === value)?.label ?? '';

  const chips = (
    [
      ['q', filters.q.trim() && `“${filters.q.trim()}”`],
      ['language', filters.language],
      ['type', labelFor(workTypes, filters.type)],
      ['category', filters.category],
      ['org', organizationName ?? filters.org],
      ['active', labelFor(activityWindows, filters.active)],
      ['quiet', filters.quiet ? 'No comments yet' : ''],
      ['taken', filters.taken ? 'Including taken issues' : ''],
    ] satisfies [keyof IssueFilters, string][]
  ).filter(([, label]) => label);

  if (chips.length === 0) return null;

  // Every filtered address costs a rate-limited GitHub search, so no prefetching.
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
      <ul aria-label="Active filters" className="flex min-w-0 max-w-full flex-wrap gap-2">
        {chips.map(([key, label]) => (
          <li key={key} className="min-w-0 max-w-full">
            <Link
              href={issuesUrl({ ...filters, [key]: noFilters[key] })}
              prefetch={false}
              scroll={false}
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
      </ul>
      <Link
        href={issuesUrl({ sort: filters.sort })}
        prefetch={false}
        scroll={false}
        className="inline-link flex h-11 items-center text-sm"
      >
        Clear filters
      </Link>
    </div>
  );
}
