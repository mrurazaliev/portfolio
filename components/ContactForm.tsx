"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

// Бэкенда нет: форма собирает письмо и открывает почтовый клиент (mailto),
// а на странице показывает сообщение «Спасибо».
export default function ContactForm() {
  const t = useTranslations("Contact.form");
  const [sentName, setSentName] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(t("subject", { name }));
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    window.location.href = `mailto:${profile.contacts.email}?subject=${subject}&body=${body}`;

    setSentName(name);
    e.currentTarget.reset();
  }

  const label = "font-mono text-xs uppercase tracking-wider text-muted";
  const input =
    "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-fg outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15";

  if (sentName !== null) {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center gap-6 rounded-3xl border border-line bg-surface p-8">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl text-accent-fg" aria-hidden>
          ✓
        </span>
        <p className="text-xl font-semibold">{t("success", { name: sentName })}</p>
        <button
          type="button"
          onClick={() => setSentName(null)}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-fg"
        >
          {t("again")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h3 className="text-xl font-bold">{t("title")}</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{t("name")}</span>
          <input name="name" required autoComplete="name" placeholder={t("namePlaceholder")} className={input} />
        </label>
        <label className="block">
          <span className={label}>{t("email")}</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className={input}
          />
        </label>
      </div>
      <label className="block">
        <span className={label}>{t("message")}</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={t("messagePlaceholder")}
          className={`${input} resize-y`}
        />
      </label>
      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-fg px-8 py-3.5 font-semibold text-bg transition hover:bg-accent hover:text-accent-fg"
      >
        {t("send")}
        <span className="transition group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </button>
    </form>
  );
}
