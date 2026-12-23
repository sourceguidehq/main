import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ActiveFilters from '@/comps/ActiveFilters';
import IssueFilterForm from '@/comps/IssueFilterForm';
import IssueRow from '@/comps/IssueRow';
import IssueSkeleton from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import PageHeader from '@/comps/PageHeader';
import {
  activityWindows,
  type IssueFilters,
  issuesUrl,
  noFilters,
  type Sort,
  sorts,
  workTypes,
} from '@/lib/issue-filters';
import { loadIssues, MAX_RESULTS, PER_PAGE } from '@/lib/issues';
import { languages } from '@/lib/languages';
import { githubOrganizations, gsocYear, issueCategories } from '@/lib/organizations';

export const metadata: Metadata = {
  title: 'Beginner-friendly GSoC issues',
  description:
    'Open "good first issue" tickets from Google Summer of Code organizations. Filter by language, type of work, organization or keyword.',
};

type SearchParams = Record<string, string | string[] | undefined>;

const LAST_PAGE = Math.ceil(MAX_RESULTS / PER_PAGE);
const formatCount = (n: number) => n.toLocaleString('en-US');

const ORDER: Record<Sort, string> = {
  recommended:
    'Recently active ones come first, favouring those opened by maintainers in projects that recently finished beginner issues. Projects are mixed.',
  newest: 'Newest first.',
  active: 'Recently active first.',
};

function parse(params: SearchParams): { filters: IssueFilters; page: number } {
  const read = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? '';
  };
  // Only known values pass, because these end up in the GitHub query.
  const pick = <T extends string>(options: readonly T[], key: string): T | '' =>
    options.find((o) => o.toLowerCase() === read(key).toLowerCase()) ?? '';
  const values = (options: readonly { value: string }[]) => options.map((o) => o.value);
  const category = pick(issueCategories, 'category');
  const org = pick(githubOrganizations.map((o) => o.github), 'org');
  // A category that leaves out the chosen organization would match nothing.
  const outside =
    org && !githubOrganizations.find((o) => o.github === org)?.categories.includes(category);
  const page = Math.trunc(Number(read('page'))) || 1;
  return {
    filters: {
      q: read('q').trim().slice(0, 100),
      language: pick(languages, 'language'),
      category: outside ? '' : category,
      org,
      type: pick(values(workTypes), 'type') as IssueFilters['type'],
      active: pick(values(activityWindows), 'active') as IssueFilters['active'],
      quiet: read('quiet') === '1',
      taken: read('taken') === '1',
      sort: (pick(values(sorts), 'sort') || noFilters.sort) as Sort,
    },
    page: Math.min(Math.max(page, 1), LAST_PAGE),
  };
}

export default function IssuesPage({ searchParams }: { searchParams: SearchParams }) {
  const { filters, page } = parse(searchParams);
  const organization = githubOrganizations.find((o) => o.github === filters.org);

  return (
    <div className="container">
      <PageHeader title="Beginner-friendly GSoC issues">
        Open issues labelled “good first issue” by the {githubOrganizations.length} organizations
        from Google Summer of Code {gsocYear} that work on GitHub. Issues that are already assigned
        or have a pull request are hidden by default.
      </PageHeader>
      <IssueFilterForm
        filters={filters}
        languages={languages}
        categories={issueCategories}
        organizations={githubOrganizations.map(({ github, name, categories }) => ({
          github,
          name,
          categories,
        }))}
      >
        <ActiveFilters filters={filters} organizationName={organization?.name} />
      </IssueFilterForm>
      <Suspense key={issuesUrl(filters, page)} fallback={<IssueSkeleton rows={8} />}>
        <Results filters={filters} page={page} />
      </Suspense>
    </div>
  );
}

async function Results({ filters, page }: { filters: IssueFilters; page: number }) {
  const result = await loadIssues(filters, page);
  if (!result) return <IssuesUnavailable />;

  const { total, issues } = result;
  const pages = Math.ceil(Math.min(total, MAX_RESULTS) / PER_PAGE);

  if (issues.length === 0) {
    return (
      <div role="status" className="border-t py-16">
        <p className="text-lg font-medium">
          {total > 0 ? 'There are no more issues on this page' : 'No open issues match these filters'}
        </p>
        <p className="mt-1 text-muted-foreground">
          {total > 0 ? (
            <Link href={issuesUrl(filters)} className="inline-link">
              Back to the first page
            </Link>
          ) : (
            'Some organizations have no beginner issues open right now. Try removing a filter.'
          )}
        </p>
      </div>
    );
  }

  return (
    <>
      <p role="status" className="border-b pb-3 pt-4 text-sm text-muted-foreground">
        {formatCount(total)} open {total === 1 ? 'issue' : 'issues'}. {ORDER[filters.sort]}
        {total > MAX_RESULTS
          ? ` You can page through the first ${formatCount(MAX_RESULTS)}; use the filters to reach the rest.`
          : null}
      </p>
      <ul className="divide-y">
        {issues.map((issue) => (
          <li key={issue.id}>
            <IssueRow issue={issue} />
          </li>
        ))}
      </ul>
      {pages > 1 ? (
        <nav aria-label="Pages" className="flex items-center justify-between gap-4 border-t pt-6">
          <PageLink href={page > 1 ? issuesUrl(filters, page - 1) : null}>Previous</PageLink>
          <p className="text-sm text-muted-foreground">
            Page {page} of {pages}
          </p>
          <PageLink href={page < pages ? issuesUrl(filters, page + 1) : null}>Next</PageLink>
        </nav>
      ) : null}
    </>
  );
}

function PageLink({ href, children }: { href: string | null; children: string }) {
  return href ? (
    <Button asChild variant="outline">
      <Link href={href} prefetch={false}>
        {children}
      </Link>
    </Button>
  ) : (
    <Button variant="outline" disabled>
      {children}
    </Button>
  );
}
