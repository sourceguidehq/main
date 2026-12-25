import { ArrowUpRight } from 'lucide-react';

/** Ends a row that opens another site. The row itself needs the `group` class. */
export default function NewTabArrow() {
  return (
    <span className="shrink-0">
      <ArrowUpRight
        aria-hidden
        className="mt-0.5 h-5 w-5 text-muted-foreground transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
      />
      <span className="sr-only">Opens in a new tab</span>
    </span>
  );
}
