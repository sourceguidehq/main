'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  activityWindows,
  type IssueFilters,
  issuesUrl,
  sorts,
  workTypes,
} from '@/lib/issue-filters';

type Props = {
  filters: IssueFilters;
  languages: string[];
  categories: string[];
  organizations: { github: string; name: string; categories: string[] }[];
  /** Shown beside the sort control. */
  children?: React.ReactNode;
};

type SelectProps = {
  label: string;
  name: 'language' | 'type' | 'category' | 'org' | 'active';
  value: string;
  any: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
};

function FilterSelect({ label, name, value, any, options, onChange }: SelectProps) {
  return (
    <label className="block min-w-0 text-sm font-medium">
      {label}
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field mt-1.5 min-w-0 px-2 font-normal sm:px-3"
      >
        <option value="">{any}</option>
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

/** Works as a plain GET form before JavaScript loads. */
export default function IssueFilterForm({
  filters,
  languages,
  categories,
  organizations,
  children,
}: Props) {
  const router = useRouter();
  const [values, setValues] = useState(filters);

  // Follow the URL when it changes elsewhere: back button, nav or org links.
  const current = issuesUrl(filters);
  useEffect(() => {
    setValues(filters);
    // `filters` is a new object on every render; `current` says if it changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const apply = (change: Partial<IssueFilters> = {}) => {
    const next = { ...values, ...change };
    setValues(next);
    router.push(issuesUrl(next), { scroll: false });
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
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      <label htmlFor="q" className="block text-sm font-medium">
        Search
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="q"
          name="q"
          type="search"
          value={values.q}
          maxLength={100}
          onChange={(e) => setValues({ ...values, q: e.target.value })}
          placeholder="Words in the issue, such as parser or login"
          className="field min-w-0"
        />
        <Button type="submit" variant="outline">
          Search
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-2 items-end gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        <FilterSelect
          label="Language"
          name="language"
          value={values.language}
          any="All languages"
          options={asOptions(languages)}
          onChange={(language) => apply({ language })}
        />
        <FilterSelect
          label="Type of work"
          name="type"
          value={values.type}
          any="Any type"
          options={workTypes}
          onChange={(type) => apply({ type: type as IssueFilters['type'] })}
        />
        <FilterSelect
          label="Category"
          name="category"
          value={values.category}
          any="All categories"
          options={asOptions(categories)}
          onChange={chooseCategory}
        />
        <FilterSelect
          label="Organization"
          name="org"
          value={values.org}
          any="All organizations"
          options={inCategory(values.category).map((o) => ({ value: o.github, label: o.name }))}
          onChange={(org) => apply({ org })}
        />
        <FilterSelect
          label="Last activity"
          name="active"
          value={values.active}
          any="Any time"
          options={activityWindows}
          onChange={(active) => apply({ active: active as IssueFilters['active'] })}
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

      <div className="mt-3 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        {children}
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
