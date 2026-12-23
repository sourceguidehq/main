import type { Metadata } from 'next';
import Faq from '@/comps/Faq';
import PageHeader from '@/comps/PageHeader';

export const metadata: Metadata = {
  title: 'About',
  description: 'What SourceGuide is, who started it, and answers to common questions.',
};

export default function About() {
  return (
    <div className="container">
      <PageHeader title="SourceGuide empowers and connects open source enthusiasts worldwide">
        We strive to create a dynamic platform that serves as a central hub for discovering,
        contributing to, and collaborating on innovative open source projects.
      </PageHeader>

      <div className="grid gap-12 border-t py-14 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Our vision</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We envision a future where SourceGuide becomes the go-to destination for developers,
            mentors, and contributors seeking meaningful opportunities and resources in the open
            source realm. We aim to foster a culture of knowledge sharing, skill enhancement, and
            community building, ultimately contributing to the advancement of the global open source
            ecosystem.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">How it started</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            SourceGuide was initiated in 2023 to establish a collaborative repository of open source
            projects, internships, and mentorship opportunities. It was founded by{' '}
            <a href="https://github.com/ezhillragesh" target="_blank" rel="noopener noreferrer" className="inline-link">
              Ezhill Ragesh
            </a>{' '}
            and{' '}
            <a href="https://github.com/ashura-code" target="_blank" rel="noopener noreferrer" className="inline-link">
              Adhitya Nantish
            </a>
            , and provides a curated space where people from diverse backgrounds can share,
            contribute to, and explore open source initiatives.
          </p>
        </section>
      </div>

      <Faq />
    </div>
  );
}
