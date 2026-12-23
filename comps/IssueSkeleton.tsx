import { cn } from '@/lib/utils';

/** As tall as a typical `IssueRow`, so that little moves when issues arrive. */
export default function IssueSkeleton({ rows, compact = false }: { rows: number; compact?: boolean }) {
  return (
    <div>
      <span className="sr-only">Loading issues</span>
      <div aria-hidden className="animate-pulse">
        {!compact ? (
          <div className="border-b pb-3">
            <div className="flex h-5 items-center">
              <div className="h-3.5 w-3/5 rounded bg-muted" />
            </div>
          </div>
        ) : null}
        <div className="divide-y">
          {Array.from({ length: rows }, (_, i) => (
            <div
              key={i}
              className={cn(
                'flex gap-4 py-4',
                compact
                  ? 'h-[7.8rem] sm:h-[4.95rem] lg:h-[6.3rem]'
                  : 'h-[14.5rem] sm:h-[8.9rem] lg:h-[7.1rem]'
              )}
            >
              <div className="mt-0.5 h-9 w-9 shrink-0 rounded-md bg-muted" />
              <div className="flex-1 space-y-3 pt-1">
                <div className="h-4 w-4/5 rounded bg-muted" />
                <div className="h-3.5 w-2/5 rounded bg-muted" />
                {!compact ? <div className="h-3.5 w-1/2 rounded bg-muted" /> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
