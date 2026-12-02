"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Project } from "@/data/types";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

/** Все технологии из проектов: сначала самые частые */
function collectTech(projects: Project[]) {
  const count = new Map<string, number>();
  for (const p of projects) for (const s of p.stack) count.set(s, (count.get(s) ?? 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations("Projects");
  const [active, setActive] = useState<string | null>(null);

  const tech = collectTech(projects);
  const visible = active ? projects.filter((p) => p.stack.includes(active)) : projects;

  const chip = (selected: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition ${
      selected
        ? "border-fg bg-fg text-bg"
        : "border-line text-muted hover:border-fg hover:text-fg"
    }`;

  return (
    <>
      <Reveal className="mb-10">
        <div role="group" aria-label={t("filter")} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={active === null} onClick={() => setActive(null)} className={chip(active === null)}>
            {t("all")}
          </button>
          {tech.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => setActive(active === name ? null : name)}
              className={chip(active === name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">
          {t("shown", { count: visible.length })}
        </p>
      </Reveal>

      {visible.length > 0 ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {visible.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={(i % 2) * 100} className="h-full">
                <ProjectCard
                  project={project}
                  index={projects.indexOf(project) + 1}
                  highlight={active}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl border border-dashed border-line p-10 text-center text-muted">
          {t("empty")}
        </p>
      )}
    </>
  );
}
