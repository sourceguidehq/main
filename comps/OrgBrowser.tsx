'use client';
import { useEffect, useState } from 'react';
import SearchPart from '@/comps/SearchPart';

type Item = { key: string; text: string; categories: string[]; card: React.ReactNode };

/** Filters cards that were rendered on the server. */
export default function OrgBrowser({ items, categories }: { items: Item[]; categories: string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  // Kept in the address, so that going back from an organization's issues finds
  // the same list again. Read after hydration, as the page itself is static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('q') ?? '');
    setCategory(categories.find((c) => c === params.get('category')) ?? '');
  }, [categories]);

  const update = (nextQuery: string, nextCategory: string) => {
    setQuery(nextQuery);
    setCategory(nextCategory);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextCategory) params.set('category', nextCategory);
    const search = params.toString();
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = items.filter(
    (item) =>
      (!category || item.categories.includes(category)) &&
      words.every((word) => item.text.includes(word))
  );

  return (
    <>
      <div className="search-bar max-w-2xl divide-y sm:flex sm:divide-y-0 sm:rounded-full">
        <SearchPart label="Search" className="sm:flex-[1.4]">
          <input
            type="search"
            value={query}
            onChange={(e) => update(e.target.value, category)}
            placeholder="Name or technology, such as rust"
            className="search-part"
          />
        </SearchPart>
        <SearchPart label="Category" className="sm:flex-1">
          <select
            value={category}
            onChange={(e) => update(query, e.target.value)}
            className="search-part"
          >
            <option value="">Any category</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </SearchPart>
      </div>
      <p aria-live="polite" className="mt-8 text-muted-foreground">
        {matches.length} {matches.length === 1 ? 'organization' : 'organizations'}
      </p>
      {matches.length > 0 ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {matches.map((item) => (
            <li key={item.key}>{item.card}</li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <p className="text-lg font-medium">No organizations match your search</p>
          <p className="mt-1 text-muted-foreground">Try a broader word, or set the category to “Any category”.</p>
        </div>
      )}
    </>
  );
}
