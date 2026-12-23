import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Mark from '@/comps/Mark';
import NewTabArrow from '@/comps/NewTabArrow';
import type { Issue } from '@/lib/issues';
import { orgAvatar } from '@/lib/organizations';
import { cn } from '@/lib/utils';

const MAX_LABELS = 3;
const DAY = 24 * 60 * 60 * 1000;

const timeAgo = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true });

/** Titles are Markdown on GitHub, where `backticks` mark code. */
function Title({ text }: { text: string }) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="rounded bg-muted px-1 font-mono text-[0.88em] font-normal">
        {part}
      </code>
    ) : (
      part
    )
  );
}

/** Something about the issue that helps to choose it, or not to. */
function Sign({ children, warning = false }: { children: string; warning?: boolean }) {
  return (
    <span className={cn('flex gap-2', warning && 'font-medium text-foreground')}>
      <Mark fill={warning ? 'none' : 'full'} className={cn('mt-[3px]', warning && 'text-control')} />
      {children}
    </span>
  );
}

export default function IssueRow({ issue, compact = false }: { issue: Issue; compact?: boolean }) {
  const active = Date.parse(issue.updatedAt) - Date.parse(issue.createdAt) > DAY;
  // No number: the count only covers the latest few across all projects.
  const finishing = issue.recentlyCompleted > 0;

  return (
    <a
      href={issue.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 py-4 focus-visible:outline-offset-0"
    >
      <Image
        src={orgAvatar(issue.org)}
        alt=""
        width={36}
        height={36}
        unoptimized
        className="mt-0.5 h-9 w-9 shrink-0 rounded-md border bg-white"
      />
      <span
        className={cn(
          'min-w-0 flex-1',
          !compact && 'lg:grid lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-x-10'
        )}
      >
        <span className="block">
          <span
            className={cn(
              'break-words font-semibold leading-snug transition-colors group-hover:text-link',
              compact ? 'line-clamp-2' : 'block sm:text-lg sm:leading-snug'
            )}
          >
            <Title text={issue.title} />
          </span>
          {/* Each fact draws the dot before it. At the start of a line it is cut off. */}
          <span className="mt-1 block overflow-hidden text-sm text-muted-foreground">
            <span className="-ml-4 flex flex-wrap items-center gap-y-1 [&>*]:relative [&>*]:pl-4 [&>*]:before:absolute [&>*]:before:left-[0.4rem] [&>*]:before:top-[0.5rem] [&>*]:before:h-[3px] [&>*]:before:w-[3px] [&>*]:before:bg-control">
              <span className="[overflow-wrap:anywhere]">
                {issue.org}/{issue.repo}
              </span>
              {/* Relative times can tick over between server render and hydration. */}
              <time dateTime={issue.createdAt} suppressHydrationWarning>
                {compact ? null : 'opened '}
                {timeAgo(issue.createdAt)}
              </time>
              {!compact && active ? (
                <time dateTime={issue.updatedAt} suppressHydrationWarning>
                  active {timeAgo(issue.updatedAt)}
                </time>
              ) : null}
              {!compact && issue.comments > 0 ? (
                <span>
                  {issue.comments} {issue.comments === 1 ? 'comment' : 'comments'}
                </span>
              ) : null}
              {!compact && issue.comments === 0 ? <span>No comments yet</span> : null}
            </span>
          </span>
        </span>
        {!compact && (issue.byMaintainer || finishing || issue.assigned) ? (
          <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-1 lg:flex-col">
            {issue.assigned ? <Sign warning>Already assigned</Sign> : null}
            {issue.byMaintainer ? <Sign>Opened by a maintainer</Sign> : null}
            {finishing ? <Sign>Beginner issues finished here lately</Sign> : null}
          </span>
        ) : null}
        {!compact ? (
          <span className="mt-2.5 flex flex-wrap gap-1.5 lg:col-start-1">
            {issue.language ? <Badge variant="strong">{issue.language}</Badge> : null}
            {issue.labels.slice(0, MAX_LABELS).map((label) => (
              <Badge key={label}>{label}</Badge>
            ))}
          </span>
        ) : null}
      </span>
      <NewTabArrow />
    </a>
  );
}
