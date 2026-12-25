import { cn } from '@/lib/utils';

const bar = 'rounded-full bg-muted';

function Loading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <span className="sr-only">Loading issues</span>
      <div aria-hidden className="animate-pulse">
        {children}
      </div>
    </div>
  );
}

/** As tall as a typical `IssueRow`, so that little moves when issues arrive. */
export default function IssueSkeleton({ rows }: { rows: number }) {
  return (
    <Loading>
      <div className="flex h-9 items-start pt-1">
        <div className={cn(bar, 'h-4 w-3/5')} />
      </div>
      <div className="space-y-1">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex h-[14.5rem] gap-4 py-4 sm:h-[8.9rem] lg:h-[7.1rem]">
            <div className="h-12 w-12 shrink-0 rounded-[0.875rem] bg-muted" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={cn(bar, 'h-4 w-4/5')} />
              <div className={cn(bar, 'h-3.5 w-2/5')} />
              <div className={cn(bar, 'h-3.5 w-1/2')} />
            </div>
          </div>
        ))}
      </div>
    </Loading>
  );
}

/** Stands in for a row of `IssueCard`, in the same list. */
export function CardSkeleton({ cards, className }: { cards: number; className: string }) {
  return (
    <Loading>
      <div className={className}>
        {Array.from({ length: cards }, (_, i) => (
          <div key={i} className="card p-5">
            <div className="h-12 w-12 rounded-[0.875rem] bg-muted" />
            <div className={cn(bar, 'mt-5 h-4 w-4/5')} />
            <div className={cn(bar, 'mt-3 h-4 w-3/5')} />
          </div>
        ))}
      </div>
    </Loading>
  );
}
