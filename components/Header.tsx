import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { initials, profile } from "@/data/profile";
import { navItems } from "./navItems";
import LocaleSwitcher from "./LocaleSwitcher";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-line/70">
      {/* Размытие на отдельном слое: backdrop-filter на самом header сломал бы
          position: fixed у мобильного меню */}
      <div className="absolute inset-0 -z-10 bg-bg/80 backdrop-blur-md" aria-hidden />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          aria-label={t("A11y.home")}
          className="group flex items-center gap-2 font-mono text-sm font-semibold"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-fg text-bg transition group-hover:bg-accent group-hover:text-accent-fg">
            {initials(profile.name[locale])}
          </span>
          <span className="hidden sm:inline">{profile.name[locale]}</span>
        </Link>

        <nav aria-label={t("Nav.main")} className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  href={{ pathname: "/", hash: item }}
                  className="rounded-full px-3 py-2 text-muted transition hover:bg-surface hover:text-fg"
                >
                  {t(`Nav.${item}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
