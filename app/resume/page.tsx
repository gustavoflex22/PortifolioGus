"use client";

import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const pdfs = {
  pt: {
    label: "Português",
    file: "/resume/curriculo-pt.pdf",
    downloadName: "Curriculo-Gustavo-Felex-PT.pdf",
  },
  en: {
    label: "English",
    file: "/resume/curriculo-en.pdf",
    downloadName: "Curriculo-Gustavo-Felex-EN.pdf",
  },
} as const;

type ResumeLang = keyof typeof pdfs;

export default function ResumePage() {
  const [currentLang, setCurrentLang] = useState<ResumeLang>("pt");
  const activeResume = pdfs[currentLang];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex gap-2 rounded border border-border bg-muted px-1.5 py-0.5 text-xs font-mono">
              {Object.entries(pdfs).map(([lang, resume]) => {
                const key = lang as ResumeLang;
                const isActive = key === currentLang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setCurrentLang(key)}
                    className={`rounded px-3 py-1 transition ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {resume.label}
                  </button>
                );
              })}
            </div>

            <a
              href={activeResume.file}
              download={activeResume.downloadName}
              className="flex items-center gap-2 rounded border border-primary px-4 py-2 font-mono text-xs text-primary transition-colors hover:bg-primary/10"
            >
              <Download size={14} />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      {/* PDF Viewer */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Viewing {activeResume.label} resume
        </p>

        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <iframe
            src={activeResume.file}
            title={`Gustavo Felex - Resume (${activeResume.label})`}
            className="h-[85vh] w-full"
            style={{ border: "none" }}
          />
        </div>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          {"If the browser can't render PDFs, "}
          <a
            href={activeResume.file}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            open it directly
          </a>
          {" or "}
          <a
            href={activeResume.file}
            download={activeResume.downloadName}
            className="text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            download it
          </a>
          .
        </p>
      </main>
    </div>
  );
}
