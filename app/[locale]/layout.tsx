import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { profile } from "@/data/profile";
import { alternatesFor, ogLocale, siteUrl } from "@/lib/site";
import { fontVariables } from "../fonts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// Ставит тему и класс .js до первой отрисовки, чтобы не было вспышки светлой темы
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}})()`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f1ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0e" },
  ],
};

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Meta" });
  const name = profile.name[locale];
  const title = t("title", { name });
  const description = t("description");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name }],
    alternates: alternatesFor(locale),
    openGraph: {
      type: "website",
      siteName: name,
      title,
      description,
      url: `/${locale}`,
      locale: ogLocale[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocale[l]),
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Позволяет рендерить страницы статически
  setRequestLocale(locale);
  const t = await getTranslations("A11y");

  return (
    <html lang={locale} className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <NextIntlClientProvider>
          <a
            href="#content"
            className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition focus:translate-y-0"
          >
            {t("skip")}
          </a>
          <Header />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
