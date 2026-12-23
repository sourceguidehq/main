import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="container grid items-center gap-12 pt-12 sm:pt-16 lg:grid-cols-2">
      <div>
        <h1 className="-ml-[0.035em] text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
          Page not found
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">
          This page doesn’t exist or has moved. The issues list is a good place to pick up again.
        </p>
        <Button asChild className="mt-8">
          <Link href="/issues">Browse issues</Link>
        </Button>
      </div>
      {/* The logo, with its line broken: the guide has come away from the source. */}
      <svg viewBox="0 0 184 172" aria-hidden className="w-full max-w-[15rem] lg:max-w-xs lg:justify-self-end">
        <path
          className="fill-route"
          d="M20.2006 58.5642V47.607L74.7851 20.0252L130.659 47.607L149.14 38.539L74.7851 0L0 38.539V68.3879L49.8567 93.3249V118.64L20.2006 103.526V88.4131L0 78.2116V114.106L70.4871 150V83.5012L20.2006 58.5642Z"
        />
        <path
          className="fill-brand"
          transform="translate(34 22)"
          d="M99.7135 42.6952L80.8023 34.0051L79.9427 150L150 114.484V47.6071L110.458 68.3879V89.1688L129.37 79.3451L129.799 103.904L100.573 118.64L99.7135 42.6952Z"
        />
      </svg>
    </div>
  );
}
