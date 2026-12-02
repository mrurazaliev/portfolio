import { useLocale } from "next-intl";
import type { Project } from "@/data/types";

type Props = {
  project: Project;
  index: number;
  className?: string;
};

// Генеративная обложка проекта из его цвета — не нужны картинки.
// Если хотите скриншот, замените на <Image src=... />.
export default function ProjectCover({ project, index, className = "" }: Props) {
  const locale = useLocale();
  const c = project.color;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `color-mix(in srgb, ${c} 14%, var(--surface))` }}
      aria-hidden
    >
      {/* Полосы */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `repeating-linear-gradient(135deg, color-mix(in srgb, ${c} 35%, transparent) 0 1px, transparent 1px 14px)`,
        }}
      />
      {/* Круг */}
      <div
        className="absolute -right-10 -top-10 h-48 w-48 rounded-full transition-transform duration-700 group-hover:scale-110"
        style={{ background: c }}
      />
      <span className="absolute left-6 top-5 font-mono text-xs font-semibold" style={{ color: c }}>
        {String(index).padStart(2, "0")}
      </span>
      <span className="absolute bottom-5 left-6 right-6 text-4xl font-extrabold leading-[0.95] tracking-tighter text-fg/90 lg:text-5xl">
        {project.title[locale]}
      </span>
    </div>
  );
}
