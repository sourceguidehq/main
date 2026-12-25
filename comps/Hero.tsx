import Link from 'next/link';
import HomeSearch from '@/comps/HomeSearch';
import { type IssueFilters, issuesUrl } from '@/lib/issue-filters';
import { languages } from '@/lib/languages';

const shortcuts: { label: string; filters: Partial<IssueFilters> }[] = [
  { label: 'Documentation', filters: { type: 'docs' } },
  { label: 'Tests', filters: { type: 'tests' } },
  { label: 'Design and UI', filters: { type: 'design' } },
  { label: 'Python', filters: { language: 'Python' } },
  { label: 'JavaScript', filters: { language: 'JavaScript' } },
];

// Each part comes in just after the one above it.
const rise = (step: number) => ({ className: 'animate-rise', style: { animationDelay: `${step * 70}ms` } });

export default function Hero() {
  return (
    <div className="container pb-14 pt-14 text-center sm:pb-20 sm:pt-24">
      <div {...rise(0)}>
        <h1 className="mx-auto max-w-[13em] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">
          Find your first open source issue
        </h1>
      </div>
      <div {...rise(1)}>
        <p className="mx-auto mt-5 max-w-[54ch] text-lg text-muted-foreground sm:mt-6 sm:text-xl">
          An issue is a bug or a task that a project wants help with. We collect beginner-friendly
          ones from Google Summer of Code organizations.
        </p>
      </div>
      <div {...rise(2)}>
        <div className="mt-8 sm:mt-10">
          <HomeSearch languages={languages} />
        </div>
      </div>
      <div {...rise(3)}>
        <ul aria-label="Quick searches" className="mt-6 flex flex-wrap justify-center gap-2">
          {shortcuts.map(({ label, filters }) => (
            <li key={label}>
              <Link href={issuesUrl(filters)} prefetch={false} className="pill">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
