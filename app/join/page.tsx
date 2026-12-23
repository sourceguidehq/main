import type { Metadata } from 'next';
import { DiscordLogoIcon, GitHubLogoIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/button';
import PageHeader from '@/comps/PageHeader';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Join us',
  description: 'Contribute to SourceGuide, join the community on Discord, or support the project.',
};

const ways = [
  {
    title: 'Work on the site',
    text: 'Fix something, improve the design, or add a program we should list. The contributing guide in the repository shows how to send a change.',
    href: site.github,
    label: 'Contribute on GitHub',
    Icon: GitHubLogoIcon,
  },
  {
    title: 'Talk to us',
    text: 'Ask for help, share an idea, or meet the other contributors.',
    href: site.discord,
    label: 'Join our Discord',
    Icon: DiscordLogoIcon,
  },
  {
    title: 'Chip in',
    text: 'Donations help us improve the site and keep it free for everyone who wants to get into open source.',
    href: site.donate,
    label: 'Donate',
  },
];

export default function JoinUsPage() {
  return (
    <div className="container">
      <PageHeader title="Join the SourceGuide community">
        SourceGuide is built by its contributors. If you’re looking for a first project, this site
        can be one.
      </PageHeader>
      <ul>
        {ways.map(({ title, text, href, label, Icon }, i) => (
          <li
            key={title}
            className="grid gap-x-12 gap-y-4 border-t py-10 lg:grid-cols-[1fr_1.35fr_16rem] lg:items-start"
          >
            <h2 className="heading">{title}</h2>
            <p className="max-w-[50ch] text-lg text-muted-foreground">{text}</p>
            <Button asChild variant={i === 0 ? 'default' : 'outline'} className="mt-2 justify-self-start lg:mt-0 lg:justify-self-end">
              <a href={href} target="_blank" rel="noopener noreferrer">
                {Icon ? <Icon aria-hidden /> : null}
                {label}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
