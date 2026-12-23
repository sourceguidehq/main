import type { Metadata } from 'next';
import Link from 'next/link';
import Faq from '@/comps/Faq';
import PageHeader from '@/comps/PageHeader';
import { githubOrganizations, gsocYear, organizations } from '@/lib/organizations';
import { site } from '@/lib/site';
import programs from '@/public/programs.json';

export const metadata: Metadata = {
  title: 'About',
  description: 'What SourceGuide is, who started it, and answers to common questions.',
};

const parts = [
  {
    href: '/issues',
    name: 'Issues',
    text: `Open issues that ${githubOrganizations.length} organizations have labeled “good first issue” on GitHub. We put the ones that look best to start with first, and hide those already taken.`,
  },
  {
    href: '/organizations',
    name: 'Organizations',
    text: `All ${organizations.length} organizations Google accepted for Summer of Code ${gsocYear}, with their technologies and project ideas.`,
  },
  {
    href: '/programs',
    name: 'Programs',
    text: `${programs.length} fellowships, internships and mentorships, sorted by whether they pay a stipend.`,
  },
];

export default function About() {
  return (
    <div className="container">
      <PageHeader title="We help people make their first open source contribution">
        Open source projects are open to anyone, but it’s hard to know where to begin. SourceGuide
        gathers good places to start and links you straight to them.
      </PageHeader>

      <section aria-labelledby="parts" className="border-t pt-12 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id="parts" className="heading">
          What’s here
        </h2>
        <ul className="mt-6 grid gap-6 lg:mt-1">
          {parts.map(({ href, name, text }) => (
            <li key={href}>
              <Link href={href} className="inline-link -my-2 inline-block py-2 text-xl font-semibold">
                {name}
              </Link>
              <p className="mt-1 max-w-[60ch] text-lg text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="start"
        className="mt-14 border-t pt-12 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12"
      >
        <h2 id="start" className="heading">
          Who made it
        </h2>
        <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground lg:mt-1">
          <a href="https://github.com/ezhillragesh" target="_blank" rel="noopener noreferrer" className="inline-link">
            Ezhill Ragesh
          </a>{' '}
          and{' '}
          <a href="https://github.com/ashura-code" target="_blank" rel="noopener noreferrer" className="inline-link">
            Adhitya Nantish
          </a>{' '}
          started SourceGuide in 2023. It is open source itself, under the MIT license, and{' '}
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-link">
            its code is on GitHub
          </a>
          .
        </p>
      </section>

      <Faq />
    </div>
  );
}
