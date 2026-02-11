"use client";

import { SectionHeading } from "./section-heading";
import { useLanguage } from "@/lib/language-context";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="px-6 py-24" aria-label="Skills">
      <div className="mx-auto max-w-3xl">
        <SectionHeading number={t.skills.number} title={t.skills.title} />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.categories.map((category) => (
            <div key={category.title} className="space-y-3">
              <h3 className="font-mono text-sm font-medium text-primary">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-xs text-primary" aria-hidden="true">
                      {">>"}
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
