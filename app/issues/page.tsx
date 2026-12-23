import type { Metadata } from 'next';
import { Suspense } from 'react';
import IssueBrowser from '@/comps/IssueBrowser';
import IssueSkeleton from '@/comps/IssueSkeleton';
import IssuesUnavailable from '@/comps/IssuesUnavailable';
import PageHeader from '@/comps/PageHeader';
import { loadIssues } from '@/lib/issues';
import { orgs } from '@/lib/organizations';

export const metadata: Metadata = {
  title: 'Beginner-friendly GSoC issues',
  description:
    'Open "good first issue" tickets from Google Summer of Code organizations. Filter by language, organization or keyword.',
};

// Rendered per request so the build never depends on GitHub being reachable.
// The issues themselves are cached for an hour in lib/issues.ts.
export const dynamic = 'force-dynamic';

export default function IssuesPage() {
  return (
    <div className="container">
      <PageHeader title="Beginner-friendly GSoC issues">
        Open issues labelled “good first issue” by {orgs.length} organizations that take part in
        Google Summer of Code. Pick one and start contributing.
      </PageHeader>
      <Suspense fallback={<IssueSkeleton rows={8} />}>
        <Issues />
      </Suspense>
    </div>
  );
}

async function Issues() {
  const issues = await loadIssues();
  return issues ? <IssueBrowser issues={issues} /> : <IssuesUnavailable />;
}
