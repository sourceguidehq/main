'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ActiveFilters from '@/comps/ActiveFilters';
import LoadingBar from '@/comps/LoadingBar';
import {
  activityWindows,
  type IssueFilters,
  issuesUrl,
  sorts,
  workTypes,
} from '@/lib/issue-filters';
import { cn } from '@/lib/utils';

type Props = {
  filters: IssueFilters;
  languages: string[];
  categories: string[];
  organizations: { github: string; name: string; categories: string[] }[];
};

type SelectProps = {
  label: string;
  name: 'language' | 'type' | 'category' | 'org' | 'active';
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  className?: string;
};

function FilterSelect({ label, name, value, options, onChange, className }: SelectProps) {
  return (
    <label className={cn('block min-w-0 text-sm font-medium', className)}>
      {label}
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field mt-1.5 min-w-0 font-normal"
      >
        <option value="">Any</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const asOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

/**
 * Search works as a plain GET form before JavaScript loads. The results on the
 * page dim while `data-pending` is set.
 */
export default function IssueFilterForm({
  filters,
  languages,
  categories,
  organizations,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [values, setValues] = useState(filters);
  // Only matters on phones, where the filters would push every issue off screen.
  const [open, setOpen] = useState(false);

  // Follow the URL when it changes elsewhere: back button, nav or org links.
  const current = issuesUrl(filters);
  useEffect(() => {
    setValues(filters);
    // `filters` is a new object on every render; `current` says if it changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const navigate = (url: string) =>
    startTransition(() => router.push(url, { scroll: false }));

  const apply = (change: Partial<IssueFilters> = {}) => {
    const next = { ...values, ...change };
    setValues(next);
    navigate(issuesUrl(next));
  };

  const inCategory = (category: string) =>
    organizations.filter((o) => !category || o.categories.includes(category));

  const chooseCategory = (category: string) => {
    const keep = inCategory(category).some((o) => o.github === values.org);
    apply({ category, org: keep ? values.org : '' });
  };

  return (
    <form
      role="search"
      action="/issues"
      data-pending={pending || undefined}
      className="peer"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      {pending ? <LoadingBar /> : null}
      <label htmlFor="q" className="block text-sm font-medium">
        Search
      </label>
      <div className="mt-1.5 flex gap-2">
        {/* No built-in clear button: it would empty the text but keep the results.
            The × on the search's chip below clears both. */}
        <input
          id="q"
          name="q"
          type="search"
          value={values.q}
          maxLength={100}
          onChange={(e) => setValues({ ...values, q: e.target.value })}
          placeholder="Try parser or login"
          className="field min-w-0 [&::-webkit-search-cancel-button]:hidden"
        />
        <Button type="submit" variant="outline">
          Search
        </Button>
      </div>

      <Button
        variant="outline"
        aria-expanded={open}
        aria-controls="filters"
        onClick={() => setOpen(!open)}
        type="button"
        className="mt-3 w-full justify-between px-3 sm:hidden"
      >
        Filters
        <ChevronDown aria-hidden className={cn('transition-transform', open && 'rotate-180')} />
      </Button>

      {/* Without JavaScript the button above can't open the filters. */}
      <noscript>
        <style>{'#filters{display:block}[aria-controls=filters]{display:none}'}</style>
      </noscript>
      <div id="filters" className={cn('sm:block', !open && 'hidden')}>
        <div className="mt-4 grid grid-cols-2 items-end gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          <FilterSelect
            label="Language"
            name="language"
            value={values.language}
            options={asOptions(languages)}
            onChange={(language) => apply({ language })}
          />
          <FilterSelect
            label="Type of work"
            name="type"
            value={values.type}
            options={workTypes}
            onChange={(type) => apply({ type: type as IssueFilters['type'] })}
          />
          <FilterSelect
            label="Last activity"
            name="active"
            value={values.active}
            options={activityWindows}
            onChange={(active) => apply({ active: active as IssueFilters['active'] })}
          />
          <FilterSelect
            label="Category"
            name="category"
            value={values.category}
            options={asOptions(categories)}
            onChange={chooseCategory}
          />
          <FilterSelect
            label="Organization"
            name="org"
            value={values.org}
            options={inCategory(values.category).map((o) => ({ value: o.github, label: o.name }))}
            onChange={(org) => apply({ org })}
            className="col-span-2 lg:col-span-1"
          />
        </div>

        <div className="mt-2 flex flex-wrap gap-x-6">
          {(
            [
              ['quiet', 'No comments yet'],
              ['taken', 'Include issues someone is already working on'],
            ] as const
          ).map(([name, label]) => (
            <label
              key={name}
              className="flex min-h-[2.75rem] cursor-pointer items-center gap-2.5 py-2 text-sm"
            >
              <input
                type="checkbox"
                name={name}
                value="1"
                checked={values[name]}
                onChange={(e) => apply({ [name]: e.target.checked })}
                className="h-4 w-4 shrink-0 accent-brand"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <ActiveFilters
          filters={filters}
          organizationName={organizations.find((o) => o.github === filters.org)?.name}
          onNavigate={navigate}
        />
        <label className="flex min-w-0 shrink-0 items-center gap-3 text-sm font-medium sm:ml-auto">
          <span className="shrink-0">Sort by</span>
          <select
            name="sort"
            value={values.sort}
            onChange={(e) => apply({ sort: e.target.value as IssueFilters['sort'] })}
            className="field w-auto min-w-0 font-normal"
          >
            {sorts.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </form>
  );
}
