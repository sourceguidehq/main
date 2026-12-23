'use client';
import { useState } from 'react';

type Item = { key: string; text: string; categories: string[]; card: React.ReactNode };

/** Filters cards that were rendered on the server. */
export default function OrgBrowser({ items, categories }: { items: Item[]; categories: string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = items.filter(
    (item) =>
      (!category || item.categories.includes(category)) &&
      words.every((word) => item.text.includes(word))
  );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr] lg:max-w-3xl">
        <label className="block text-sm font-medium">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or technology, such as rust or robotics"
            className="field mt-1.5 font-normal"
          />
        </label>
        <label className="block text-sm font-medium">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="field mt-1.5 font-normal"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {matches.length} {matches.length === 1 ? 'organization' : 'organizations'}
      </p>
      {matches.length > 0 ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((item) => (
            <li key={item.key}>{item.card}</li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <p className="text-lg font-medium">No organizations match your search</p>
          <p className="mt-1 text-muted-foreground">Try a broader word, or choose all categories.</p>
        </div>
      )}
    </>
  );
}
