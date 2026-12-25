export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="pb-9 pt-12 sm:pt-16">
      <h1 className="title">{title}</h1>
      <p className="mt-5 max-w-[62ch] text-balance text-lg text-muted-foreground">{children}</p>
    </header>
  );
}
