'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoadingBar from '@/comps/LoadingBar';
import SearchPart from '@/comps/SearchPart';
import { type IssueFilters, issuesUrl, workTypes } from '@/lib/issue-filters';

/** Leads to the issues page, also as a plain form before JavaScript loads. */
export default function HomeSearch({ languages }: { languages: string[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <form
      role="search"
      action="/issues"
      className="search-bar mx-auto max-w-3xl divide-y sm:flex sm:items-center sm:divide-y-0 sm:rounded-full"
      onSubmit={(e) => {
        e.preventDefault();
        const chosen = Object.fromEntries(new FormData(e.currentTarget)) as Partial<IssueFilters>;
        startTransition(() => router.push(issuesUrl(chosen)));
      }}
    >
      {pending ? <LoadingBar /> : null}
      <SearchPart label="Search" className="sm:flex-[1.3]">
        <input
          name="q"
          type="search"
          maxLength={100}
          placeholder="Try parser or login"
          className="search-part [&::-webkit-search-cancel-button]:hidden"
        />
      </SearchPart>
      <SearchPart label="Language" className="sm:flex-1">
        <select name="language" className="search-part">
          <option value="">Any language</option>
          {languages.map((language) => (
            <option key={language}>{language}</option>
          ))}
        </select>
      </SearchPart>
      <SearchPart label="Type of work" className="sm:flex-1">
        <select name="type" className="search-part">
          <option value="">Anything</option>
          {workTypes.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </SearchPart>
      <div className="max-sm:pt-1.5 sm:pl-1.5">
        <Button type="submit" className="w-full sm:h-[3.75rem] sm:px-7">
          <Search aria-hidden />
          Search
        </Button>
      </div>
    </form>
  );
}
