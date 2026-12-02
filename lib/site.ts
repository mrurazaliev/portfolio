import { routing, type Locale } from "@/i18n/routing";

/** Адрес сайта для canonical, hreflang, Open Graph и sitemap. Задайте в .env: NEXT_PUBLIC_SITE_URL=https://example.com */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const ogLocale: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
};

/** canonical + hreflang для пути без префикса языка, например "" или "/projects/jarvis" */
export function alternatesFor(locale: Locale, path = "") {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/${routing.defaultLocale}${path}`;
  return { canonical: `/${locale}${path}`, languages };
}
