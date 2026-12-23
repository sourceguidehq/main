import type { Metadata } from 'next';
import PageHeader from '@/comps/PageHeader';

export const metadata: Metadata = { title: 'Privacy policy' };

export default function PrivacyPolicy() {
  return (
    <div className="container">
      <PageHeader title="Privacy policy" stacked>
        Your privacy is important to us. This privacy policy explains how we handle user information when you visit our website.
      </PageHeader>

      <div className="legal">
        <h2>Information we don’t collect</h2>
        <p>
          We want to assure you that we do not collect any personal information from users visiting our website. You can explore our site anonymously without providing any identifiable details.
        </p>

        <h2>How we use your information</h2>
        <p>
          Since we don’t collect any user information, there is no usage of such information. Your privacy is of utmost importance to us, and you can navigate our site without concerns about your personal data being used for any purposes.
        </p>

        <h2>Cookies</h2>
        <p>
          Our website may use cookies for essential functions, such as remembering your preferences. Cookies are small text files stored on your device, and they are not used to track or identify users. You have the option to manage or disable cookies in your browser settings.
        </p>

        <h2>Third-party links</h2>
        <p>
          Our website may contain links to third-party websites. Please note that we are not responsible for the privacy practices of such sites. We encourage you to read the privacy policies of each website you visit to understand how they collect, use, and safeguard your information.
        </p>

        <h2>Policy changes</h2>
        <p>
          We may update our privacy policy from time to time to reflect changes in our practices. Any changes will be reflected on this page. It is your responsibility to review this privacy policy periodically to stay informed about how we are protecting your information.
        </p>

        <h2>Contact us</h2>
        <p>
          If you have any questions or concerns about our privacy policy, please feel free to contact us at{' '}
          <a href="mailto:ragesh@duck.com" className="inline-link">
            ragesh@duck.com
          </a>.
          We are committed to addressing any inquiries related to your privacy and data security.
        </p>

        <h2>Data security</h2>
        <p>
          We take the security of your data seriously. While we don’t collect personal information, we employ measures to protect any data that may be collected through cookies or other means. Our security measures include encryption, access controls, and regular security assessments.
        </p>

        <h2>Children’s privacy</h2>
        <p>
          Our website is not directed at individuals under the age of 13. We do not knowingly collect information from children. If you believe that a child has provided us with personal information, please contact us, and we will take steps to delete such information.
        </p>
      </div>
    </div>
  );
}
