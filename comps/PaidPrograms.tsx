import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Mark from '@/comps/Mark';
import programs from '@/public/programs.json';

const count = (stipend: string) => programs.filter((p) => p.stipend === stipend).length;
const paid = count('Yes');
const varies = count('Varies');

/** The best reason to keep going, so it gets a panel of its own. */
export default function PaidPrograms() {
  return (
    <section aria-labelledby="programs" className="container pt-20 sm:pt-28">
      <div className="grid items-center gap-10 rounded-[2rem] bg-brand/10 px-6 py-12 sm:p-14 lg:grid-cols-2 lg:gap-12 lg:p-16">
        <div>
          <h2 id="programs" className="title">
            {paid} of {programs.length} programs are paid
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg text-muted-foreground">
            Google Summer of Code, Outreachy and the MLH Fellowship are three of them. Pay can
            be a stipend, a salary or prize money.
          </p>
          <Button asChild variant="secondary" className="mt-7 bg-card hover:bg-card/60 dark:bg-foreground/10 dark:hover:bg-foreground/15">
            <Link href="/programs">See programs</Link>
          </Button>
        </div>
        <div className="max-w-sm lg:ml-auto lg:w-full">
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
