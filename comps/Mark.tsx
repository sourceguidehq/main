import { cn } from '@/lib/utils';

type Props = { fill?: 'full' | 'half' | 'none'; className?: string };

/**
 * The outline of the logo, used like the painted marks on a hiking trail: it
 * points out a fact that helps someone choose. Always next to the words for it.
 */
export default function Mark({ fill = 'full', className }: Props) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      strokeLinejoin="round"
      aria-hidden
      className={cn('h-3.5 w-3.5 shrink-0 text-brand', className)}
    >
      <path
        d="M10 2 17.5 6v8L10 18 2.5 14V6Z"
        fill={fill === 'full' ? 'currentColor' : undefined}
        stroke="currentColor"
        strokeWidth={fill === 'full' ? 3 : 2.25}
      />
      {/* Split down the middle, as the logo is. */}
      {fill === 'half' ? <path d="M10 2 17.5 6v8L10 18Z" fill="currentColor" /> : null}
    </svg>
  );
}
