import Image from 'next/image';
import Link from 'next/link';
import {
  DiscordLogoIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from '@radix-ui/react-icons';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const pages = [
  { name: 'Issues', href: '/issues' },
  { name: 'Organizations', href: '/organizations' },
  { name: 'Programs', href: '/programs' },
  { name: 'About', href: '/about' },
  { name: 'Join us', href: '/join' },
];

const social = [
  { name: 'GitHub', href: site.github, Icon: GitHubLogoIcon },
  { name: 'Discord', href: site.discord, Icon: DiscordLogoIcon },
  { name: 'LinkedIn', href: site.linkedin, Icon: LinkedInLogoIcon },
  { name: 'Twitter', href: site.twitter, Icon: TwitterLogoIcon },
];

// Two columns on phones, two lines from there on.
const listClass = 'flex flex-col gap-x-6 sm:flex-row';
const linkClass =
  'inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] text-muted-foreground transition-colors hover:text-link sm:min-h-[2.25rem]';

export default function Footer() {
  return (
    <footer className="mt-24 bg-muted">
      <div className="container flex flex-col gap-x-12 gap-y-4 pb-6 pt-10 lg:flex-row lg:justify-between">
        <Link href="/" className="flex h-11 items-center gap-2.5 self-start text-xl font-semibold tracking-tight">
          <Image src="/favicon.svg" alt="" width={30} height={30} />
          SourceGuide
        </Link>
        <div className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-col lg:items-end">
          <nav aria-label="Explore">
            <ul className={listClass}>
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={cn(linkClass, 'font-medium text-foreground')}>
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Connect">
            <ul className={listClass}>
              {social.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Icon aria-hidden />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="container flex flex-wrap items-center gap-x-6 pb-6 text-sm">
        <p className="py-2 text-muted-foreground max-sm:w-full sm:mr-auto">
          © 2023–{new Date().getFullYear()} SourceGuide
        </p>
        <Link href="/privacy" className={linkClass}>
          Privacy policy
        </Link>
        <Link href="/terms" className={linkClass}>
          Terms and conditions
        </Link>
        <a href={site.donate} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Donate
        </a>
      </div>
    </footer>
  );
}
