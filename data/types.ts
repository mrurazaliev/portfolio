import type { Locale } from "@/i18n/routing";

/** Текст на двух языках. Ключи совпадают с routing.locales */
export type Localized = Record<Locale, string>;

/** Берёт строку на нужном языке */
export function pick(value: Localized, locale: Locale): string {
  return value[locale];
}

export type SkillGroup = "frontend" | "backend" | "tools";

export type Project = {
  /** Часть URL: /ru/projects/<slug> */
  slug: string;
  title: Localized;
  /** Коротко, для карточки и meta description */
  summary: Localized;
  /** Подробное описание для страницы проекта, по абзацам */
  description: Localized[];
  /** Что умеет проект — список на странице проекта */
  features: Localized[];
  /** Технологии. Используются и в фильтре на главной */
  stack: string[];
  year: number;
  /** Ваша роль в проекте */
  role: Localized;
  github?: string;
  demo?: string;
  /** Акцентный цвет обложки карточки */
  color: string;
};

export type ExperienceItem = {
  type: "work" | "education" | "course";
  title: Localized;
  place: Localized;
  /** Формат "YYYY-MM". Если не указан — период не показывается */
  start?: string;
  /** "YYYY-MM" или null, если продолжается сейчас */
  end?: string | null;
  description: Localized;
};
