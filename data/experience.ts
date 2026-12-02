import type { ExperienceItem } from "./types";

// Порядок в массиве = порядок на странице (сверху самое свежее).
// TODO: впишите даты для Softclub (start/end в формате "YYYY-MM") — без них период просто не показывается.
export const experience: ExperienceItem[] = [
  {
    type: "education",
    title: { ru: "Softclub Academy", en: "Softclub Academy" },
    place: { ru: "Softclub, Душанбе", en: "Softclub, Dushanbe" },
    end: null,
    description: {
      ru: "Углублённая программа по веб-разработке: TypeScript, Next.js, работа с API и командные проекты через GitHub.",
      en: "Advanced web development programme: TypeScript, Next.js, working with APIs and team projects on GitHub.",
    },
  },
  {
    type: "course",
    title: { ru: "Курсы frontend-разработки", en: "Frontend development courses" },
    place: { ru: "Softclub, Душанбе", en: "Softclub, Dushanbe" },
    description: {
      ru: "HTML, CSS, JavaScript, Tailwind CSS и React — от первых страниц до экзаменационных проектов.",
      en: "HTML, CSS, JavaScript, Tailwind CSS and React — from first pages to exam projects.",
    },
  },
  {
    type: "education",
    title: { ru: "Студент, 2 курс", en: "Student, 2nd year" },
    place: { ru: "Славянский университет", en: "Slavonic University" },
    start: "2025-09",
    end: null,
    description: {
      ru: "Получаю высшее образование и параллельно развиваюсь в веб-разработке.",
      en: "Studying for my degree while growing as a web developer.",
    },
  },
];
