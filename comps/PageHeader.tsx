export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="max-w-3xl pb-10 pt-12 sm:pt-16">
      <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{children}</p>
    </header>
  );
}
