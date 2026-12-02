import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";

const { contacts } = profile;

/** Список контактов: используется в футере (иконки) и в секции «Контакты» (с подписями) */
export type ContactKey = "telegram" | "github" | "email" | "linkedin";
type ContactLink = { key: ContactKey; href: string; value: string };

const shortUrl = (url: string) => decodeURI(url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = [
    { key: "telegram", href: `https://t.me/${contacts.telegram}`, value: `@${contacts.telegram}` },
    { key: "github", href: contacts.github, value: shortUrl(contacts.github) },
    { key: "email", href: `mailto:${contacts.email}`, value: contacts.email },
  ];
  if (contacts.linkedin) {
    links.push({ key: "linkedin", href: contacts.linkedin, value: shortUrl(contacts.linkedin) });
  }
  return links;
}

export function ContactIcon({ name, className = "h-4 w-4" }: { name: ContactKey; className?: string }) {
  const common = { className, "aria-hidden": true, viewBox: "0 0 24 24" } as const;
  switch (name) {
    case "telegram":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.4 13.1l-4.7-1.5c-1-.3-1-1 .2-1.5L20.3 3c.9-.3 1.6.2 1.6 1.3Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H10V9Z" />
        </svg>
      );
    case "email":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}

/** Ряд круглых иконок */
export default function SocialLinks() {
  const t = useTranslations("Contact");
  return (
    <ul className="flex items-center gap-2">
      {getContactLinks().map((link) => (
        <li key={link.key}>
          <a
            href={link.href}
            target={link.key === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={t(link.key)}
            title={t(link.key)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
          >
            <ContactIcon name={link.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}
