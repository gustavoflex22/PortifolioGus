"use client";

import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Hero() {
  const { t } = useLanguage();
  const d = t.hero.description;

  return (
    <section
      className="flex min-h-screen items-center justify-center px-6 pt-20"
      aria-label="Introduction"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 md:flex-row md:items-center md:gap-16">
        {/* Text Content */}
        <div className="flex-1 space-y-6">
          <p className="font-mono text-sm text-primary">{t.hero.greeting}</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-balance">{t.hero.name}</span>
          </h1>
          <h2 className="text-2xl font-bold text-muted-foreground sm:text-3xl lg:text-4xl">
            <span className="text-balance">{t.hero.tagline}</span>
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            {d[0]}
            <span className="text-foreground">{d[1]}</span>
            {d[2]}
            <span className="text-foreground">{d[3]}</span>
            {d[4]}
            <span className="text-foreground">{d[5]}</span>
            {d[6]}
            <span className="text-foreground">{d[7]}</span>
            {d[8]}
            <span className="text-foreground">{d[9]}</span>
            {d[10]}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-2">
            <a
              href="https://github.com/gustavoflex22"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="GitHub profile"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/gustavofelex"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:gugafelex@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Send email"
            >
              <Mail size={22} />
            </a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4 pt-4">
            <a
              href="#projects"
              className="rounded bg-primary px-6 py-3 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t.hero.viewWork}
            </a>
            <a
              href="#contact"
              className="rounded border border-border px-6 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t.hero.getInTouch}
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="relative flex-shrink-0">
          <div className="group relative">
            <div className="relative h-64 w-64 overflow-hidden rounded-lg sm:h-72 sm:w-72">
              <Image
                src="/images/gustavo.png"
                alt="Gustavo Felex - Software Engineer"
                fill
                sizes="(max-width: 640px) 256px, 288px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
            </div>
            <div className="absolute -inset-1 -z-10 rounded-lg border border-primary/40 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
