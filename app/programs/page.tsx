import type { Metadata } from 'next';
import PageHeader from '@/comps/PageHeader';
import Programs from '@/comps/Programs';
import programs from '@/public/programs.json';

export const metadata: Metadata = {
  title: 'Open source programs',
  description:
    'Fellowships, internships and mentorships in open source. Filter by whether they pay a stipend.',
};

export default function ProgramsPage() {
  return (
    <div className="container">
      <PageHeader title="Open source programs">
        Fellowships, internships and mentorships that help you contribute to open source. Dates and
        eligibility change each year, so check the program’s own site before you apply.
      </PageHeader>
      <Programs programs={programs} />
    </div>
  );
}
