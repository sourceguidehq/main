import type { Metadata } from 'next';
import Link from 'next/link';
import OrgBrowser from '@/comps/OrgBrowser';
import OrgLogo from '@/comps/OrgLogo';
import PageHeader from '@/comps/PageHeader';
import { issuesUrl } from '@/lib/issue-filters';
import { gsocYear, type Organization, organizations } from '@/lib/organizations';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: `Google Summer of Code ${gsocYear} organizations`,
  description: `All ${organizations.length} organizations from Google Summer of Code ${gsocYear}, with their technologies, project ideas and beginner issues.`,
};

const MAX_TECH = 4;
const linkClass = 'inline-link py-3 sm:py-1.5';
const categories = Array.from(new Set(organizations.flatMap((o) => o.categories))).sort((a, b) =>
  a.localeCompare(b)
);

export default function OrganizationsPage() {
  return (
    <div className="container">
      <PageHeader title={`Google Summer of Code ${gsocYear} organizations`}>
        All {organizations.length} organizations Google accepted in {gsocYear}. Read an
        organization’s project ideas, then get to know its code through a beginner issue.
      </PageHeader>
      <OrgBrowser
        categories={categories}
        items={organizations.map((org) => ({
          key: org.slug,
          text: [org.name, org.tagline, org.github, ...org.tech].join(' ').toLowerCase(),
          categories: org.categories,
          card: <OrgCard org={org} />,
        }))}
      />
    </div>
  );
}

function OrgCard({ org }: { org: Organization }) {
  const external = [
    { label: 'Project ideas', href: org.ideas },
    { label: 'Website', href: org.website },
  ];
  return (
    <article className="flex h-full gap-4 border-t py-5">
      <OrgLogo org={org} />
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="break-words text-lg font-semibold leading-snug">{org.name}</h2>
        <p className="mt-0.5 leading-snug">{org.tagline}</p>
        <p className="mb-2 mt-2 text-sm text-muted-foreground [overflow-wrap:anywhere]">
          <span className="sr-only">Technologies: </span>
          {org.tech.slice(0, MAX_TECH).join(', ')}
        </p>
        <div className="-mb-3 mt-auto flex flex-wrap gap-x-4 text-[0.9375rem] sm:-mb-1.5">
          {org.github ? (
            <Link
              href={issuesUrl({ org: org.github })}
              prefetch={false}
              className={cn(linkClass, 'font-medium')}
            >
              Beginner issues
            </Link>
          ) : null}
          {external.map(({ label, href }) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {label}
              </a>
            ) : null
          )}
        </div>
      </div>
    </article>
  );
}
