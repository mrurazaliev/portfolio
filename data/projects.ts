import type { Project } from "./types";

// Чтобы добавить проект — добавьте объект в массив (см. README.md).
export const projects: Project[] = [
  {
    slug: "flowlane",
    title: { ru: "Flowlane", en: "Flowlane" },
    summary: {
      ru: "Фронтенд приложения для управления задачами в команде: воркспейсы, проекты, задачи, циклы и уведомления.",
      en: "Frontend for a team task manager: workspaces, projects, issues, cycles and notifications.",
    },
    description: [
      {
        ru: "Flowlane — клиентская часть таск-менеджера для команд. Пользователь создаёт воркспейс, приглашает коллег по email, заводит проекты и ведёт задачи, планируя работу циклами и модулями.",
        en: "Flowlane is the client side of a task manager for teams. Users create a workspace, invite teammates by email, set up projects and track issues, planning work in cycles and modules.",
      },
      {
        ru: "Проект написан вдвоём: у каждого разработчика свои фичи, общий код меняется только через Pull Request с ревью. Данные с бэкенда загружаются и кэшируются через TanStack Query, а ответы API проверяются схемами Zod.",
        en: "Built by a team of two: each developer owns their features, and shared code changes only through reviewed pull requests. Server data is fetched and cached with TanStack Query, and API responses are validated with Zod schemas.",
      },
    ],
    features: [
      { ru: "Регистрация, вход и приглашения по email", en: "Sign-up, login and email invitations" },
      { ru: "Воркспейсы, проекты и задачи", en: "Workspaces, projects and issues" },
      { ru: "Планирование: циклы и модули", en: "Planning with cycles and modules" },
      { ru: "Уведомления", en: "Notifications" },
      { ru: "Feature-based архитектура и командный Git-флоу", en: "Feature-based architecture and team Git flow" },
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS", "Zod"],
    year: 2026,
    role: { ru: "Frontend, команда из 2 человек", en: "Frontend, team of two" },
    github: "https://github.com/mrurazaliev/flowlane",
    color: "#ff5a1f",
  },
  {
    slug: "fast-cart",
    title: { ru: "FastCart", en: "FastCart" },
    summary: {
      ru: "Интернет-магазин: бэкенд на Express и PostgreSQL (товары, авторизация, корзина, заказы) и клиент на React.",
      en: "Online store: an Express + PostgreSQL backend (products, auth, cart, orders) with a React client.",
    },
    description: [
      {
        ru: "FastCart — интернет-магазин. Бэкенд на Express хранит в PostgreSQL каталог товаров, пользователей, корзины и заказы и отдаёт их через REST API с авторизацией.",
        en: "FastCart is an online store. The Express backend keeps products, users, carts and orders in PostgreSQL and serves them through an authenticated REST API.",
      },
      {
        ru: "Клиент собран на React и Vite: состояние запросов в Redux Toolkit, общий Axios-клиент с таймаутами и обработкой ошибок, UI на Tailwind CSS и shadcn/ui.",
        en: "The client is built with React and Vite: request state lives in Redux Toolkit, a shared Axios client handles timeouts and errors, and the UI uses Tailwind CSS and shadcn/ui.",
      },
    ],
    features: [
      { ru: "Каталог товаров", en: "Product catalogue" },
      { ru: "Регистрация и авторизация", en: "Sign-up and authentication" },
      { ru: "Корзина и оформление заказов", en: "Cart and orders" },
      { ru: "Отдельные ветки витрины и админ-панели", en: "Separate storefront and admin branches" },
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "React", "Redux Toolkit"],
    year: 2026,
    role: { ru: "Backend и frontend", en: "Backend & frontend" },
    github: "https://github.com/mrurazaliev/fast-cart",
    color: "#2f6bff",
  },
  {
    slug: "aurelia",
    title: { ru: "Aurelia", en: "Aurelia" },
    summary: {
      ru: "Сайт ресторана по макету на Next.js с полноценным бэкендом: бронирование, аккаунты гостей и админ-панель.",
      en: "A restaurant website built from a design in Next.js, with a full backend: bookings, guest accounts and an admin panel.",
    },
    description: [
      {
        ru: "Aurelia начиналась как вёрстка сайта ресторана по готовому макету, а выросла в full-stack приложение на Next.js App Router.",
        en: "Aurelia started as a restaurant website built from a finished design and grew into a full-stack Next.js App Router app.",
      },
      {
        ru: "Данные лежат в PostgreSQL через Prisma, входные данные проверяются Zod, сессии — на JWT, пароли хешируются bcrypt. Бронь проверяет, есть ли свободные места в зале.",
        en: "Data lives in PostgreSQL via Prisma, input is validated with Zod, sessions use JWT and passwords are hashed with bcrypt. Each booking checks that the hall has free seats.",
      },
    ],
    features: [
      { ru: "Бронирование с проверкой свободных мест", en: "Table booking with seat availability check" },
      { ru: "Аккаунты гостей", en: "Guest accounts" },
      { ru: "Отзывы с модерацией", en: "Reviews with moderation" },
      { ru: "Подарочные сертификаты", en: "Gift certificates" },
      { ru: "Админ-панель: залы, меню и вина", en: "Admin panel: halls, menu and wines" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod"],
    year: 2026,
    role: { ru: "Full-stack", en: "Full-stack" },
    github: "https://github.com/mrurazaliev/aurelia-fullstack",
    color: "#b8892d",
  },
  {
    slug: "adl-5-8",
    title: { ru: "ADL 5-8", en: "ADL 5-8" },
    summary: {
      ru: "Трекер долгов: учёт, кто кому и сколько должен, с личным кабинетом и графиками.",
      en: "A debt tracker: who owes whom and how much, with a personal dashboard and charts.",
    },
    description: [
      {
        ru: "ADL 5-8 — приложение для учёта долгов. После регистрации пользователь попадает в личный кабинет, где видит свои долги и динамику на графиках.",
        en: "ADL 5-8 is an app for tracking debts. After signing up, users get a personal dashboard with their debts and charts showing how they change.",
      },
      {
        ru: "Это SPA на React и Vite: данные загружаются через RTK Query, формы проверяются Zod, графики строятся на Recharts. Защищённые страницы доступны только после входа.",
        en: "It's a React + Vite SPA: data is loaded with RTK Query, forms are validated with Zod and charts are drawn with Recharts. Protected pages require login.",
      },
    ],
    features: [
      { ru: "Регистрация и вход", en: "Sign-up and login" },
      { ru: "Личный кабинет с долгами", en: "Dashboard with your debts" },
      { ru: "Графики на Recharts", en: "Charts with Recharts" },
      { ru: "Защищённые маршруты", en: "Protected routes" },
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Tailwind CSS", "Zod"],
    year: 2026,
    role: { ru: "Frontend", en: "Frontend" },
    github: "https://github.com/mrurazaliev/adl-5-8v2",
    demo: "https://adl-5-8v2.vercel.app",
    color: "#7c4dff",
  },
  {
    slug: "jarvis",
    title: { ru: "Jarvis", en: "Jarvis" },
    summary: {
      ru: "Личный голосовой ассистент на Node.js: слушает команды и выполняет их на компьютере.",
      en: "A personal voice assistant on Node.js that listens to commands and runs them on your computer.",
    },
    description: [
      {
        ru: "Jarvis — голосовой ассистент для себя. Распознаёт речь, сопоставляет фразу с командой и выполняет действие на компьютере.",
        en: "Jarvis is a voice assistant I built for myself. It recognises speech, matches the phrase to a command and performs the action on the computer.",
      },
      {
        ru: "Проект стал первым шагом к тому, что мне интересно больше всего, — к работе с языковыми моделями.",
        en: "It was my first step towards what interests me most: working with language models.",
      },
    ],
    features: [
      { ru: "Распознавание голосовых команд", en: "Voice command recognition" },
      { ru: "Выполнение действий на компьютере", en: "Running actions on the computer" },
      { ru: "Ответы голосом", en: "Spoken replies" },
    ],
    stack: ["Node.js", "JavaScript"],
    year: 2026,
    role: { ru: "Автор проекта", en: "Sole developer" },
    // TODO: добавьте github: "https://github.com/mrurazaliev/..." когда выложите код
    color: "#12a37f",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
