import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Два языка сайта
  locales: ["ru", "en"],
  defaultLocale: "ru",
});

export type Locale = (typeof routing.locales)[number];
