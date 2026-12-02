import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { initials, profile } from "@/data/profile";
import { skills } from "@/data/skills";
import Reveal from "../Reveal";

export default function Hero() {
  const t = useTranslations();
  const locale = useLocale();
  const name = profile.name[locale];

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.4fr_1fr] md:pb-32 md:pt-24">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium">
            <span className="pulse-dot h-2 w-2 rounded-full bg-green-500" aria-hidden />
            {t("Hero.status")}
          </p>

          <h1 className="mt-8 text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:text-8xl">
            <span className="block text-2xl font-medium tracking-tight text-muted sm:text-3xl">
              {t("Hero.greeting")}
            </span>
            {name}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-6 font-mono text-sm text-muted md:text-base">
            {profile.role[locale]} · {profile.city[locale]}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">{t("Hero.tagline")}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 font-semibold text-bg transition hover:bg-accent hover:text-accent-fg"
            >
              {t("Hero.projects")}
              <span className="transition group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line bg-surface px-7 py-3.5 font-semibold transition hover:border-fg"
            >
              {t("Hero.contact")}
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-sm">
          <div className="relative">
            <div
              className="absolute -inset-3 rotate-3 rounded-[2rem] border border-dashed border-accent/60"
              aria-hidden
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-fg">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={t("A11y.photo", { name })}
                  fill
                  priority
                  sizes="(min-width: 768px) 384px, 90vw"
                  className="object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={t("A11y.photo", { name })}
                  className="flex h-full flex-col justify-between p-7 text-bg"
                >
                  <span className="font-mono text-sm text-accent" aria-hidden>
                    {"</>"}
                  </span>
                  <span className="text-[7rem] font-extrabold leading-none tracking-tighter">
                    {initials(name)}
                    <span className="text-accent">_</span>
                  </span>
                  <span className="flex flex-wrap gap-1.5">
                    {skills.frontend.slice(3, 7).map((s) => (
                      <span key={s} className="rounded-full border border-bg/25 px-2.5 py-1 font-mono text-[11px]">
                        {s}
                      </span>
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted transition hover:text-fg md:flex"
      >
        {t("Hero.scroll")}
        <span className="h-8 w-px bg-line" aria-hidden />
      </a>
    </section>
  );
}
