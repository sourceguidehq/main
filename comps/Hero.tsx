import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <div>
      <h1 className="-ml-[0.035em] text-[3rem] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[clamp(3.75rem,6.25vw,5rem)]">
        Find your first open source issue
      </h1>
      <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground sm:text-xl">
        An issue is a bug or a task that a project wants help with. SourceGuide collects
        beginner-friendly ones from Google Summer of Code organizations, plus paid and unpaid
        programs for new contributors.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/issues">Browse issues</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/programs">See programs</Link>
        </Button>
      </div>
    </div>
  );
}
