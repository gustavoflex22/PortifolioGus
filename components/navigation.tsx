"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Navigation() {
  const { t, locale, toggleLocale } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["about", "skills", "experience", "projects", "contact"];
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-mono text-sm font-bold tracking-wider text-primary transition-colors hover:text-primary/80"
          aria-label="Go to top"
        >
          GF
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex" role="navigation">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group flex items-center gap-1 text-sm transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {/* Language Toggle */}
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 rounded border border-border px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label={
              locale === "en" ? "Switch to Portuguese" : "Mudar para Inglês"
            }
          >
            <Globe size={14} />
            {locale === "en" ? "PT-BR" : "EN"}
          </button>

          <a
            href="/resume"
            className="rounded border border-primary px-4 py-2 font-mono text-xs text-primary transition-colors hover:bg-primary/10"
          >
            {t.nav.resume}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-foreground md:hidden"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-b border-border bg-background/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col items-center gap-6 px-6 py-8">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  toggleLocale();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 rounded border border-border px-6 py-2 font-mono text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Globe size={14} />
                {locale === "en" ? "Português (BR)" : "English"}
              </button>
            </li>
            <li>
              <a
                href="/resume"
                className="rounded border border-primary px-6 py-2 font-mono text-sm text-primary transition-colors hover:bg-primary/10"
              >
                {t.nav.resume}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
