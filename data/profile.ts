import type { Localized } from "./types";

export const profile = {
  name: { ru: "Иброхим Уразалиев", en: "Ibrohim Urazaliev" } satisfies Localized,
  role: {
    ru: "Frontend-разработчик (React / Next.js)",
    en: "Frontend Developer (React / Next.js)",
  } satisfies Localized,
  city: { ru: "Душанбе", en: "Dushanbe" } satisfies Localized,
  about: [
    {
      ru: "Я frontend-разработчик из Душанбе: делаю интерфейсы на React и Next.js, а когда проекту нужен сервер — пишу бэкенд на Node.js и PostgreSQL.",
      en: "I'm a frontend developer from Dushanbe. I build interfaces with React and Next.js, and when a project needs a server, I write the backend with Node.js and PostgreSQL.",
    },
    {
      ru: "Учусь на 2 курсе Славянского университета. Люблю программировать и постоянно изучать что-то новое — особенно всё, что связано с языковыми моделями.",
      en: "I'm a second-year student at the Slavonic University. I love coding and constantly learning something new — especially anything to do with language models.",
    },
    {
      ru: "В будущем хочу развиваться в сфере LLM и делать продукты на стыке веба и искусственного интеллекта.",
      en: "Going forward, I want to grow in the LLM field and build products where the web meets AI.",
    },
  ] satisfies Localized[],
  /** Основной стек — показывается в блоке «Обо мне» */
  coreStack: ["React", "Next.js", "TypeScript"],
  /** Путь к фото в public/, например "/avatar.jpg". null — показать инициалы */
  photo: "/avatar.jpg" as string | null,
  contacts: {
    email: "urazalievibrohim07@gmail.com",
    telegram: "mrurazaliev", // без @
    github: "https://github.com/mrurazaliev",
    linkedin:
      "https://www.linkedin.com/in/%D0%B8%D0%B1%D1%80%D0%BE%D1%85%D0%B8%D0%BC-%D1%83%D1%80%D0%B0%D0%B7%D0%B0%D0%BB%D0%B8%D0%B5%D0%B2-b17625438/" as
        | string
        | null,
  },
};

/** Инициалы для аватара-заглушки и логотипа */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
