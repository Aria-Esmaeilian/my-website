"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
];

export default function About() {
  const { language } = useLanguage();

  const content = {
    en: {
      eyebrow: "ABOUT ME",
      title: "Hi, I'm Aria Esmaeilian",
      description:
        "I'm a Frontend Developer focused on building modern, responsive and user-friendly web experiences. I enjoy turning ideas and designs into functional interfaces with clean code and attention to detail.",
      stats: [
        { value: "1+", label: "Year of Learning & Practice" },
        { value: "7.5", label: "IELTS Academic" },
      ],
      skillsTitle: "Technologies I work with",
      button: "Visit My GitHub",
    },
    fa: {
      eyebrow: "درباره من",
      title: "سلام، من آریا اسماعیلیان هستم",
      description:
        "من توسعه‌دهنده فرانت‌اند هستم و روی ساخت رابط‌های کاربری مدرن، واکنش‌گرا و کاربردی تمرکز دارم. به تبدیل ایده‌ها و طرح‌های گرافیکی به تجربه‌های واقعی وب، با کدنویسی تمیز و توجه به جزئیات علاقه‌مندم.",
      stats: [
        { value: "۱+", label: "سال یادگیری و تجربه عملی" },
        { value: "۷.۵", label: "نمره آیلتس آکادمیک" },
      ],
      skillsTitle: "تکنولوژی‌هایی که با آن‌ها کار می‌کنم",
      button: "مشاهده گیت‌هاب من",
    },
  };

  const t = content[language];

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16"
    >
      <div className="grid items-stretch overflow-hidden rounded-3xl border border-border/70 bg-surface md:grid-cols-[0.85fr_1.15fr]">
        <div className="p-3">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl md:min-h-[340px]">
            <Image
              src="/images/about-workspace.png"
              alt="Developer workspace"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-primary" />
            <span className="text-xs font-bold tracking-wider text-primary">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {t.title}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-8 text-muted sm:text-base">
            {t.description}
          </p>

          <div className="mt-6">
            <p className="mb-3 text-xs font-bold text-foreground">
              {t.skillsTitle}
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-y-5">
            {t.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`min-w-[45%] ${
                  index !== 0 ? "border-l border-border pl-5" : "pr-5"
                }`}
              >
                <p className="text-2xl font-extrabold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {stat.label}
                </p>
              </div>
            ))}

            <a
              href="https://github.com/Aria-Esmaeilian"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white"
            >
              {t.button}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
