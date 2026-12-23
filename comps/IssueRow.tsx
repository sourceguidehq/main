import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Issue } from '@/lib/issues';
import { orgAvatar } from '@/lib/organizations';
import { cn } from '@/lib/utils';

const MAX_LABELS = 3;

export default function IssueRow({ issue, compact = false }: { issue: Issue; compact?: boolean }) {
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
        className="mt-0.5 h-9 w-9 shrink-0 rounded-md bg-white"
      />
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'break-words font-medium leading-snug transition-colors group-hover:text-link',
            compact ? 'line-clamp-2' : 'block'
          )}
        >
          {issue.title}
        </span>
        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
          <span className="break-all">
            {issue.org}/{issue.repo}
          </span>
          {/* Relative times can tick over between server render and hydration. */}
          <time dateTime={issue.createdAt} suppressHydrationWarning>
            {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
          </time>
          {!compact && issue.comments > 0 ? (
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden />
              {issue.comments}
              <span className="sr-only">{issue.comments === 1 ? 'comment' : 'comments'}</span>
            </span>
          ) : null}
          {!compact && issue.assigned ? <span>Already assigned</span> : null}
        </span>
        {!compact ? (
          <span className="mt-2.5 flex flex-wrap gap-1.5">
            {issue.language ? <Badge variant="brand">{issue.language}</Badge> : null}
            {issue.labels.slice(0, MAX_LABELS).map((label) => (
              <Badge key={label}>{label}</Badge>
            ))}
          </span>
        ) : null}
      </span>
    </a>
  );
}
