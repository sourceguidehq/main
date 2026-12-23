import type { Metadata } from 'next';
import PageHeader from '@/comps/PageHeader';

export const metadata: Metadata = { title: 'Privacy policy' };

function External({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-link">
      {children}
    </a>
  );
}

// Describes what app/layout.tsx loads. Keep the two in step.
export default function PrivacyPolicy() {
  return (
    <div className="container">
      <PageHeader title="Privacy policy" stacked>
        SourceGuide has no accounts and doesn’t ask for your name or email address. We do use two
        analytics services to see how the site is used. Last updated December 23, 2026.
      </PageHeader>

      <div className="legal">
        <h2>What we collect</h2>
        <p>
          Vercel Web Analytics and Google Analytics record visits to our pages. For each visit they
          record:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>the page address, which can include your search words and filters</li>
          <li>the site or link you came from</li>
          <li>the date and time</li>
          <li>your browser, operating system and type of device</li>
          <li>your approximate location, such as your city or country</li>
        </ul>
        <p className="mt-3">
          Google Analytics also records some of what you do on a page, such as scrolling or following
          a link to another site. It gives your browser a random ID, so it can tell that two visits
          came from the same browser.
        </p>

        <h2>How we use it</h2>
        <p>
          We use it to learn which pages are useful and what to improve. We don’t sell it or use it
          to show ads.
        </p>

        <h2>Cookies</h2>
        <p>
          Google Analytics stores cookies whose names start with “_ga”. They hold the random ID and
          can stay in your browser for up to two years. Vercel Web Analytics doesn’t use cookies, and
          we set no others.
        </p>

        <h2>How to opt out</h2>
        <p>
          You can block or delete cookies in your browser settings, use a content blocker, or install
          Google’s{' '}
          <External href="https://tools.google.com/dlpage/gaoptout">
            Analytics opt-out add-on
          </External>
          . The site works the same without them.
        </p>

        <h2>Who else receives data</h2>
        <p>
          Vercel hosts this site, and Vercel and Google process the analytics for us. Read{' '}
          <External href="https://vercel.com/docs/analytics/privacy-policy">
            how Vercel handles analytics data
          </External>{' '}
          and{' '}
          <External href="https://policies.google.com/technologies/partner-sites">
            how Google uses data from sites like ours
          </External>
          . Organization logos load from GitHub and Google, so your browser also sends them your IP
          address, as it does to every site it contacts.
        </p>

        <h2>Links to other sites</h2>
        <p>
          Issues, organizations and programs link to sites we don’t run. Their own privacy policies
          apply there.
        </p>

        <h2>Security</h2>
        <p>
          Pages are sent over an encrypted connection (HTTPS). We don’t keep a database of visitors;
          analytics data is held by Vercel and Google.
        </p>

        <h2>Children’s privacy</h2>
        <p>
          Our website is not directed at individuals under the age of 13. We do not knowingly collect
          personal information from children. If you believe that a child has provided us with
          personal information, please contact us, and we will take steps to delete it.
        </p>

        <h2>Changes to this policy</h2>
        <p>If what we collect changes, we will update this page and the date at the top.</p>

        <h2>Contact us</h2>
        <p>
          Send questions about privacy to{' '}
          <a href="mailto:ragesh@duck.com" className="inline-link">
            ragesh@duck.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
