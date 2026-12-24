'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const links = [
  { name: 'Issues', href: '/issues' },
  { name: 'Organizations', href: '/organizations' },
  { name: 'Programs', href: '/programs' },
  { name: 'About', href: '/about' },
  { name: 'Join us', href: '/join' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const renderLinks = (className: string) =>
    links.map((link) => {
      const active = pathname === link.href;
      return (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={active ? 'page' : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              'block rounded-full font-medium transition-colors hover:text-foreground',
              active ? 'bg-muted text-foreground' : 'text-muted-foreground',
              className
            )}
          >
            {link.name}
          </Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex h-11 items-center gap-2.5 text-xl font-semibold tracking-tight">
          <Image src="/favicon.svg" alt="" width={30} height={30} priority />
          SourceGuide
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="-mr-4 flex gap-1">
            {renderLinks('flex h-10 items-center px-4 text-[0.9375rem]')}
          </ul>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-mr-3 md:hidden" aria-label="Open menu">
              <Menu className="!h-5 !w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent aria-describedby={undefined} className="overflow-y-auto">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Main">
              <ul className="mt-12 space-y-1 text-xl">{renderLinks('-mx-1 px-5 py-3')}</ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
