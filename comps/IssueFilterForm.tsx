'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ActiveFilters from '@/comps/ActiveFilters';
import LoadingBar from '@/comps/LoadingBar';
import SearchPart from '@/comps/SearchPart';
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
  name: 'language' | 'type' | 'category' | 'org' | 'active';
  /** What the filter shows while it isn't used. */
  any: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
};

function Select({ name, any, value, options, onChange, ...props }: SelectProps & { className: string; 'aria-label'?: string }) {
  return (
    <select name={name} value={value} onChange={(e) => onChange(e.target.value)} {...props}>
      <option value="">{any}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

const asOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

// On phones these stay behind the Filters button, as they would push every
// issue off the screen.
const folded = 'folded max-sm:hidden max-sm:group-data-[open]:block';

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
  // Only matters on phones.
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
      {/* Without JavaScript the button below can't open the filters. */}
      <noscript>
        <style>{'form .folded{display:block!important}form [aria-expanded]{display:none!important}'}</style>
      </noscript>

      <div data-open={open || undefined} className="group">
        <div className="search-bar flex flex-wrap items-center sm:flex-nowrap sm:rounded-full">
          {/* No built-in clear button: it would empty the text but keep the results.
              The × on the search's chip below clears both. */}
          <SearchPart label="Search" className="flex-1 sm:flex-[1.6]">
            <input
              id="q"
              name="q"
              type="search"
              value={values.q}
              maxLength={100}
              onChange={(e) => setValues({ ...values, q: e.target.value })}
              placeholder="Try parser or login"
              className="search-part [&::-webkit-search-cancel-button]:hidden"
            />
          </SearchPart>
          <SearchPart label="Language" className={cn(folded, 'max-sm:order-1 max-sm:w-full sm:flex-1')}>
            <Select
              name="language"
              any="Any language"
              value={values.language}
              options={asOptions(languages)}
              onChange={(language) => apply({ language })}
              className="search-part"
            />
          </SearchPart>
          <SearchPart label="Type of work" className={cn(folded, 'max-sm:order-1 max-sm:w-full sm:flex-1')}>
            <Select
              name="type"
              any="Anything"
              value={values.type}
              options={workTypes}
              onChange={(type) => apply({ type: type as IssueFilters['type'] })}
              className="search-part"
            />
          </SearchPart>
          <Button type="submit" className="ml-1.5 h-[3.75rem] max-sm:w-[3.75rem] max-sm:px-0 sm:px-7">
            <Search aria-hidden className="max-sm:!h-5 max-sm:!w-5" />
            <span className="max-sm:sr-only">Search</span>
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={cn('pill sm:hidden', open && 'pill-on')}
          >
            <SlidersHorizontal aria-hidden className="h-4 w-4" />
            Filters
          </button>
          <Select
            name="active"
            any="Active any time"
            aria-label="Last activity"
            value={values.active}
            options={activityWindows}
            onChange={(active) => apply({ active: active as IssueFilters['active'] })}
            className={cn('pill', folded, values.active && 'pill-on')}
          />
          <Select
            name="category"
            any="Any category"
            aria-label="Category"
            value={values.category}
            options={asOptions(categories)}
            onChange={chooseCategory}
            className={cn('pill', folded, values.category && 'pill-on')}
          />
          <Select
            name="org"
            any="Any organization"
            aria-label="Organization"
            value={values.org}
            options={inCategory(values.category).map((o) => ({ value: o.github, label: o.name }))}
            onChange={(org) => apply({ org })}
            className={cn('pill sm:max-w-[14rem]', folded, values.org && 'pill-on')}
          />
          {(
            [
              ['quiet', 'No comments yet'],
              ['taken', 'Include taken issues'],
            ] as const
          ).map(([name, label]) => (
            <div key={name} className={folded}>
              <label className={cn('pill cursor-pointer', values[name] && 'pill-on')}>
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
            </div>
          ))}
          <label className="flex min-w-0 items-center gap-3 text-sm text-muted-foreground sm:ml-auto">
            <span className="shrink-0 max-sm:sr-only">Sort by</span>
            <select
              name="sort"
              value={values.sort}
              onChange={(e) => apply({ sort: e.target.value as IssueFilters['sort'] })}
              className="pill min-w-0 text-foreground"
            >
              {sorts.map((sort) => (
                <option key={sort.value} value={sort.value}>
                  {sort.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <ActiveFilters
        filters={filters}
        organizationName={organizations.find((o) => o.github === filters.org)?.name}
        onNavigate={navigate}
      />
    </form>
  );
}
