"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="px-6 pb-8 pt-16" role="contentinfo">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6">
        {/* Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/gustavoflex22"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/gustavofelex"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:gugafelex@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Credit */}
        <p className="font-mono text-xs text-muted-foreground">
          {t.footer.builtBy}
        </p>
      </div>
    </footer>
  );
}
