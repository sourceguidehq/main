import { Badge } from '@/components/ui/badge';
import { TimeAgo, Title } from '@/comps/IssueRow';
import NewTabArrow from '@/comps/NewTabArrow';
import OrgLogo from '@/comps/OrgLogo';
import type { Issue } from '@/lib/issues';

/** An issue in short. `IssueRow` has everything about it. */
export default function IssueCard({ issue }: { issue: Issue }) {
  return (
    <a
      href={issue.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-link group flex h-full flex-col p-5"
    >
      <span className="flex items-start gap-3">
        <OrgLogo org={{ github: issue.org }} />
        <span className="min-w-0 flex-1 self-center text-sm leading-snug">
          <span className="block truncate font-semibold">{issue.org}</span>
          <span className="block truncate text-muted-foreground">{issue.repo}</span>
        </span>
        <NewTabArrow />
      </span>
      <span className="mb-5 mt-4 line-clamp-3 break-words text-lg font-semibold leading-snug tracking-[-0.01em]">
        <Title text={issue.title} />
      </span>
      <span className="mt-auto flex items-center gap-2.5 text-sm text-muted-foreground">
        {issue.language ? <Badge variant="strong">{issue.language}</Badge> : null}
        <TimeAgo date={issue.createdAt} />
      </span>
    </a>
  );
}
