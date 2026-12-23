import { Suspense } from 'react';
import Link from 'next/link';
import FirstSteps from '@/comps/FirstSteps';
import Hero from '@/comps/Hero';
import IssueRow from '@/comps/IssueRow';
import IssueSkeleton from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import OrgLogo from '@/comps/OrgLogo';
import PaidPrograms from '@/comps/PaidPrograms';
import { issuesUrl, noFilters } from '@/lib/issue-filters';
import { type Issue, loadIssues } from '@/lib/issues';
import { githubOrganizations, gsocYear, organizations } from '@/lib/organizations';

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

export default function Home() {
  return (
    <>
      <div className="container grid gap-14 pt-12 sm:pt-16 lg:grid-cols-2 lg:gap-12">
        <Hero />
        <section aria-labelledby="starters" className="relative pb-6 lg:pb-10 lg:pl-14">
          {/* Starts the line that runs through the next section. See comps/Route.tsx. */}
          <div
            aria-hidden
            className="absolute inset-y-0 -left-[15px] w-1.5 origin-top animate-route-in rounded-t-full bg-brand lg:left-[5px] lg:w-2.5"
          />
          <div className="flex items-baseline justify-between gap-4 border-b pb-3">
            <h2 id="starters" className="text-xl font-semibold">
              Good issues to start with
            </h2>
            <Link href="/issues" className="inline-link -my-3 shrink-0 py-3">
              See all
            </Link>
          </div>
          <Suspense fallback={<IssueSkeleton rows={STARTERS} compact />}>
            <StarterIssues />
          </Suspense>
        </section>
      </div>

      <FirstSteps />
      <PaidPrograms />

      <section aria-labelledby="orgs" className="container pt-14 sm:pt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="orgs" className="heading">
            Or start with an organization
          </h2>
          <Link href="/organizations" className="inline-link -my-2.5 py-2.5">
            See all {organizations.length} from GSoC {gsocYear}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-x-6 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {featured.map((org) => (
            <li key={org.slug}>
              <Link href={issuesUrl({ org: org.github })} prefetch={false} className="group flex h-full items-center gap-3 py-3">
                <OrgLogo org={org} />
                <span className="min-w-0 text-sm font-semibold leading-tight sm:text-base sm:leading-tight transition-colors group-hover:text-link">
                  {org.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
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
