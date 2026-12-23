import { Suspense } from 'react';
import Link from 'next/link';
import Hero from '@/comps/Hero';
import IssueRow from '@/comps/IssueRow';
import IssueSkeleton from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import OrgLogo from '@/comps/OrgLogo';
import { issuesUrl, noFilters } from '@/lib/issue-filters';
import { type Issue, loadIssues } from '@/lib/issues';
import { githubOrganizations, gsocYear, organizations } from '@/lib/organizations';
import programs from '@/public/programs.json';

// See app/issues/page.tsx: only the page is dynamic, the issues are cached.
export const dynamic = 'force-dynamic';

const STARTERS = 5;
// Well-known projects from different fields. Any that leave GSoC drop out.
const FEATURED = [
  'rust-lang', 'jenkinsci', 'processing', 'FreeCAD', 'zulip',
  'kubeflow', 'openfoodfacts', 'apache', 'CircuitVerse', 'JabRef',
  'llvm', 'wagtail', 'swiftlang', 'internetarchive', 'JuliaLang',
].map((login) => login.toLowerCase());
const featured = githubOrganizations.filter((o) => FEATURED.includes(o.github.toLowerCase()));
const paid = programs.filter((p) => p.stipend === 'Yes').length;

export default function Home() {
  return (
    <div className="container">
      <div className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-24">
        <Hero />
        <section aria-labelledby="starters">
          <div className="flex items-baseline justify-between gap-4 border-b pb-3">
            <h2 id="starters" className="font-medium">
              Good issues to start with
            </h2>
            <Link href="/issues" className="inline-link -my-3 py-3 text-sm">
              See all
            </Link>
          </div>
          <Suspense fallback={<IssueSkeleton rows={STARTERS} compact />}>
            <StarterIssues />
          </Suspense>
        </section>
      </div>

      <section aria-labelledby="orgs" className="border-t py-14 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="orgs" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Start with an organization
          </h2>
          <Link href="/organizations" className="inline-link -my-2.5 py-2.5">
            See all {organizations.length} from GSoC {gsocYear}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {featured.map((org) => (
            <li key={org.slug}>
              <Link href={issuesUrl({ org: org.github })} prefetch={false} className="group flex items-center gap-3 py-3">
                <OrgLogo org={org} />
                <span className="min-w-0 text-sm font-medium leading-snug transition-colors group-hover:text-link">
                  {org.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="programs"
        className="grid gap-6 border-t pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
      >
        <h2 id="programs" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Get mentored, and often paid, to contribute
        </h2>
        <p className="text-lg text-muted-foreground">
          {paid} of the {programs.length} programs we list pay a stipend, including Google Summer of
          Code, Outreachy and the MLH Fellowship.{' '}
          <Link href="/programs" className="inline-link">
            Compare programs
          </Link>
        </p>
      </section>
    </div>
  );
}

/** Best first, but one per organization so a single project can't fill the list. */
function onePerOrg(issues: Issue[]) {
  const seen = new Set<string>();
  return issues
    .filter((issue) => {
      if (seen.has(issue.org)) return false;
      seen.add(issue.org);
      return true;
    })
    .slice(0, STARTERS);
}

async function StarterIssues() {
  // The same search as the first page of /issues, so the two share a cache.
  const result = await loadIssues(noFilters);
  if (!result) return <IssuesUnavailable />;
  return (
    <ul className="divide-y">
      {onePerOrg(result.issues).map((issue) => (
        <li key={issue.id}>
          <IssueRow issue={issue} compact />
        </li>
      ))}
    </ul>
  );
}
