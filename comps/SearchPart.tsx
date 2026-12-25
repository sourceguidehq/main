import { cn } from '@/lib/utils';

type Props = { label: string; className?: string; children: React.ReactNode };

// Sets it apart from the field before it, where the two are side by side.
const divider =
  'sm:before:absolute sm:before:inset-y-3.5 sm:before:left-0 sm:before:w-px sm:before:bg-border sm:first:before:hidden sm:focus-within:before:hidden';

/**
 * One field of a `search-bar`. The control inside, a `search-part`, fills the
 * whole of it and leaves room for the label at the top.
 */
export default function SearchPart({ label, className, children }: Props) {
  return (
    <label className={cn('relative block min-w-0 focus-within:z-10', divider, className)}>
      <span className="pointer-events-none absolute left-6 top-2.5 z-10 text-xs font-semibold">
        {label}
      </span>
      {children}
    </label>
  );
}
