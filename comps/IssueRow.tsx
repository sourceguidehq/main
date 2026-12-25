import { formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Mark from '@/comps/Mark';
import NewTabArrow from '@/comps/NewTabArrow';
import OrgLogo from '@/comps/OrgLogo';
import type { Issue } from '@/lib/issues';
import { cn } from '@/lib/utils';

const MAX_LABELS = 3;
const DAY = 24 * 60 * 60 * 1000;

/** Relative times can tick over between server render and hydration. */
export function TimeAgo({ date, before }: { date: string; before?: string }) {
  return (
    <time dateTime={date} suppressHydrationWarning>
      {before} {formatDistanceToNow(new Date(date), { addSuffix: true })}
    </time>
  );
}

/** Titles are Markdown on GitHub, where `backticks` mark code. */
export function Title({ text }: { text: string }) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="rounded-md bg-foreground/[0.07] px-1 font-mono text-[0.88em] font-normal">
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

export default function IssueRow({ issue }: { issue: Issue }) {
  const active = Date.parse(issue.updatedAt) - Date.parse(issue.createdAt) > DAY;
  // No number: the count only covers the latest few across all projects.
  const finishing = issue.recentlyCompleted > 0;

  return (
    <a
      href={issue.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 rounded-3xl p-4 transition-colors hover:bg-muted"
    >
      <OrgLogo org={{ github: issue.org }} />
      <span className="min-w-0 flex-1 lg:grid lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-x-10">
        <span className="block">
          <span className="block break-words font-semibold leading-snug tracking-[-0.01em] sm:text-lg sm:leading-snug">
            <Title text={issue.title} />
          </span>
          {/* Each fact draws the dot before it. At the start of a line it is cut off. */}
          <span className="mt-1 block overflow-hidden text-sm text-muted-foreground">
            <span className="-ml-4 flex flex-wrap items-center gap-y-1 [&>*]:relative [&>*]:pl-4 [&>*]:before:absolute [&>*]:before:left-[0.4rem] [&>*]:before:top-[0.55rem] [&>*]:before:h-[3px] [&>*]:before:w-[3px] [&>*]:before:rounded-full [&>*]:before:bg-control">
              <span className="[overflow-wrap:anywhere]">
                {issue.org}/{issue.repo}
              </span>
              <TimeAgo date={issue.createdAt} before="opened" />
              {active ? <TimeAgo date={issue.updatedAt} before="active" /> : null}
              <span>
                {issue.comments === 0
                  ? 'No comments yet'
                  : `${issue.comments} ${issue.comments === 1 ? 'comment' : 'comments'}`}
              </span>
            </span>
          </span>
        </span>
        {issue.byMaintainer || finishing || issue.assigned ? (
          <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-1 lg:flex-col">
            {issue.assigned ? <Sign warning>Already assigned</Sign> : null}
            {issue.byMaintainer ? <Sign>Opened by a maintainer</Sign> : null}
            {finishing ? <Sign>Beginner issues finished here lately</Sign> : null}
          </span>
        ) : null}
        <span className="mt-2.5 flex flex-wrap gap-1.5 lg:col-start-1">
          {issue.language ? <Badge variant="strong">{issue.language}</Badge> : null}
          {issue.labels.slice(0, MAX_LABELS).map((label) => (
            <Badge key={label}>{label}</Badge>
          ))}
        </span>
      </span>
      <NewTabArrow />
    </a>
  );
}
