import type { Metadata } from 'next';
import { DiscordLogoIcon, GitHubLogoIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/button';
import PageHeader from '@/comps/PageHeader';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Join us',
  description: 'Contribute to SourceGuide, join the community on Discord, or support the project.',
};

export default function JoinUsPage() {
  return (
    <div className="container">
      <PageHeader title="Join the SourceGuide community">
        SourceGuide is built by its contributors. Bring your skills and ideas, whether that’s code,
        design, or a program we should list.
      </PageHeader>
      <div className="flex flex-wrap gap-3 pb-14">
        <Button asChild>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            <GitHubLogoIcon aria-hidden />
            Contribute on GitHub
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={site.discord} target="_blank" rel="noopener noreferrer">
            <DiscordLogoIcon aria-hidden />
            Join our Discord
          </a>
        </Button>
      </div>
      <section className="border-t py-14">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Support us</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">
          Donations help us improve the site and keep it free for everyone who wants to get into
          open source.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <a href={site.donate} target="_blank" rel="noopener noreferrer">
            Donate
          </a>
        </Button>
      </section>
    </div>
  );
}
