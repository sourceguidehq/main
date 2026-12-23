export default function IssueSkeleton({ rows }: { rows: number }) {
  return (
    <div role="status" className="divide-y">
      <span className="sr-only">Loading issues</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex animate-pulse gap-4 py-4" aria-hidden>
          <div className="h-9 w-9 shrink-0 rounded-md bg-muted" />
          <div className="flex-1 space-y-2.5 py-0.5">
            <div className="h-4 w-4/5 rounded bg-muted" />
            <div className="h-3.5 w-2/5 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
