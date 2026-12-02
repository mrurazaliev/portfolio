import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    // Фиксированная зона, чтобы даты одинаково форматировались на сервере и клиенте
    timeZone: "UTC",
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
