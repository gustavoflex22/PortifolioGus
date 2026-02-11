interface SectionHeadingProps {
  number: string;
  title: string;
}

export function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-center gap-3">
      <span className="font-mono text-lg text-primary">{number}.</span>
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="ml-4 h-px flex-1 bg-border" aria-hidden="true" />
    </div>
  );
}
