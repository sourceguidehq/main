import Mark from '@/comps/Mark';
import { cn } from '@/lib/utils';

/*
 * The logo is one line folded into a hexagon: a gray S and a blue G. The home
 * page unfolds it into a path, blue while SourceGuide leads and gray after
 * that. The slope is the logo's, 1 down for 2 across, with softened bends.
 */

type Size = { width: number; shift: number; bend: number; className: string };
const PHONE: Size = { width: 6, shift: 30, bend: 8, className: 'lg:hidden' };
const DESKTOP: Size = { width: 10, shift: 64, bend: 14, className: 'hidden lg:block' };

/** The blue line moves to the right and hands over to the gray one. */
function Fold({ width, shift, bend, className }: Size) {
  const from = width / 2;
  const to = from + shift;
  // Where the slanted part would meet the two straight ones, without bends.
  const top = bend;
  const bottom = top + shift / 2;
  const height = bottom + bend * 2 + width;
  const [dx, dy] = [bend * 0.9, bend * 0.45];
  return (
    <svg
      width={to + from}
      height={height}
      fill="none"
      strokeWidth={width}
      aria-hidden
      className={className}
    >
      <path
        className="stroke-route"
        d={`M${to - dx} ${bottom - dy}Q${to} ${bottom} ${to} ${bottom + bend}V${height}`}
      />
      <path
        className="stroke-brand"
        strokeLinecap="round"
        d={`M${from} 0Q${from} ${top} ${from + dx} ${top + dy}L${to - dx} ${bottom - dy}`}
      />
    </svg>
  );
}

export function RouteFold({ className }: { className?: string }) {
  return (
    <div className={cn('-ml-[15px] lg:ml-[5px]', className)}>
      <Fold {...PHONE} />
      <Fold {...DESKTOP} />
    </div>
  );
}

/** A stop on the gray line, or the blue one it ends at. */
export function RouteStop({ last = false }: { last?: boolean }) {
  return (
    <Mark
      fill={last ? 'full' : 'none'}
      className={cn(
        'absolute left-1.5 top-0.5 h-6 w-6 lg:left-[3.625rem] lg:h-8 lg:w-8',
        !last && 'fill-background text-route'
      )}
    />
  );
}
