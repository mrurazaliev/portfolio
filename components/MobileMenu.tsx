"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { navItems } from "./navItems";

export default function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  // Esc закрывает меню, а пока оно открыто, страница под ним не скроллится
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("close") : t("open")}
        className="relative grid h-10 w-10 place-items-center rounded-full border border-line transition hover:border-fg"
      >
        <span
          className={`absolute h-0.5 w-4 bg-fg transition duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
        />
        <span
          className={`absolute h-0.5 w-4 bg-fg transition duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
        />
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-30 bg-bg"
      >
        <nav aria-label={t("main")} className="px-5 py-8">
          <ul className="grid gap-1">
            {navItems.map((item, i) => (
              <li key={item}>
                <Link
                  href={{ pathname: "/", hash: item }}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-line py-4 text-3xl font-semibold tracking-tight transition hover:text-accent"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t(item)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
