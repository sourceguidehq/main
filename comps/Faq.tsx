'use client';
import Link from 'next/link';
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
      (
      <>
        Yes. The{' '}
        <Link href="/organizations" className="inline-link">
          organizations page
        </Link>{' '}
        follows Google’s official list. The issues page covers the ones that work on GitHub; for the
        others, use their project ideas and website links.
      </>
    ),
  },
  {
    question: 'How does it find beginner-friendly issues?',
    answer:
      'We search GitHub for open issues that the organizations have labelled “good first issue”. Results refresh about once an hour.',
  },
  {
    question: 'How is “Best to start with” ordered?',
    answer:
      'Recently active issues come first, favouring ones opened by maintainers, with a clear description and not too long a discussion, in projects that recently finished beginner issues. Projects are mixed so one doesn’t fill the list. It is an automatic estimate, so read the issue and ask in a comment before you start.',
  },
  {
    question: 'Why can’t I find a particular issue?',
    answer:
      'Issues that are assigned or already have a pull request are hidden unless you tick “Include issues someone is already working on”. The list also only has open issues labelled “good first issue” in the organizations we cover, and a change on GitHub can take about an hour to show.',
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
