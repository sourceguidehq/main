import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms and conditions' };

export default function TermsAndConditions() {
  return (
    <div className="container max-w-3xl py-12 sm:py-16">
      <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
        Terms and Conditions
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        Please read these terms and conditions carefully before using our website.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Acceptance of Terms</h2>
      <p className="leading-relaxed text-muted-foreground">
        By accessing or using our website, you agree to be bound by these terms and conditions. If you do not agree with any part of these terms, you may not use our website.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Use of Website</h2>
      <p className="leading-relaxed text-muted-foreground">
        Our website is intended for general informational purposes. You may use our website for lawful purposes only and must not engage in any activity that disrupts the proper functioning of the site.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Intellectual Property</h2>
      <p className="leading-relaxed text-muted-foreground">
        The content on our website, including text, graphics, logos, and images, is the intellectual property of SourceGuide. You may not use, reproduce, or distribute the content without our express written permission.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Links to Other Websites</h2>
      <p className="leading-relaxed text-muted-foreground">
        Our website may contain links to third-party websites. We are not responsible for the content or practices of these sites. You access third-party websites at your own risk.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Termination</h2>
      <p className="leading-relaxed text-muted-foreground">
        We reserve the right to terminate or suspend your access to our website for any reason, without notice. All provisions of these terms that by their nature should survive termination will survive termination, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Changes to Terms</h2>
      <p className="leading-relaxed text-muted-foreground">
        We may update these terms and conditions from time to time. Any changes will be reflected on this page. It is your responsibility to review these terms periodically for changes.
      </p>

      <h2 className="mb-2 mt-10 text-xl font-semibold">Contact Us</h2>
      <p className="leading-relaxed text-muted-foreground">
        If you have any questions or concerns about our terms and conditions, please contact us at{' '}
        <a href="mailto:ragesh@duck.com" className="inline-link">
          ragesh@duck.com
        </a>.
      </p>
    </div>
  );
}
