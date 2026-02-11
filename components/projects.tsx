"use client";

import { ExternalLink, Github, Folder } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { useLanguage } from "@/lib/language-context";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="px-6 py-24" aria-label="Projects">
      <div className="mx-auto max-w-3xl">
        <SectionHeading number={t.projects.number} title={t.projects.title} />

        {/* Featured Projects */}
        <div className="space-y-24">
          {t.projects.featured.map((project, i) => (
            <div
              key={project.title}
              className={`flex flex-col gap-6 ${
                i % 2 === 1 ? "md:items-end md:text-right" : ""
              }`}
            >
              <div className="space-y-2">
                <p className="font-mono text-sm text-primary">
                  {t.projects.featuredLabel} — {project.period}
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>

              <div className="rounded-lg bg-card p-6 shadow-lg">
                <p className="leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              <ul
                className={`flex flex-wrap gap-3 font-mono text-xs text-muted-foreground ${
                  i % 2 === 1 ? "md:justify-end" : ""
                }`}
              >
                {project.tech.map((techItem) => (
                  <li key={techItem}>{techItem}</li>
                ))}
              </ul>

              {"github" in project && project.github && (
                <div
                  className={`flex items-center gap-3 ${
                    i % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  <a
                    href={project.github as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={18} />
                    <span>View on GitHub</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="mt-24">
          <h3 className="mb-10 text-center text-xl font-bold text-foreground">
            {t.projects.otherTitle}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.projects.other.map((project) => (
              <div
                key={project.title}
                className="group flex flex-col rounded-lg bg-card p-6 transition-transform hover:-translate-y-1"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Folder
                    size={40}
                    className="text-primary"
                    strokeWidth={1}
                  />
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-primary"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-primary"
                        aria-label={`Open ${project.title}`}
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <h4 className="mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h4>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                  {project.tech.map((techItem) => (
                    <li key={techItem}>{techItem}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
