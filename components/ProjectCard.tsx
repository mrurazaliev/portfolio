import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/types";
import ProjectCover from "./ProjectCover";

type Props = {
  project: Project;
  index: number;
  /** Технология, выбранная в фильтре — подсвечивается */
  highlight?: string | null;
};

export default function ProjectCard({ project, index, highlight }: Props) {
  const t = useTranslations("Projects");
  const locale = useLocale();
  const title = project.title[locale];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-fg/40 hover:shadow-2xl hover:shadow-black/5">
      <ProjectCover project={project} index={index} className="h-52" />

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight">
            {/* Растянутая ссылка: кликабельна вся карточка */}
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {title}
            </Link>
          </h3>
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
            aria-hidden
          >
            →
          </span>
        </div>

        <p className="mt-3 flex-1 text-muted">{project.summary[locale]}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li
              key={s}
              className={`rounded-md px-2 py-1 font-mono text-xs ${
                s === highlight ? "bg-accent text-accent-fg" : "bg-bg text-muted"
              }`}
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-6 flex gap-4 border-t border-line pt-5 font-mono text-sm">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
              {t("github")} ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
              {t("demo")} ↗
            </a>
          )}
          <span className="ml-auto text-muted">{project.year}</span>
        </div>
      </div>
    </article>
  );
}
