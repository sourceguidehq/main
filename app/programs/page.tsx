import type { Metadata } from 'next';
import PageHeader from '@/comps/PageHeader';
import Programs from '@/comps/Programs';
import programs from '@/public/programs.json';

export const metadata: Metadata = {
  title: 'Open source programs',
  description: 'Fellowships, internships and mentorships in open source, paid and unpaid.',
};

export default function ProgramsPage() {
  return (
    <div className="container">
      <PageHeader title="Open source programs">
        Fellowships, internships and mentorships that help you contribute to open source. Pay, dates
        and eligibility change, so check the program’s own site before you apply.
      </PageHeader>
      <Programs programs={programs} />
    </div>
  );
}
