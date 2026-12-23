import type { Metadata } from 'next';
import PageHeader from '@/comps/PageHeader';

export const metadata: Metadata = { title: 'Terms and conditions' };

export default function TermsAndConditions() {
  return (
    <div className="container">
      <PageHeader title="Terms and conditions" stacked>
        Please read these terms and conditions carefully before using our website.
      </PageHeader>

      <div className="legal">
        <h2>Acceptance of terms</h2>
        <p>
          By accessing or using our website, you agree to be bound by these terms and conditions. If you do not agree with any part of these terms, you may not use our website.
        </p>

        <h2>Use of website</h2>
        <p>
          Our website is intended for general informational purposes. You may use our website for lawful purposes only and must not engage in any activity that disrupts the proper functioning of the site.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The content on our website, including text, graphics, logos, and images, is the intellectual property of SourceGuide. You may not use, reproduce, or distribute the content without our express written permission.
        </p>

        <h2>Links to other websites</h2>
        <p>
          Our website may contain links to third-party websites. We are not responsible for the content or practices of these sites. You access third-party websites at your own risk.
        </p>

        <h2>Termination</h2>
        <p>
          We reserve the right to terminate or suspend your access to our website for any reason, without notice. All provisions of these terms that by their nature should survive termination will survive termination, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
        </p>

        <h2>Changes to terms</h2>
        <p>
          We may update these terms and conditions from time to time. Any changes will be reflected on this page. It is your responsibility to review these terms periodically for changes.
        </p>

        <h2>Contact us</h2>
        <p>
          If you have any questions or concerns about our terms and conditions, please contact us at{' '}
          <a href="mailto:ragesh@duck.com" className="inline-link">
            ragesh@duck.com
          </a>.
        </p>
      </div>
    </div>
  );
}
