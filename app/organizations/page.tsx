import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import OrgBrowser from '@/comps/OrgBrowser';
import OrgLogo from '@/comps/OrgLogo';
import PageHeader from '@/comps/PageHeader';
import { issuesUrl } from '@/lib/issue-filters';
import { gsocYear, type Organization, organizations } from '@/lib/organizations';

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
    <article className="flex h-full flex-col rounded-lg border p-5">
      <div className="flex items-start gap-3">
        <OrgLogo org={org} />
        <div className="min-w-0">
          <h2 className="break-words font-medium leading-snug">{org.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{org.tagline}</p>
        </div>
      </div>
      <ul aria-label="Technologies" className="mb-3 mt-4 flex flex-wrap gap-1.5 sm:mb-4">
        {org.tech.slice(0, MAX_TECH).map((tech) => (
          <li key={tech} className="flex">
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
      <div className="-mb-2 mt-auto flex flex-wrap gap-x-5 text-sm sm:mb-0">
        {org.github ? (
          <Link href={issuesUrl({ org: org.github })} prefetch={false} className={linkClass}>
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
    </article>
  );
}
