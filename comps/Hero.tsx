import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <div>
      <h1 className="text-[2.75rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
        Find your first open source issue
      </h1>
      <p className="mt-6 max-w-[46ch] text-lg text-muted-foreground">
        SourceGuide collects beginner-friendly issues from Google Summer of Code organizations, and
        the programs, internships and fellowships that support new contributors.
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
