import Image from 'next/image';
import Link from 'next/link';
import {
  DiscordLogoIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from '@radix-ui/react-icons';
import { site } from '@/lib/site';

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

const linkClass =
  'inline-flex min-h-[2.75rem] items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground sm:min-h-[2.25rem]';

export default function Footer() {
  return (
    <footer className="mt-24 border-t text-sm">
      <div className="container grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1fr_auto_auto] md:gap-x-20">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="-my-2 inline-flex items-center gap-2.5 py-2 text-lg font-semibold tracking-tight">
            <Image src="/favicon.svg" alt="" width={30} height={30} />
            SourceGuide
          </Link>
          <p className="mt-2 text-muted-foreground">Open source for all</p>
        </div>
        <nav aria-label="Explore">
          <h2 className="mb-2 font-medium">Explore</h2>
          <ul>
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className={linkClass}>
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Connect">
          <h2 className="mb-2 font-medium">Connect</h2>
          <ul>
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
      <div className="container flex flex-wrap items-center gap-x-6 pb-8">
        <p className="mr-auto py-2 text-muted-foreground">© 2023–{new Date().getFullYear()} SourceGuide</p>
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
