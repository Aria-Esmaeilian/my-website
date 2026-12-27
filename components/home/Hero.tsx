"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Aria-Esmaeilian",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.28-2.6 5.22-5.08 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.1 18.9H5.15V9.4H8.1v9.5ZM6.63 8.1a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.27 10.8h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.68V9.4h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 2.99 0 3.55 1.97 3.55 4.53v5.21Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-8 overflow-x-clip px-6 py-10 lg:grid-cols-2 lg:gap-10 lg:px-10"
    >
      <div className="relative z-10 animate-fade-up">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#A8F0D0]" />
          <span className="text-xs font-semibold text-muted">
            {t.hero.availability}
          </span>
        </div>

        <p className="mb-3 text-sm font-bold tracking-wide text-primary">
          {t.hero.role}
        </p>

        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
          {t.hero.title}{" "}
          <span className="text-primary">{t.hero.highlight}</span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
          {t.hero.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
          >
            {t.hero.explore}
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border border-border px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:border-primary hover:text-primary"
          >
            {t.hero.contact}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-9 flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <a
          href="#services"
          className="mt-12 inline-flex items-center gap-3 text-xs font-semibold text-muted transition-colors hover:text-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border">
            ↓
          </span>
          {t.hero.tagline}
        </a>
      </div>

      <div className="relative mx-auto mt-2 h-[340px] w-full max-w-[340px] sm:mt-0 sm:h-[560px] sm:max-w-[480px] lg:h-[650px] lg:max-w-[570px]">
        <Image
          src="/images/aria-portrait-new2.png"
          alt="Aria Esmaeilian"
          width={1536}
          height={1024}
          priority
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 75vw, 75vw"
          className="absolute left-1/2 top-1/2 h-auto w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[115%] lg:left-auto lg:right-0 lg:w-[150%] lg:translate-x-0"
        />
      </div>
    </section>
  );
}
