"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";

const services = [
  {
    number: "01",
    title: "frontend",
    icon: "</>",
    color: "bg-[#DCE5FF]",
  },
  {
    number: "02",
    title: "uiux",
    icon: "◉",
    color: "bg-[#D9F5E9]",
  },
  {
    number: "03",
    title: "performance",
    icon: "ϟ",
    color: "bg-[#E8E1FF]",
  },
  {
    number: "04",
    title: "applications",
    icon: "◇",
    color: "bg-[#D9F5E9]",
  },
] as const;

export default function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16"
    >
      <div className="mb-5">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-[2px] w-7 bg-primary" />
          <p className="text-sm font-bold text-primary">{t.services.eyebrow}</p>
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t.services.title}
        </h2>

        <p className="mt-1 text-sm text-muted sm:text-base">
          {t.services.description}
        </p>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-8">
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.number}
              className="flex min-h-[112px] flex-col justify-between rounded-2xl border border-border/70 bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:min-h-[125px] sm:p-5"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-xl font-bold text-primary ${service.color}`}
              >
                {service.icon}
              </span>

              <h3 className="max-w-[150px] text-sm font-semibold leading-5 text-foreground">
                {t.services[service.title]}
              </h3>
            </article>
          ))}
        </div>

        <div className="relative hidden h-[240px] w-[250px] shrink-0 items-center justify-center lg:flex">
          <Image
            src="/images/services-ring-reference2.png"
            alt=""
            width={245}
            height={240}
            sizes="250px"
            className="h-[240px] w-[245px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
