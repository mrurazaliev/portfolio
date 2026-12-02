import { useTranslations } from "next-intl";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import ContactForm from "../ContactForm";
import { ContactIcon, getContactLinks } from "../SocialLinks";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index={5} title={t("title")} subtitle={t("subtitle")} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {getContactLinks().map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  target={link.key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                    <ContactIcon name={link.key} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">{t(link.key)}</span>
                    <span className="block truncate text-lg font-semibold transition group-hover:text-accent">
                      {link.value}
                    </span>
                  </span>
                  <span className="text-muted transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
