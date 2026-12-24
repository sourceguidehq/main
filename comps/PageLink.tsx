'use client';
import { useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import LoadingBar from '@/comps/LoadingBar';
import { opensElsewhere } from '@/lib/utils';

/** A step through the results. On a slow connection it shows that it was heard. */
export default function PageLink({ href, children }: { href: string; children: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <>
      {pending ? <LoadingBar /> : null}
      <Button asChild variant="secondary">
        <Link
          href={href}
          prefetch={false}
          onClick={(event) => {
            if (opensElsewhere(event)) return;
            event.preventDefault();
            startTransition(() => router.push(href));
          }}
        >
          {children}
        </Link>
      </Button>
    </>
  );
}
