"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

const navigation = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "services", href: "#services" },
  { key: "contact", href: "#contact" },
] as const;

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="footer" className="border-t border-border px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a
              href="/"
              className="text-3xl font-extrabold tracking-tighter"
              aria-label="Home"
            >
              AE<span className="text-primary">.</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold">{t.footer.navigation}</h3>

            <nav className="flex flex-col items-start gap-3">
              {navigation.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {t.navigation[item.key]}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold">{t.footer.connect}</h3>

            <div className="flex flex-col items-start gap-3">
              <a
                href="https://github.com/Aria-Esmaeilian"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/aria-esmaeilian/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-7 text-sm text-muted sm:flex-row">
          <p>© 2026 Aria Esmaeilian. {t.footer.copyright}</p>

          <a href="#" className="transition-colors hover:text-primary">
            {t.footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
