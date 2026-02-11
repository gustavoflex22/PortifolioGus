"use client";

import { Mail } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { useLanguage } from "@/lib/language-context";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="px-6 py-24" aria-label="Contact">
      <div className="mx-auto max-w-xl text-center">
        <SectionHeading number={t.contact.number} title={t.contact.title} />

        <p className="mb-8 leading-relaxed text-muted-foreground">
          {t.contact.description}
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="mailto:gugafelex@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-primary px-8 py-3 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Mail size={16} />
            {t.contact.sayHello}
          </a>
          <a
            href="https://www.linkedin.com/in/gustavofelex"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-border px-8 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {t.contact.connectLinkedIn}
          </a>
        </div>

        <div className="mt-8 space-y-1 font-mono text-xs text-muted-foreground">
          <p>gugafelex@gmail.com</p>
          <p>+55 (11) 97698-3729</p>
          <p>{"São Paulo, SP — Brazil"}</p>
        </div>
      </div>
    </section>
  );
}
