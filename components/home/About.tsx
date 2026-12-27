"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function About() {
  const { language } = useLanguage();

  const content = {
    en: {
      eyebrow: "About Me",
      title: "Hi, I'm Aria Esmaeilian",
      description:
        "A passionate Frontend Developer based in Tehran, Iran. I love creating fast, accessible and beautiful web experiences.",
      stats: [
        { value: "1+", label: "Year Experience" },
        { value: "10+", label: "Projects Completed" },
        { value: "7.5", label: "IELTS Score" },
      ],
      button: "Learn More",
    },
    fa: {
      eyebrow: "درباره من",
      title: "سلام، من آریا اسماعیلیان هستم",
      description:
        "توسعه‌دهنده فرانت‌اند مستقر در تهران. به ساخت تجربه‌های وب سریع، زیبا و در دسترس علاقه‌مندم.",
      stats: [
        { value: "۱+", label: "سال تجربه" },
        { value: "۱۰+", label: "پروژه انجام‌شده" },
        { value: "۷.۵", label: "نمره آیلتس" },
      ],
      button: "بیشتر درباره من",
    },
  };

  const t = content[language];

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
      <div className="grid items-stretch overflow-hidden rounded-3xl bg-[#F0F0F2] md:grid-cols-[0.85fr_1.15fr]">
        <div className="p-3">
          <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl md:min-h-[290px]">
            <Image
              src="/images/about-workspace.png"
              alt="Developer workspace"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-0.5 w-7 bg-[#315EFB]" />
            <span className="text-xs font-bold text-[#315EFB]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
            {t.title}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#555555]">
            {t.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-y-5">
            {t.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`min-w-[30%] pr-5 ${
                  index !== 0 ? "border-l border-[#CCCCCC] pl-5" : ""
                }`}
              >
                <p className="text-2xl font-extrabold tracking-tight text-[#171717]">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs text-[#666666]">{stat.label}</p>
              </div>
            ))}

            <a
              href="/about"
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#315EFB]"
            >
              {t.button}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
