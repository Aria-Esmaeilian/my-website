"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, Sun, Moon, Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const navigation = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "services", href: "#services" },
  { key: "contact", href: "#contact" },
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const { language, setLanguage, t } = useLanguage();

  function toggleTheme() {
    setDarkMode((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }

  function toggleLanguage() {
    setLanguage(language === "en" ? "fa" : "en");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="/"
          aria-label="Home"
          className="text-3xl font-extrabold tracking-tighter"
        >
          AE<span className="text-primary">.</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              {t.navigation[item.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Change language"
            className="rounded-full border border-border p-2.5 transition-colors hover:bg-surface"
          >
            <Languages size={18} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Change theme"
            className="rounded-full border border-border p-2.5 transition-colors hover:bg-surface"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            {t.navigation.letsTalk}
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Change language"
            className="rounded-full border border-border p-2.5"
          >
            <Languages size={18} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Change theme"
            className="rounded-full border border-border p-2.5"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-full border border-border p-2.5"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium transition-colors hover:text-primary"
              >
                {t.navigation[item.key]}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 font-semibold text-background"
            >
              {t.navigation.letsTalk}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
