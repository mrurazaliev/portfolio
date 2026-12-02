import { useFormatter, useLocale, useTranslations } from "next-intl";
import { experience } from "@/data/experience";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Experience() {
  const t = useTranslations("Experience");
  const locale = useLocale();
  const format = useFormatter();

  // "2024-06" → «июнь 2024 г.» / "Jun 2024"
  const month = (ym: string) =>
    format.dateTime(new Date(`${ym}-01T00:00:00Z`), { year: "numeric", month: "short" });

  return (
    <section id="experience" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <SectionHeading index={4} title={t("title")} subtitle={t("subtitle")} />

        <ol className="relative ml-2 border-l border-line md:ml-0 md:border-l-0">
          {/* Линия таймлайна на десктопе — по центру колонки с датами */}
          <span className="absolute bottom-0 left-[13.5rem] top-0 hidden w-px bg-line md:block" aria-hidden />

          {experience.map((item, i) => (
            <li key={i} className="relative pb-12 pl-8 last:pb-0 md:pl-0">
              {/* Точка на линии */}
              <span
                className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-surface md:left-[calc(13.5rem-7px)] ${
                  item.end === null ? "bg-accent" : "bg-fg"
                }`}
                aria-hidden
              />
              <Reveal className="md:grid md:grid-cols-[12rem_1fr] md:gap-12">
                <p className="font-mono text-sm text-muted md:text-right">
                  {item.start &&
                    `${month(item.start)} — ${item.end ? month(item.end) : t("present")}`}
                </p>
                <div className="mt-2 md:mt-0">
                  <span className="inline-block rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {t(`types.${item.type}`)}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight">{item.title[locale]}</h3>
                  <p className="mt-1 font-medium text-accent">{item.place[locale]}</p>
                  <p className="mt-3 max-w-2xl text-muted">{item.description[locale]}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
