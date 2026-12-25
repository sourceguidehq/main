import { Suspense } from 'react';
import Link from 'next/link';
import FirstSteps from '@/comps/FirstSteps';
import Hero from '@/comps/Hero';
import IssueCard from '@/comps/IssueCard';
import { CardSkeleton } from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import OrgLogo from '@/comps/OrgLogo';
import PaidPrograms from '@/comps/PaidPrograms';
import { issuesUrl, noFilters } from '@/lib/issue-filters';
import { type Issue, loadIssues } from '@/lib/issues';
import { githubOrganizations, gsocYear, organizations } from '@/lib/organizations';

// See app/issues/page.tsx: only the page is dynamic, the issues are cached.
export const dynamic = 'force-dynamic';

const STARTERS = 6;
// Swiped sideways on phones, where six cards would make a long way down.
const cardList =
  'max-sm:-mx-5 max-sm:snap-x max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-2 grid auto-rows-[13.75rem] gap-4 max-sm:auto-cols-[82%] max-sm:grid-flow-col sm:grid-cols-2 lg:grid-cols-3';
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
      <Hero />
      <section aria-labelledby="starters" className="container">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="starters" className="text-2xl font-semibold tracking-[-0.02em]">
            Good issues to start with
          </h2>
          <Link href="/issues" className="inline-link -my-3 shrink-0 py-3">
            See all
          </Link>
        </div>
        <Suspense fallback={<CardSkeleton cards={STARTERS} className={cardList} />}>
          <StarterIssues />
        </Suspense>
      </section>

      <FirstSteps />
      <PaidPrograms />

      <section aria-labelledby="orgs" className="container pt-20 sm:pt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="orgs" className="heading">
            Or start with an organization
          </h2>
          <Link href="/organizations" className="inline-link -my-2.5 py-2.5">
            See all {organizations.length} from GSoC {gsocYear}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {featured.map((org) => (
            <li key={org.slug} className="max-md:last:hidden">
              <Link href={issuesUrl({ org: org.github })} prefetch={false} className="card card-link flex h-full gap-3 p-3 max-sm:flex-col sm:items-center">
                <OrgLogo org={org} />
                <span className="min-w-0 text-[0.9375rem] font-medium leading-tight">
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
    <ul className={cardList}>
      {onePerOrg(result.issues).map((issue) => (
        <li key={issue.id} className="min-w-0 snap-start">
          <IssueCard issue={issue} />
        </li>
      ))}
    </ul>
  );
}
