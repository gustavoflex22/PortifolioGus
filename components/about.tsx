"use client";

import { SectionHeading } from "./section-heading";
import { useLanguage } from "@/lib/language-context";

function RichParagraph({ parts }: { parts: readonly string[] }) {
  return (
    <p>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-foreground">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="px-6 py-24" aria-label="About me">
      <div className="mx-auto max-w-3xl">
        <SectionHeading number={t.about.number} title={t.about.title} />

        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <RichParagraph parts={t.about.p1} />
          <RichParagraph parts={t.about.p2} />
          <RichParagraph parts={t.about.p3} />
          <RichParagraph parts={t.about.p4} />
        </div>
      </div>
    </section>
  );
}
