import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { alternatesFor, ogLocale } from "@/lib/site";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Все страницы проектов собираются заранее (SSG). Язык приходит из layout.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Meta" });
  const title = t("projectTitle", { project: project.title[locale], name: profile.name[locale] });
  const description = project.summary[locale];
  const path = `/projects/${slug}`;

  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "article",
      title,
      description,
      url: `/${locale}${path}`,
      siteName: profile.name[locale],
      locale: ogLocale[locale],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations("Project");
  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: t("year"), value: String(project.year) },
    { label: t("role"), value: project.role[locale] },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:pt-16">
      <Link
        href={{ pathname: "/", hash: "projects" }}
        className="inline-flex items-center gap-2 font-mono text-sm text-muted transition hover:text-fg"
      >
        <span aria-hidden>←</span> {t("back")}
      </Link>

      <Reveal className="mt-8">
        <h1 className="text-5xl font-extrabold tracking-tighter md:text-7xl">
          {project.title[locale]}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">
          {project.summary[locale]}
        </p>
      </Reveal>

      <Reveal delay={100} className="mt-12">
        <ProjectCover
          project={project}
          index={index + 1}
          className="group h-64 rounded-3xl border border-line md:h-96"
        />
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-14">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">{t("overview")}</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed">
              {project.description.map((p, i) => (
                <p key={i}>{p[locale]}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">{t("features")}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex gap-3 rounded-2xl border border-line bg-surface p-5">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{f[locale]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <aside className="space-y-8 rounded-3xl border border-line bg-surface p-7 lg:sticky lg:top-24">
            <dl className="space-y-5">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">{m.label}</dt>
                  <dd className="mt-1 font-semibold">{m.value}</dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">{t("stack")}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} className="rounded-md bg-bg px-2 py-1 font-mono text-xs">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {(project.github || project.demo) && (
              <div className="grid gap-2">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-fg px-5 py-3 text-center font-semibold text-bg transition hover:bg-accent hover:text-accent-fg"
                  >
                    {t("demo")} ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-line px-5 py-3 text-center font-semibold transition hover:border-fg"
                  >
                    {t("github")} ↗
                  </a>
                )}
              </div>
            )}
          </aside>
        </Reveal>
      </div>

      <nav className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
        {[
          { p: prev, label: t("prev"), align: "", arrow: "←" },
          { p: next, label: t("next"), align: "sm:text-right", arrow: "→" },
        ].map(({ p, label, align, arrow }) => (
          <Link
            key={label}
            href={`/projects/${p.slug}`}
            className={`group rounded-3xl border border-line p-6 transition hover:border-fg ${align}`}
          >
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              {arrow === "←" && `${arrow} `}
              {label}
              {arrow === "→" && ` ${arrow}`}
            </span>
            <span className="mt-2 block text-2xl font-bold tracking-tight transition group-hover:text-accent">
              {p.title[locale]}
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
