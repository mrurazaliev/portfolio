import messages from "@/messages/ru.json";
import { routing } from "@/i18n/routing";
import "./globals.css";

// Запасная 404 для путей вне /[locale] (корневой layout не рендерит <html>, поэтому он здесь).
// Обычно до неё не доходит: proxy.ts добавляет язык к любому пути.
export default function RootNotFound() {
  return (
    <html lang={routing.defaultLocale}>
      <body className="grid min-h-screen place-items-center p-6 text-center font-sans">
        <div>
          <h1 className="text-4xl font-bold">{messages.NotFound.title}</h1>
          <a href={`/${routing.defaultLocale}`} className="mt-6 inline-block underline">
            {messages.NotFound.home}
          </a>
        </div>
      </body>
    </html>
  );
}
