# Портфолио — Иброхим Уразалиев

Сайт-портфолио на **Next.js 16** (App Router, TypeScript, Tailwind CSS 4) с двумя языками — русским и английским — через **next-intl 4**. Бэкенда нет: все данные лежат в файлах.

- `/ru`, `/en` — главная (одностраничник: Hero, Обо мне, Навыки, Проекты, Опыт, Контакты)
- `/ru/projects/<slug>`, `/en/projects/<slug>` — страница проекта
- `/` перенаправляет на `/ru`; `/sitemap.xml` и `/robots.txt` генерируются автоматически

## Запуск

Нужен Node.js 20+ (проверено на Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

Сборка и проверки:

```bash
npm run build        # продакшен-сборка (все страницы статические)
npm start            # запустить собранный сайт
npm run lint         # ESLint
npm run i18n:check   # ключи в messages/ru.json и messages/en.json совпадают
```

Для продакшена задайте адрес сайта — он нужен для canonical, hreflang, Open Graph и sitemap. Скопируйте `.env.example` в `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Где что лежит

```
app/
  [locale]/
    layout.tsx               <html>, шапка, футер, SEO (generateMetadata)
    page.tsx                 главная
    projects/[slug]/page.tsx страница проекта
    not-found.tsx            локализованная 404
  fonts/                     файлы шрифтов (Manrope, JetBrains Mono — с кириллицей)
  fonts.ts                   подключение шрифтов через next/font/local
  globals.css                цвета светлой/тёмной темы, анимации
  sitemap.ts, robots.ts
components/                  UI; components/sections/ — секции главной
data/                        ДАННЫЕ ПОРТФОЛИО
  profile.ts                 имя, роль, город, о себе, контакты, фото
  skills.ts                  навыки по группам
  projects.ts                проекты
  experience.ts              опыт и обучение (таймлайн)
i18n/                        routing.ts, request.ts, navigation.ts
messages/                    ru.json, en.json — все тексты интерфейса
proxy.ts                     next-intl middleware (в Next.js 16 он называется proxy.ts)
```

Правило простое: **тексты интерфейса** (кнопки, заголовки секций, подписи) — в `messages/*.json`, **контент** (проекты, опыт, о себе) — в `data/*.ts`, где каждое текстовое поле двуязычное: `{ ru: "...", en: "..." }`.

## Как добавить проект

Откройте `data/projects.ts` и добавьте объект в массив `projects`:

```ts
{
  slug: "my-project",                 // адрес: /ru/projects/my-project
  title: { ru: "Мой проект", en: "My project" },
  summary: { ru: "Коротко для карточки", en: "Short text for the card" },
  description: [                      // абзацы для страницы проекта
    { ru: "Первый абзац", en: "First paragraph" },
  ],
  features: [
    { ru: "Что умеет", en: "What it does" },
  ],
  stack: ["React", "TypeScript"],     // попадёт и в фильтр на главной
  year: 2026,
  role: { ru: "Frontend", en: "Frontend" },
  github: "https://github.com/...",   // необязательно
  demo: "https://...",                // необязательно
  color: "#ff5a1f",                   // цвет обложки
},
```

Больше ничего делать не нужно: карточка, фильтр, страница проекта, метаданные и sitemap подхватятся сами. Порядок в массиве = порядок на сайте.

Опыт и навыки добавляются так же — в `data/experience.ts` и `data/skills.ts`.

**Фото:** положите файл в `public/` (например `public/avatar.jpg`) и укажите `photo: "/avatar.jpg"` в `data/profile.ts`. Пока там `null`, показываются инициалы.

## Как изменить или добавить перевод

**Изменить текст:** найдите ключ в `messages/ru.json` и `messages/en.json` и поправьте значение.

**Добавить новый текст:**
1. Добавьте одинаковый ключ в **оба** файла, например `"Hero": { "hello": "Привет" }` и `"Hero": { "hello": "Hello" }`.
2. В компоненте: `const t = useTranslations("Hero");` → `t("hello")` (в async-компонентах — `await getTranslations("Hero")`).
3. Запустите `npm run i18n:check`. Ключи типизированы по `ru.json` (см. `global.d.ts`), поэтому опечатку в ключе подсветит TypeScript.

**Добавить третий язык** (например, `tg`):
1. `i18n/routing.ts` → `locales: ["ru", "en", "tg"]`.
2. Создайте `messages/tg.json` с теми же ключами.
3. В `data/*.ts` добавьте поле `tg` во все двуязычные объекты (TypeScript покажет, где не хватает).
4. `lib/site.ts` → добавьте `tg` в `ogLocale`.
5. Если нужна кириллица другого алфавита — проверьте, что шрифт её поддерживает (`app/fonts/`).

## Тема

Светлая/тёмная тема переключается кнопкой в шапке и сохраняется в `localStorage` (ключ `theme`). При первом визите берётся системная тема. Цвета задаются CSS-переменными в `app/globals.css` (`:root` и `.dark`).
