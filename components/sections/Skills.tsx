import { useTranslations } from "next-intl";
import { skills } from "@/data/skills";
import type { SkillGroup } from "@/data/types";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const groups = Object.keys(skills) as SkillGroup[];

export default function Skills() {
  const t = useTranslations("Skills");

  return (
    <section id="skills" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <SectionHeading index={2} title={t("title")} subtitle={t("subtitle")} />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {groups.map((group, i) => (
            <Reveal key={group} delay={i * 100} className="bg-surface p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-bold tracking-tight">{t(`groups.${group}`)}</h3>
                <span className="font-mono text-xs text-muted">
                  {String(skills[group].length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {skills[group].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm font-medium transition hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
