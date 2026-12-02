import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFoundContent() {
  const t = useTranslations("NotFound");
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start px-5 py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-5xl font-extrabold tracking-tighter md:text-7xl">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted">{t("text")}</p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-fg px-7 py-3.5 font-semibold text-bg transition hover:bg-accent hover:text-accent-fg"
      >
        {t("home")}
      </Link>
    </section>
  );
}
