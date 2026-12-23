import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/comps/Hero';
import IssueRow from '@/comps/IssueRow';
import IssueSkeleton from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import { type Issue, loadIssues } from '@/lib/issues';
import { orgAvatar, orgs } from '@/lib/organizations';
import programs from '@/public/programs.json';

// See app/issues/page.tsx: only the page is dynamic, the issues are cached.
export const dynamic = 'force-dynamic';

const LATEST = 5;
const paid = programs.filter((p) => p.stipend === 'Yes').length;

export default function Home() {
  return (
    <div className="container">
      <div className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-24">
        <Hero />
        <section aria-labelledby="latest">
          <div className="flex items-baseline justify-between gap-4 border-b pb-3">
            <h2 id="latest" className="font-medium">
              Newest beginner issues
            </h2>
            <Link href="/issues" className="inline-link text-sm">
              See all
            </Link>
          </div>
          <Suspense fallback={<IssueSkeleton rows={LATEST} />}>
            <LatestIssues />
          </Suspense>
        </section>
      </div>

      <section aria-labelledby="orgs" className="border-t py-14 sm:py-20">
        <h2 id="orgs" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Start with an organization
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {orgs.map(({ org, language }) => (
            <li key={org}>
              <Link href={`/issues?org=${org}`} className="group flex items-center gap-3 py-3">
                <Image
                  src={orgAvatar(org)}
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                  className="h-10 w-10 shrink-0 rounded-md bg-white"
                />
                <span className="min-w-0">
                  <span className="block truncate font-medium transition-colors group-hover:text-link">
                    {org}
                  </span>
                  <span className="block text-sm text-muted-foreground">{language}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="programs"
        className="grid gap-6 border-t py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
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

/** Newest first, but one per repository so a single project can't fill the list. */
function pickLatest(issues: Issue[]) {
  const seen = new Set<string>();
  return issues
    .filter((issue) => {
      const repo = `${issue.org}/${issue.repo}`;
      if (issue.assigned || seen.has(repo)) return false;
      seen.add(repo);
      return true;
    })
    .slice(0, LATEST);
}

async function LatestIssues() {
  const issues = await loadIssues();
  if (!issues) return <IssuesUnavailable />;
  return (
    <ul className="divide-y">
      {pickLatest(issues).map((issue) => (
        <li key={issue.id}>
          <IssueRow issue={issue} compact />
        </li>
      ))}
    </ul>
  );
}
