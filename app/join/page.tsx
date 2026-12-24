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
      <ul className="grid gap-4 lg:grid-cols-3">
        {ways.map(({ title, text, href, label, Icon }, i) => (
          <li key={title} className="card flex flex-col items-start p-7">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
            <p className="mb-7 mt-3 max-w-[50ch] text-muted-foreground">{text}</p>
            <Button asChild variant={i === 0 ? 'default' : 'secondary'} className="mt-auto">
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
