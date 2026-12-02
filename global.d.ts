import type { routing } from "@/i18n/routing";
import type messages from "./messages/ru.json";

// Типизация next-intl: опечатка в ключе перевода = ошибка TypeScript
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
