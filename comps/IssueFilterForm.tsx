'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { type IssueFilters, issuesUrl, noFilters } from '@/lib/issue-filters';

type Props = {
  filters: IssueFilters;
  languages: string[];
  organizations: { github: string; name: string }[];
};

/** Works as a plain GET form before JavaScript loads. */
export default function IssueFilterForm({ filters, languages, organizations }: Props) {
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

  return (
    <form
      role="search"
      action="/issues"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr] lg:items-end"
    >
      <div className="sm:col-span-2 lg:col-span-1">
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
            placeholder="Words in the issue, such as docs or tests"
            className="field min-w-0"
          />
          <Button type="submit" variant="outline">
            Search
          </Button>
        </div>
      </div>
      <label className="block text-sm font-medium">
        Language
        <select
          name="language"
          value={values.language}
          onChange={(e) => apply({ language: e.target.value })}
          className="field mt-1.5 font-normal"
        >
          <option value="">All languages</option>
          {languages.map((language) => (
            <option key={language}>{language}</option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-sm font-medium">
        Organization
        <select
          name="org"
          value={values.org}
          onChange={(e) => apply({ org: e.target.value })}
          className="field mt-1.5 font-normal"
        >
          <option value="">All organizations</option>
          {organizations.map((o) => (
            <option key={o.github} value={o.github}>
              {o.name}
            </option>
          ))}
        </select>
      </label>
      <div className="flex min-h-[2.75rem] flex-wrap items-center gap-x-6 sm:col-span-2 lg:col-span-3">
        <label className="flex h-11 cursor-pointer items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            name="unassigned"
            value="1"
            checked={values.unassigned}
            onChange={(e) => apply({ unassigned: e.target.checked })}
            className="h-4 w-4 accent-brand"
          />
          Hide issues someone is already working on
        </label>
        {current !== issuesUrl(noFilters) ? (
          <Link href={issuesUrl(noFilters)} scroll={false} className="inline-link text-sm">
            Clear filters
          </Link>
        ) : null}
      </div>
    </form>
  );
}
