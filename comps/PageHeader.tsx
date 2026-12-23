import { cn } from '@/lib/utils';

type Props = {
  title: string;
  children: React.ReactNode;
  /** Keeps the intro under the title, for pages that are one column of text. */
  stacked?: boolean;
};

export default function PageHeader({ title, children, stacked = false }: Props) {
  return (
    <header
      className={cn('grid gap-x-12 gap-y-4 pb-10 pt-12 sm:pt-16', !stacked && 'lg:grid-cols-[1.35fr_1fr]')}
    >
      <h1 className="-ml-[0.035em] text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h1>
      <p className={cn('max-w-[60ch] text-lg text-muted-foreground', !stacked && 'lg:pt-2')}>{children}</p>
    </header>
  );
}
