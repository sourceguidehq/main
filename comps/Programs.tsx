'use client';
import { useState } from 'react';
import Programtile, { type Program } from '@/comps/Programtile';
import { cn } from '@/lib/utils';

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="block text-sm font-medium sm:w-80">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Program name or topic"
            className="field mt-1.5 font-normal"
          />
        </label>
        <div role="group" aria-label="Filter by stipend" className="flex gap-1">
          {options.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={stipend === option.value}
              onClick={() => setStipend(option.value)}
              className={cn(
                'h-11 rounded-md px-4 text-sm font-medium transition-colors',
                stipend === option.value
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-muted-foreground sm:ml-auto sm:pb-3">
          {matches.length} {matches.length === 1 ? 'program' : 'programs'}
        </p>
      </div>

      {matches.length > 0 ? (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((program) => (
            <li key={program.name}>
              <Programtile {...program} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <p className="text-lg font-medium">No programs match your search</p>
          <p className="mt-1 text-muted-foreground">Try a broader word, or switch back to All.</p>
        </div>
      )}
    </>
  );
}
