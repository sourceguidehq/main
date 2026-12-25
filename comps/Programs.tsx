'use client';
import { useState } from 'react';
import Mark from '@/comps/Mark';
import NewTabArrow from '@/comps/NewTabArrow';
import SearchPart from '@/comps/SearchPart';
import { cn } from '@/lib/utils';

type Program = { name: string; link: string; desc: string; stipend: string };

// Whether it pays is the first thing people want to know, so it sets the order.
const groups = [
  { stipend: 'Yes', label: 'Paid', mark: 'full' },
  { stipend: 'Varies', label: 'Pay varies', mark: 'half' },
  { stipend: 'No', label: 'Unpaid', mark: 'none' },
] as const;

const countOf = (n: number) => `${n} ${n === 1 ? 'program' : 'programs'}`;

const options = [
  { label: 'All', value: '' },
  { label: 'Paid', value: 'Yes' },
  { label: 'Unpaid', value: 'No' },
];

export default function Programs({ programs }: { programs: Program[] }) {
  const [query, setQuery] = useState('');
  const [stipend, setStipend] = useState('');

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = programs.filter((program) => {
    // "Varies" can be either, so it stays visible under both filters.
    if (stipend && program.stipend !== stipend && program.stipend !== 'Varies') return false;
    const text = `${program.name} ${program.desc}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="search-bar sm:w-96 sm:rounded-full">
          <SearchPart label="Search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Program name or topic"
              className="search-part"
            />
          </SearchPart>
        </div>
        <div role="group" aria-label="Filter by pay" className="flex self-start rounded-full bg-muted p-1 sm:self-center">
          {options.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={stipend === option.value}
              onClick={() => setStipend(option.value)}
              className={cn(
                'h-11 rounded-full px-5 font-medium transition',
                stipend === option.value
                  ? 'bg-card text-foreground shadow-float dark:bg-foreground/15'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-muted-foreground sm:ml-auto">
          {countOf(matches.length)}
        </p>
      </div>

      {matches.length > 0 ? (
        groups.map(({ stipend: value, label, mark }) => {
          const group = matches.filter((program) => program.stipend === value);
          if (group.length === 0) return null;
          return (
            <section
              key={value}
              aria-labelledby={`pay-${value}`}
              className="mt-14 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-12"
            >
              <div className="self-start lg:sticky lg:top-24">
                <h2 id={`pay-${value}`} className="heading flex items-center gap-3 lg:text-3xl">
                  <Mark fill={mark} className="h-[0.8em] w-[0.8em]" />
                  {label}
                </h2>
                <p className="mt-2 text-muted-foreground">{countOf(group.length)}</p>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-0">
                {group.map((program) => (
                  <li key={program.name}>
                    <ProgramLink {...program} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      ) : (
        <div className="py-16">
          <p className="text-lg font-medium">No programs match your search</p>
          <p className="mt-1 text-muted-foreground">Try a broader word, or switch back to All.</p>
        </div>
      )}
    </>
  );
}

function ProgramLink({ name, link, desc }: Program) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="card card-link group flex h-full gap-4 p-5">
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug tracking-[-0.01em]">
          {name}
        </span>
        <span className="mt-1 block text-muted-foreground">{desc}</span>
      </span>
      <NewTabArrow />
    </a>
  );
}
