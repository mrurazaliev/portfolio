import { useLocale, useTranslations } from "next-intl";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function About() {
  const t = useTranslations("About");
  const locale = useLocale();

  const facts = [
    { label: t("city"), value: profile.city[locale] },
    { label: t("focus"), value: profile.role[locale] },
    { label: t("stack"), value: profile.coreStack.join(" · ") },
    { label: t("projects"), value: t("projectsCount", { count: projects.length }) },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index={1} title={t("title")} />

      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
        <Reveal className="space-y-6 text-xl leading-relaxed md:text-2xl">
          {profile.about.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
              {paragraph[locale]}
            </p>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">{fact.label}</dt>
                <dd className="text-right font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
