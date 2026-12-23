import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export type Program = { name: string; link: string; desc: string; stipend: string };

const stipendLabel: Record<string, string> = {
  Yes: 'Paid',
  No: 'Unpaid',
  Varies: 'Pay varies',
};

export default function Programtile({ name, link, desc, stipend }: Program) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-lg border p-5 transition-colors hover:border-control hover:bg-muted"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-lg font-medium leading-snug">{name}</span>
        <ArrowUpRight
          aria-hidden
          className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-link"
        />
      </span>
      <span className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</span>
      <span className="mt-auto">
        <Badge variant={stipend === 'No' ? 'default' : 'brand'}>
          {stipendLabel[stipend] ?? stipend}
        </Badge>
      </span>
    </a>
  );
}
