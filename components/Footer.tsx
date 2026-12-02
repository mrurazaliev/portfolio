import { useLocale, useTranslations } from "next-intl";
import { profile } from "@/data/profile";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-semibold">
            {t("rights", { year: String(new Date().getFullYear()), name: profile.name[locale] })}
          </p>
          <p className="font-mono text-xs text-muted">{t("built")}</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialLinks />
          <a
            href="#"
            className="rounded-full border border-line px-4 py-2 font-mono text-xs transition hover:border-fg"
          >
            {t("top")} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
