import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PageHeader from '@/comps/PageHeader';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="container">
      <PageHeader title="Page not found">
        This page doesn’t exist or has moved. The issues list is a good place to pick up again.
      </PageHeader>
      <Button asChild>
        <Link href="/issues">Browse issues</Link>
      </Button>
    </div>
  );
}
