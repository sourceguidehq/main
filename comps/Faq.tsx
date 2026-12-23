'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { site } from '@/lib/site';

const questions: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'How can I contribute to SourceGuide?',
    answer: (
      <>
        Visit our{' '}
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-link">
          GitHub
        </a>{' '}
        to get started. We welcome contributions from developers, designers, and enthusiasts.
      </>
    ),
  },
  {
    question: 'Is SourceGuide only for experienced developers?',
    answer:
      'No, SourceGuide is for everyone, regardless of experience level. We list projects with beginner-friendly issues, which makes it a good place to start if you’re new to open source.',
  },
  {
    question: 'Are all GSoC organizations included here?',
    answer:
      'We include organizations that have participated in GSoC over the last 5 years consistently.',
  },
  {
    question: 'How does it find beginner-friendly issues?',
    answer:
      'We search GitHub for open issues that each organization has labelled “good first issue”. The list refreshes about once an hour.',
  },
  {
    question: 'What does the language next to an issue mean?',
    answer:
      'It’s the main language of the organization, not of that specific repository. Check the repository before you start.',
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq" className="grid gap-6 border-t py-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 id="faq" className="text-2xl font-semibold tracking-tight">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="-mt-5">
        {questions.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="text-lg">{question}</AccordionTrigger>
            <AccordionContent className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
