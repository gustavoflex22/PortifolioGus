"use client";

import { useState } from "react";
import { SectionHeading } from "./section-heading";
import { useLanguage } from "@/lib/language-context";

export function Experience() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const experiences = t.experience.items;

  return (
    <section id="experience" className="px-6 py-24" aria-label="Experience">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          number={t.experience.number}
          title={t.experience.title}
        />

        {/* Desktop: Tab Layout */}
        <div className="hidden md:flex md:gap-6">
          {/* Tab List */}
          <div
            className="flex flex-shrink-0 flex-col border-l border-border"
            role="tablist"
            aria-label="Experience tabs"
          >
            {experiences.map((exp, i) => (
              <button
                key={`${exp.company}-${exp.role}`}
                onClick={() => setActiveIndex(i)}
                role="tab"
                aria-selected={activeIndex === i}
                aria-controls={`panel-${i}`}
                className={`whitespace-nowrap border-l-2 px-5 py-3 text-left font-mono text-sm transition-colors ${
                  activeIndex === i
                    ? "-ml-px border-primary text-primary"
                    : "-ml-px border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {exp.company}
              </button>
            ))}
          </div>

          {/* Tab Panel */}
          <div
            id={`panel-${activeIndex}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeIndex}`}
            className="min-h-[320px] flex-1"
          >
            <h3 className="text-lg font-medium text-foreground">
              {experiences[activeIndex].role}{" "}
              <span className="text-primary">
                @ {experiences[activeIndex].company}
              </span>
            </h3>
            <p className="mb-4 mt-1 font-mono text-sm text-muted-foreground">
              {experiences[activeIndex].period}
            </p>
            <ul className="space-y-3">
              {experiences[activeIndex].description.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    className="mt-1.5 flex-shrink-0 text-xs text-primary"
                    aria-hidden="true"
                  >
                    {">>"}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {experiences[activeIndex].skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Card Layout */}
        <div className="space-y-4 md:hidden">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="rounded-lg border border-border p-5"
            >
              <h3 className="text-base font-medium text-foreground">
                {exp.role}{" "}
                <span className="text-primary">@ {exp.company}</span>
              </h3>
              <p className="mb-3 mt-1 font-mono text-xs text-muted-foreground">
                {exp.period}
              </p>
              <ul className="space-y-2">
                {exp.description.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      className="mt-1 flex-shrink-0 text-xs text-primary"
                      aria-hidden="true"
                    >
                      {">>"}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
