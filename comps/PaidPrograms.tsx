import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Mark from '@/comps/Mark';
import programs from '@/public/programs.json';

const count = (stipend: string) => programs.filter((p) => p.stipend === stipend).length;
const paid = count('Yes');
const varies = count('Varies');

/** The best reason to keep going, so it has a background of its own. */
export default function PaidPrograms() {
  return (
    <section aria-labelledby="programs" className="mt-8 bg-brand/10">
      <div className="container grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 id="programs" className="title">
            {paid} of {programs.length} programs are paid
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg text-muted-foreground">
            Google Summer of Code, Outreachy and the MLH Fellowship are three of them. Pay can
            be a stipend, a salary or prize money.
          </p>
          <Button asChild variant="outline" className="mt-7">
            <Link href="/programs">See programs</Link>
          </Button>
        </div>
        <div className="max-w-sm lg:ml-14">
          {/* One mark per program, as on the programs page. */}
          <div aria-hidden className="grid grid-cols-7 gap-3 sm:gap-4">
            {programs.map((program, i) => (
              <Mark
                key={program.name}
                fill={i < paid ? 'full' : i < paid + varies ? 'half' : 'none'}
                className="h-auto w-full"
              />
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-medium">
            {(
              [
                ['full', paid, 'paid'],
                ['half', varies, 'varies'],
                ['none', count('No'), 'unpaid'],
              ] as const
            ).map(([fill, total, label]) => (
              <li key={label} className="flex items-center gap-2">
                <Mark fill={fill} />
                {total} {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
