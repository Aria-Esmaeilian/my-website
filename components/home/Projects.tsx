"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      number: "02",
      title: "DigiMovies",
      description: t.projects.digiMovies,
      category: t.projects.featured,
      technologies: ["HTML", "CSS", "JavaScript"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/DigiMovies",
      visual: "from-[#202033] to-[#454568]",
      symbol: "DM",
      featured: true,
    },
    {
      number: "03",
      title: "Wallex",
      description: t.projects.wallex,
      category: t.projects.featured,
      technologies: ["JavaScript", "Node.js", "Express", "API"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/wallex",
      visual: "from-[#101E35] to-[#245B78]",
      symbol: "₿",
      featured: true,
    },
    {
      number: "04",
      title: "Weather",
      description: t.projects.weather,
      category: t.projects.advanced,
      technologies: ["React", "Vite", "Tailwind CSS", "API"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/weather",
      visual: "from-[#253D65] to-[#547FA9]",
      symbol: "☀",
    },
    {
      number: "05",
      title: "Login & Registration",
      description: t.projects.login,
      category: t.projects.advanced,
      technologies: ["React", "React Router", "Tailwind CSS", "JSON Server"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/loginPage",
      visual: "from-[#29243F] to-[#64558B]",
      symbol: "LR",
    },
    {
      number: "06",
      title: "My Card",
      description: t.projects.myCard,
      category: t.projects.practice,
      technologies: ["React", "Vite", "Tailwind CSS"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/My-card",
      visual: "from-[#493B2E] to-[#A17C52]",
      symbol: "MC",
    },
    {
      number: "07",
      title: "Calculator",
      description: t.projects.calculator,
      category: t.projects.practice,
      technologies: ["HTML", "CSS", "JavaScript"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/Calculator",
      visual: "from-[#252525] to-[#525252]",
      symbol: "01",
    },
    {
      number: "08",
      title: "Countdown Timer",
      description: t.projects.countdown,
      category: t.projects.practice,
      technologies: ["HTML", "CSS", "JavaScript"],
      href: "https://github.com/Aria-Esmaeilian/bootcamp/tree/main/Counting",
      visual: "from-[#183B3A] to-[#387A70]",
      symbol: "00:00",
    },
  ];

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-primary" />
            <p className="text-sm font-bold text-primary">
              {t.projects.eyebrow}
            </p>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t.projects.title}
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-7 text-muted sm:text-base">
            {t.projects.description}
          </p>
        </div>

        <a
          href="https://github.com/Aria-Esmaeilian"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-foreground/30 px-5 py-3 text-sm font-semibold transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
        >
          {t.projects.viewAll}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <article className="group grid overflow-hidden rounded-3xl border border-border/70 bg-surface lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                01
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {t.projects.featured}
              </span>
            </div>

            <h3 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              SHOP<span className="text-primary">.</span>CO
            </h3>

            <p className="mt-4 max-w-md text-sm leading-8 text-muted">
              {t.projects.ecommerce}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Tailwind CSS"].map(
                (technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted"
                  >
                    {technology}
                  </span>
                ),
              )}
            </div>
          </div>

          <a
            href="https://github.com/Aria-Esmaeilian/shoping-page/tree/main/finalproject"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary"
          >
            {t.projects.github}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="relative min-h-[330px] overflow-hidden bg-[#E9E9F1] p-5 sm:min-h-[420px] sm:p-8 lg:min-h-[460px]">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#315EFB]/10 blur-3xl" />

          <div className="relative h-full min-h-[290px] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex h-10 items-center justify-between border-b border-[#eeeeee] px-4">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5C451]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#54C98B]" />
              </div>
              <span className="text-[9px] font-semibold tracking-widest text-[#999999]">
                SHOP.CO
              </span>
              <span className="text-[9px] text-[#777777]">CART (0)</span>
            </div>

            <div className="px-4 py-4 sm:px-7 sm:py-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-black tracking-tight text-[#171717] sm:text-2xl">
                  SHOP.CO
                </span>
                <div className="flex gap-3 text-[8px] text-[#777777] sm:gap-5 sm:text-[10px]">
                  <span>SHOP</span>
                  <span>NEW ARRIVALS</span>
                  <span>SALE</span>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#F0F0F0] px-4 py-5 sm:px-7 sm:py-7">
                <p className="max-w-[230px] text-xl font-black leading-tight text-[#171717] sm:text-3xl">
                  FIND CLOTHES THAT MATCH YOUR STYLE
                </p>
                <p className="mt-2 max-w-[220px] text-[8px] leading-4 text-[#777777] sm:text-[10px]">
                  Discover pieces designed to make you feel confident.
                </p>
                <div className="mt-4 inline-flex rounded-full bg-[#171717] px-5 py-2 text-[9px] font-semibold text-white">
                  SHOP NOW
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-black text-[#171717] sm:text-sm">
                  NEW ARRIVALS
                </span>
                <span className="text-[9px] text-[#777777]">VIEW ALL ↗</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                {["bg-[#D9D9D9]", "bg-[#E8DDD5]", "bg-[#D8DCE5]"].map(
                  (color, index) => (
                    <div key={index} className="min-w-0">
                      <div
                        className={`flex aspect-[4/5] items-center justify-center rounded-lg ${color}`}
                      >
                        <div className="h-[65%] w-[48%] rounded-t-[35%] bg-[#171717]/80 shadow-lg" />
                      </div>
                      <div className="mt-2 h-1.5 w-4/5 rounded-full bg-[#dddddd]" />
                      <div className="mt-1 h-1.5 w-2/5 rounded-full bg-[#bbbbbb]" />
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          <span className="absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xl text-white shadow-lg transition-transform duration-300 group-hover:rotate-45">
            ↗
          </span>
        </div>
      </article>

      <div className="mb-7 mt-16">
        <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {t.projects.moreTitle}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
          {t.projects.moreDescription}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
          >
            <div
              className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.visual}`}
            >
              <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/10" />
              <div className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full border border-white/10" />

              <span className="relative text-5xl font-black tracking-tight text-white/90 transition-transform duration-500 group-hover:scale-110">
                {project.symbol}
              </span>

              <span className="absolute left-5 top-5 text-xs font-semibold tracking-widest text-white/50">
                {project.number}
              </span>

              <span className="absolute bottom-4 right-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h4 className="text-xl font-bold tracking-tight">
                {project.title}
              </h4>

              <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors duration-300 hover:text-primary"
              >
                {t.projects.github}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
