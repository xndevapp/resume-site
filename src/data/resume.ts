/* ============================================================
   RESUME — single typed source of truth (RU / EN).
   One resume, two locales. Every page + export reads from RESUME.
   ============================================================ */

export type Lang = "ru" | "en";

/** Private contact data — served by the backend (/api/contacts), never bundled. */
export interface Contacts {
  email: string;
  phone: string;
  telegram: string;
  telegramUrl: string;
}

/** Public links — fine to ship in the static bundle. */
export const links = {
  github: "o-codify",
  githubUrl: "https://github.com/o-codify",
};

export interface Common {
  updated: string;
}

export interface ProjectLinks {
  github?: string;
  live?: string;
}

export interface Project {
  t: string;
  role: string;
  d: string;
  key: string[];
  tags: string[];
  links: ProjectLinks;
}

/** Deeper technical write-up shown in the project modal (keyed by project index). */
export interface ProjectDetails {
  summary: string;
  architecture: string;
  highlights: string[];
  metrics: string[];
}

export interface ProcessStep {
  t: string;
  d: string;
  me: string;
  ai: string;
  chips: string[];
}

export interface ProcessStack {
  label: string;
  items: string[];
}

export interface ProcessLoc {
  title: string;
  intro: string;
  rolesLabel: { me: string; ai: string };
  steps: ProcessStep[];
  stackTitle: string;
  stack: ProcessStack[];
}

export interface Locale {
  lang: Lang;
  nav: { process: string; back: string; download: string; downloadShort: string; ats: string };
  hero: { name: string; title: string; stack: string; pitch: string; statusPill: string; location: string; photoHint: string };
  competencies: { kicker: string; title: string; items: string[] };
  skills: { kicker: string; title: string; groups: { label: string; items: string[] }[] };
  projects: {
    kicker: string;
    title: string;
    roleLabel: string;
    keyLabel: string;
    stackLabel: string;
    items: Project[];
  };
  exp: {
    kicker: string;
    title: string;
    commercialLabel: string;
    commercial: string;
    jobs: { company: string; role: string; period: string; duration: string; bullets: string[]; stack: string }[];
  };
  education: { kicker: string; title: string; items: { t: string; spec: string; sub: string }[] };
  teaser: { title: string; line: string; cta: string };
  footer: { heading: string; copyHint: string; copied: string; links: string; qrCaption: string; updatedLabel: string; locked: string };
  download: { title: string; items: { fmt: string; hint: string; sub: string }[] };
  ats: { title: string; sub: string; summary: string; source: string; copyAll: string; copied: string; dlMd: string; dlTxt: string; close: string };
  modal: { architecture: string; highlights: string; metrics: string; openHint: string; close: string };
  process: ProcessLoc;
}

export const common: Common = {
  updated: "2026-06-15",
};

const processRu: ProcessLoc = {
  title: "Как сделан этот сайт",
  intro: "Этот сайт — пример моего процесса: цель, проектирование систем и решения веду я, реализацию беру у AI, ревьюю и интегрирую. Ниже — реальные шаги, через которые прошёл именно этот сайт: от резюме до деплоя.",
  rolesLabel: { me: "Я", ai: "AI" },
  steps: [
    { t: "Резюме", d: "Итеративно собрал структуру, формулировки и ключевые слова. Обычное резюме плюс машиночитаемая версия.", me: "правки и решения", ai: "черновики, структура", chips: ["Claude Code"] },
    { t: "Аудит проектов по git", d: "Прошли реальные репозитории, отсортировали по дате коммитов, отсеяли форки и заброшенное.", me: "отбор и проверка", ai: "git-лог, README, сводки", chips: ["git", "Claude Code"] },
    { t: "Позиционирование", d: "Fullstack-разработка на TypeScript и Go; разработка в связке с ИИ как основной метод доставки продуктов в продакшен. Прозрачное распределение ролей: цель и ключевые решения остаются за мной, реализация — за ИИ.", me: "стратегия и решения", ai: "формулировки", chips: ["Claude Code"] },
    { t: "Дизайн-бриф", d: "Детальное ТЗ: минимализм, тёплый беж, light/dark, RU/EN, две страницы. Несколько итераций.", me: "бриф и правки", ai: "проработка брифа", chips: ["Claude Code"] },
    { t: "Генерация дизайна", d: "Прогнал бриф через Claude Design — получил HTML/CSS-прототип и экспортировал бандл.", me: "ревью макетов", ai: "генерация UI", chips: ["Claude Design"] },
    { t: "Реализация на Vite + React + TS", d: "CSS-токены перенёс дословно, весь контент — в один типизированный data-файл (RU/EN), компоненты в TSX, роутинг на react-router (язык в URL: /ru, /en).", me: "проектирование систем и интеграция", ai: "код компонентов", chips: ["React", "Vite", "TypeScript", "react-router"] },
    { t: "Бэкенд и приватные данные", d: "Контакты и фото — приватные, за токеном в URL; их отдаёт Express-бэкенд, а не статика. Один контейнер: бэкенд раздаёт собранный фронт и приватные API.", me: "схема доступа и API", ai: "код сервера", chips: ["Node.js", "Express", "Docker"] },
    { t: "Проверка и отладка", d: "Сборка tsc + vite, запуск в браузере; нашёл и починил реальный баг (TDZ в reveal-хуке), проверил консоль и переключатели.", me: "тест-сценарии и ревью", ai: "фиксы", chips: ["tsc", "Vite preview"] },
    { t: "Деплой", d: "Single-container образ (Vite-сборка + Express-бэкенд). GitHub Actions собирает и пушит в GHCR, Coolify подхватывает по вебхуку.", me: "инфраструктура и настройка", ai: "Dockerfile, workflow", chips: ["Docker", "GitHub Actions", "GHCR", "Coolify"] },
  ],
  stackTitle: "Стек и инструменты",
  stack: [
    { label: "AI / процесс", items: ["Claude Code", "Claude Design", "модели Claude (Opus / Fable)", "MCP — SystemBridge"] },
    { label: "Фронтенд", items: ["React", "Vite", "TypeScript", "react-router", "CSS-токены"] },
    { label: "Бэкенд", items: ["Node.js", "Express", "API за токеном", "Docker"] },
    { label: "Проверка", items: ["tsc", "Vite preview", "браузерная консоль"] },
    { label: "Деплой", items: ["Docker", "GitHub Actions", "GHCR", "Coolify", "OpenGraph / SEO"] },
  ],
};

const processEn: ProcessLoc = {
  title: "How this site was built",
  intro: "This site is a sample of my process: I own the goal, the System Design and the decisions; AI does the implementation, I review and integrate. Below — the real steps this site went through, from CV to deploy.",
  rolesLabel: { me: "Me", ai: "AI" },
  steps: [
    { t: "CV", d: "Iteratively shaped the structure, wording and keywords. A normal CV plus a machine-readable version.", me: "edits & decisions", ai: "drafts, structure", chips: ["Claude Code"] },
    { t: "Project audit by git", d: "Walked the real repos, sorted by commit date, dropped forks and abandoned ones.", me: "selection & checks", ai: "git log, READMEs, summaries", chips: ["git", "Claude Code"] },
    { t: "Positioning", d: "Fullstack development in TypeScript and Go; AI-assisted development as the primary method of delivering products to production. A transparent division of roles: the goal and the key decisions remain mine, the implementation is the AI's.", me: "strategy & decisions", ai: "wording", chips: ["Claude Code"] },
    { t: "Design brief", d: "Detailed spec: minimal, warm sand, light/dark, RU/EN, two pages. Several iterations.", me: "brief & edits", ai: "brief shaping", chips: ["Claude Code"] },
    { t: "Design generation", d: "Ran the brief through Claude Design — got an HTML/CSS prototype and exported a handoff bundle.", me: "mockup review", ai: "UI generation", chips: ["Claude Design"] },
    { t: "Build on Vite + React + TS", d: "Ported CSS tokens verbatim, all content into one typed data file (RU/EN), components to TSX, routing on react-router (language in the URL: /ru, /en).", me: "System Design & integration", ai: "component code", chips: ["React", "Vite", "TypeScript", "react-router"] },
    { t: "Backend & private data", d: "Contacts and photo are private, behind a URL token — served by an Express backend, not static. One container: the backend serves the built frontend and the private APIs.", me: "access model & API", ai: "server code", chips: ["Node.js", "Express", "Docker"] },
    { t: "Verify & debug", d: "tsc + vite build, ran in the browser; found and fixed a real bug (TDZ in the reveal hook), checked console and toggles.", me: "test cases & review", ai: "fixes", chips: ["tsc", "Vite preview"] },
    { t: "Deploy", d: "Single-container image (Vite build + Express backend). GitHub Actions builds and pushes to GHCR, Coolify picks it up via webhook.", me: "infra & setup", ai: "Dockerfile, workflow", chips: ["Docker", "GitHub Actions", "GHCR", "Coolify"] },
  ],
  stackTitle: "Stack & tools",
  stack: [
    { label: "AI / process", items: ["Claude Code", "Claude Design", "Claude models (Opus / Fable)", "MCP — SystemBridge"] },
    { label: "Frontend", items: ["React", "Vite", "TypeScript", "react-router", "CSS tokens"] },
    { label: "Backend", items: ["Node.js", "Express", "token-gated API", "Docker"] },
    { label: "Verify", items: ["tsc", "Vite preview", "browser console"] },
    { label: "Deploy", items: ["Docker", "GitHub Actions", "GHCR", "Coolify", "OpenGraph / SEO"] },
  ],
};

/* ---- skills & competencies — industry keywords, English in both locales ---- */
const SKILL_GROUPS = [
  { label: "Frontend", items: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "MUI", "VKUI", "Telegram Mini Apps", "Capacitor"] },
  { label: "Backend", items: ["Node.js", "Express", "Fastify", "Hono", "Go", "chi", "REST API", "SSE", "BullMQ"] },
  { label: "Databases", items: ["PostgreSQL", "Drizzle ORM", "Redis", "DynamoDB"] },
  { label: "Infrastructure & DevOps", items: ["Docker", "GitHub Actions", "AWS", "pnpm", "Turborepo", "Prometheus", "Grafana"] },
  { label: "AI in the loop", items: ["Claude Code", "AI-assisted Development", "MCP", "Code Review", "System Integration"] },
  { label: "Mobile / Desktop", items: ["Capacitor", "Tauri", "Swift", "Kotlin"] },
];

const COMPETENCIES = [
  "Fullstack Development",
  "Web & Backend",
  "React / TypeScript",
  "Go / Node.js",
  "API & Integrations",
  "AI-assisted Development",
  "Telegram Mini Apps",
  "Shipping to Production",
];

export const ru: Locale = {
  lang: "ru",
  nav: { process: "Как сделан сайт", back: "На главную", download: "Скачать резюме", downloadShort: "Скачать", ats: "Версия для ATS / AI" },
  hero: {
    name: "Ринат Чалимов",
    title: "AI-native fullstack-разработчик",
    stack: "TypeScript · Go · Fullstack · AI-ассистированная разработка",
    pitch: "Fullstack-разработчик. Создаю веб-приложения и бэкенд-сервисы на TypeScript и Go — от интерфейса до серверной части и развёртывания. Разработку веду в связке с ИИ: определяю цель, направление и ключевые решения, реализацию делегирую ИИ-ассистенту, после чего выполняю ревью, интеграцию и отвечаю за стабильную работу продукта в продакшене. Обладаю целостным пониманием системы и при необходимости детально прорабатываю её отдельные части. Более двух лет коммерческого опыта.",
    statusPill: "Открыт к предложениям",
    location: "Екатеринбург, Россия · удалённо по всему миру",
    photoHint: "фото / портрет",
  },
  competencies: { kicker: "Компетенции", title: "Ключевые компетенции", items: COMPETENCIES },
  skills: { kicker: "Навыки", title: "Технические навыки", groups: SKILL_GROUPS },
  projects: {
    kicker: "Проекты",
    title: "Избранные проекты",
    roleLabel: "Роль",
    keyLabel: "Ключевые решения",
    stackLabel: "Стек",
    items: [
      { t: "SystemBridge", role: "Backend / Tooling Developer",
        d: "MCP-платформа для интеграции среды разработки, AI-агентов и Unreal Engine через единую шину инструментов: 21 плагин и ~440 инструментов.",
        key: ["21 плагин · ~440 инструментов под единым MCP-интерфейсом", "архитектура из ядра и подключаемых плагинов", "интеграция с Unreal Engine", "инструменты доступны AI-ассистентам через протокол MCP", "единая точка доступа к инструментам разработки"],
        tags: ["Go", "Python", "C++", "MCP", "Developer Tooling", "Unreal Engine", "Automation"],
        links: { live: "system-bridge-specification.clanvelt.com" } },
      { t: "SpecificationHub", role: "Fullstack Developer",
        d: "Платформа управления инженерными знаниями и техническими спецификациями для AI-assisted Development. Спецификации как Markdown-in-Git с MCP-first архитектурой и поддержкой multi-tenant; документирует 3+ крупных системы (SystemBridge, FXServer, Unreal Engine).",
        key: ["MCP-first архитектура", "инфраструктура инженерных знаний — Markdown-in-Git", "multi-tenant платформа", "документация для 3+ крупных систем", "технические спецификации как код"],
        tags: ["TypeScript", "React", "Node.js", "MCP", "multi-tenant", "Documentation"],
        links: { github: "github.com/o-codify/SpecificationHub", live: "system-bridge-specification.clanvelt.com" } },
      { t: "FXServer Platform", role: "Fullstack Developer",
        d: "Сервис централизованного управления и мониторинга для игрового сервера FXServer: отдельный управляющий бэкенд, сбор метрик и панель модерации.",
        key: ["отдельный управляющий бэкенд на Fastify (в своём контейнере)", "система из 73 компонентов", "сбор метрик на Prometheus", "панель модерации и вход через Discord OAuth", "CI/CD на GitHub Actions"],
        tags: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "React", "C#", "Prometheus", "Docker", "CI/CD"],
        links: {} },
      { t: "Resume Site", role: "Fullstack Developer",
        d: "Персональная платформа резюме и портфолио: единый типизированный источник контента → страница и 4 формата экспорта (PDF / TXT / Markdown / JSON). SPA на React + Vite + TS и бэкенд на Express в одном Docker-контейнере; приватные данные за токеном.",
        key: ["один источник контента (RU/EN) → 4 формата экспорта", "бэкенд с доступом по токену для приватных данных", "клиентский роутинг, i18n, light/dark, реальный QR", "деплой в одном контейнере"],
        tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "Docker"],
        links: { github: "github.com/o-codify/resume-site" } },
      { t: "Family Todo", role: "Fullstack Developer",
        d: "Система семейного планирования и управления задачами внутри Telegram. Система реального времени: событийные компоненты и обработка очередей; Mini App и бот на grammY с интеграцией Google Calendar.",
        key: ["системы реального времени через SSE", "обработка очередей на BullMQ", "событийные компоненты", "экосистема Telegram — Mini App и бот на grammY", "бэкенд на Hono + Drizzle ORM"],
        tags: ["TypeScript", "React", "Hono", "PostgreSQL", "Redis", "Drizzle ORM", "BullMQ", "SSE", "grammY"],
        links: { github: "github.com/o-codify/my-family-todo-tg-bot", live: "t.me/MyFamilyTodoBot" } },
      { t: "Yandex MapKit Plugin", role: "Plugin Developer",
        d: "Инфраструктурный компонент: Capacitor-плагин с нативными мостами под 2 платформы (iOS/Android) для кроссплатформенной интеграции Yandex MapKit.",
        key: ["нативные мосты под iOS (Swift) и Android (Kotlin)", "кроссплатформенная интеграция", "5 нативных возможностей: карта, камера, маршруты, полилинии, плейсмарки", "разработка плагина с нуля"],
        tags: ["Capacitor", "TypeScript", "Swift", "Kotlin", "Native Bridges"],
        links: { github: "github.com/o-codify/capacitor-yandex-mapkit" } },
      { t: "Clanvelt", role: "Fullstack / Desktop Developer",
        d: "Десктопная платформа для коммуникации в реальном времени: голосовая инфраструктура на LiveKit и нативная оболочка на Tauri.",
        key: ["десктопная платформа на Tauri", "коммуникация в реальном времени", "голосовая инфраструктура на LiveKit", "бэкенд на Go, фронтенд на React"],
        tags: ["Go", "chi", "PostgreSQL", "Redis", "React", "TypeScript", "Tauri", "Rust", "LiveKit"],
        links: { github: "github.com/o-codify/voice-chat", live: "clanvelt.com" } },
      { t: "Ride-hailing App", role: "Mobile / Frontend Developer",
        d: "Кросс-платформенное мобильное приложение такси (iOS/Android): карта, геолокация, маршрутизация и оплата.",
        key: ["React + Capacitor под iOS/Android", "интеграция Yandex MapKit (собственный плагин)", "4 ключевых сценария: заказ, маршрут, геолокация, оплата"],
        tags: ["React", "TypeScript", "Capacitor", "Yandex MapKit"],
        links: {} },
      { t: "Outline VPN Access Platform", role: "Backend Developer",
        d: "Telegram-платформа для выдачи Outline VPN-ключей по промокодам: погашение промокодов, управление жизненным циклом ключей (срок действия, автоудаление) и админ-панель.",
        key: ["выдача Outline VPN-ключей по промокодам", "управление жизненным циклом ключей", "фоновое автоудаление по истечении срока", "PostgreSQL и Redis для хранения и фоновых процессов"],
        tags: ["Go", "PostgreSQL", "Redis", "Telegram Bot API", "Outline VPN"],
        links: {} },
      { t: "VK Mini App «Расписание ХМТПК»", role: "Fullstack Developer",
        d: "VK Mini App для расписания студентов колледжа: быстрый клиент, офлайн-кэш и интерфейс в нативном стиле VK.",
        key: ["клиент на React + TypeScript", "офлайн-кэш для доступа без стабильного подключения", "интерфейс на VKUI в стиле VK Mini Apps"],
        tags: ["React", "TypeScript", "VKUI", "Go", "chi", "Redis", "goquery"],
        links: { live: "vk.com/hmtpk_app", github: "github.com/chazari-x/vkMiniApp-HMTPK-Schedule-v2" } },
    ],
  },
  exp: {
    kicker: "Опыт",
    title: "Коммерческий опыт",
    commercialLabel: "коммерческого опыта · TypeScript · Go · Fullstack Development",
    commercial: "2 года 4 месяца",
    jobs: [
      {
        company: "Salesautomators", role: "TypeScript Fullstack Developer",
        period: "окт 2024 — дек 2025", duration: "1 год 3 мес",
        bullets: [
          "Полный цикл разработки продукта: с нуля вывел 2 веб-продукта — платформу онлайн-курсов и клиентский портал интернет-магазина.",
          "Ответственность за фронтенд и бэкенд: React + TypeScript на фронте, Node.js (AWS Lambda) на бэкенде; DynamoDB, S3, PostgreSQL.",
          "Миграция: перевёл платформу курсов на собственный бэкенд (Express + PostgreSQL); перенос данных из legacy-систем.",
          "Ответственность за стабильность и поддержку продукта.",
          "Использовал AI-assisted Development для ускорения разработки, миграции и поддержки продукта.",
        ],
        stack: "TypeScript, React, Node.js, AWS (Lambda, API Gateway), DynamoDB, S3, PostgreSQL",
      },
      {
        company: "LTD Comfort", role: "Go Backend Developer",
        period: "июль 2023 — июль 2024", duration: "1 год 1 мес",
        bullets: [
          "Бэкенд-сервисы на Go: серверная логика и разработка API.",
          "Оптимизация производительности, тестирование и отладка сервисов.",
          "Поддержка бэкенд-сервисов в production (сервис такси).",
        ],
        stack: "Go, PostgreSQL, REST API",
      },
    ],
  },
  education: {
    kicker: "Образование",
    title: "Образование",
    items: [
      { t: "Яндекс Практикум", spec: "Go-разработчик", sub: "2023" },
      { t: "Ханты-Мансийский технолого-педагогический колледж", spec: "Информационные системы и программирование (09.02.07)", sub: "2024" },
    ],
  },
  teaser: {
    title: "Любопытно, как сделан этот сайт?",
    line: "Этот сайт — пример моего процесса: цель и проектирование систем веду я, реализацию — AI.",
    cta: "Как сделан сайт",
  },
  footer: {
    heading: "Контакты",
    copyHint: "копировать",
    copied: "Скопировано",
    links: "Ссылки",
    qrCaption: "Открыть на телефоне",
    updatedLabel: "Обновлено",
    locked: "Доступны по прямой ссылке",
  },
  download: {
    title: "Скачать резюме",
    items: [
      { fmt: "PDF", hint: "печатный A4", sub: ".pdf" },
      { fmt: "TXT", hint: "для job-бордов / ATS", sub: ".txt" },
      { fmt: "Markdown", hint: "для разработчиков и AI", sub: ".md" },
      { fmt: "JSON Resume", hint: "машиночитаемый формат", sub: ".json" },
      { fmt: "DOCX", hint: "для кадровых систем", sub: ".docx" },
    ],
  },
  ats: {
    title: "Версия для ATS / AI",
    sub: "Машиночитаемый текст — скопируйте или скачайте.",
    summary: "О себе",
    source: "Актуальная версия",
    copyAll: "Скопировать всё",
    copied: "Скопировано",
    dlMd: "Скачать .md",
    dlTxt: "Скачать .txt",
    close: "Закрыть",
  },
  modal: { architecture: "Архитектура", highlights: "Ключевые моменты", metrics: "Масштаб", openHint: "Подробнее", close: "Закрыть" },
  process: processRu,
};

export const en: Locale = {
  lang: "en",
  nav: { process: "How it was built", back: "Back home", download: "Download CV", downloadShort: "Download", ats: "ATS / AI version" },
  hero: {
    name: "Rinat Chalimov",
    title: "AI-native Fullstack Developer",
    stack: "TypeScript · Go · Fullstack · AI-assisted Development",
    pitch: "Fullstack developer. I build web applications and backend services in TypeScript and Go — from the interface through the server to deployment. I develop in close collaboration with AI: I define the goal, the direction and the key decisions, delegate the implementation to an AI assistant, then review, integrate and take ownership of the product's stable operation in production. I maintain a holistic understanding of the system and work through its individual parts in depth when required. Over two years of commercial experience.",
    statusPill: "Open to opportunities",
    location: "Yekaterinburg, Russia · Remote Worldwide",
    photoHint: "photo / portrait",
  },
  competencies: { kicker: "Competencies", title: "Core Competencies", items: COMPETENCIES },
  skills: { kicker: "Skills", title: "Technical Skills", groups: SKILL_GROUPS },
  projects: {
    kicker: "Projects",
    title: "Selected Projects",
    roleLabel: "Role",
    keyLabel: "Key decisions",
    stackLabel: "Stack",
    items: [
      { t: "SystemBridge", role: "Backend / Tooling Developer",
        d: "MCP platform integrating the dev environment, AI agents and Unreal Engine through a unified tool bus: 21 plugins and ~440 integrated tools.",
        key: ["21 plugins · ~440 tools under one MCP interface", "a core-plus-plugins architecture", "Unreal Engine integration", "tools exposed to AI assistants over the MCP protocol", "a single entry point to development tools"],
        tags: ["Go", "Python", "C++", "MCP", "Developer Tooling", "Unreal Engine", "Automation"],
        links: { live: "system-bridge-specification.clanvelt.com" } },
      { t: "SpecificationHub", role: "Fullstack Developer",
        d: "A platform for managing engineering knowledge and technical specifications for AI-assisted workflows. Specs as Markdown-in-Git with an MCP-first architecture and multi-tenant; documents 3+ large systems (SystemBridge, FXServer, Unreal Engine).",
        key: ["MCP-first architecture", "knowledge infrastructure — Markdown-in-Git", "multi-tenant platform", "documentation for 3+ large systems", "technical specifications as code"],
        tags: ["TypeScript", "React", "Node.js", "MCP", "multi-tenant", "Documentation"],
        links: { github: "github.com/o-codify/SpecificationHub", live: "system-bridge-specification.clanvelt.com" } },
      { t: "FXServer Platform", role: "Fullstack Developer",
        d: "A service for centralized management and monitoring of the FXServer game server: a separate management backend, metrics collection and a moderation panel.",
        key: ["a separate Fastify management backend (in its own container)", "a system of 73 components", "metrics collection with Prometheus", "moderation panel with Discord OAuth login", "CI/CD on GitHub Actions"],
        tags: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "React", "C#", "Prometheus", "Docker", "CI/CD"],
        links: {} },
      { t: "Resume Site", role: "Fullstack Developer",
        d: "A personal résumé and portfolio platform: one typed content source → page and 4 export formats (PDF / TXT / Markdown / JSON). React + Vite + TS SPA and an Express backend in one Docker container; private data behind a URL token.",
        key: ["one content source (RU/EN) → 4 export formats", "token-gated backend for private data", "client-side routing, i18n, light/dark, real QR", "single-container deploy"],
        tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "Docker"],
        links: { github: "github.com/o-codify/resume-site" } },
      { t: "Family Todo", role: "Fullstack Developer",
        d: "A family planning and task-management product inside Telegram. A realtime system: event-driven components and queue processing; Mini App + grammY bot with Google Calendar integration.",
        key: ["realtime systems via SSE", "queue processing on BullMQ", "event-driven components", "Telegram ecosystem — Mini App + grammY bot", "backend on Hono + Drizzle ORM"],
        tags: ["TypeScript", "React", "Hono", "PostgreSQL", "Redis", "Drizzle ORM", "BullMQ", "SSE", "grammY"],
        links: { github: "github.com/o-codify/my-family-todo-tg-bot", live: "t.me/MyFamilyTodoBot" } },
      { t: "Yandex MapKit Plugin", role: "Plugin Developer",
        d: "An infrastructure component: a Capacitor plugin with native bridges across 2 platforms (iOS/Android) for cross-platform Yandex MapKit integration.",
        key: ["native bridges for iOS (Swift) and Android (Kotlin)", "cross-platform integration", "5 native capabilities: map, camera, routes, polylines, placemarks", "plugin development from scratch"],
        tags: ["Capacitor", "TypeScript", "Swift", "Kotlin", "Native Bridges"],
        links: { github: "github.com/o-codify/capacitor-yandex-mapkit" } },
      { t: "Clanvelt", role: "Fullstack / Desktop Developer",
        d: "A desktop platform for real-time communication with voice infrastructure on LiveKit and a native Tauri shell.",
        key: ["desktop platform on Tauri", "real-time communication", "voice infrastructure on LiveKit", "backend on Go, frontend on React"],
        tags: ["Go", "chi", "PostgreSQL", "Redis", "React", "TypeScript", "Tauri", "Rust", "LiveKit"],
        links: { github: "github.com/o-codify/voice-chat", live: "clanvelt.com" } },
      { t: "Ride-hailing App", role: "Mobile / Frontend Developer",
        d: "A cross-platform taxi app (iOS/Android): map, geolocation, routing and payment.",
        key: ["React + Capacitor on iOS/Android", "Yandex MapKit integration (own plugin)", "4 core flows: ordering, routing, geolocation, payment"],
        tags: ["React", "TypeScript", "Capacitor", "Yandex MapKit"],
        links: {} },
      { t: "Outline VPN Access Platform", role: "Backend Developer",
        d: "A Telegram platform issuing Outline VPN keys by promo code: promo redemption, key lifecycle management (expiry, auto-removal) and an admin panel.",
        key: ["Outline VPN key issuance by promo code", "key lifecycle management", "background auto-removal of expired keys", "PostgreSQL and Redis for storage and background jobs"],
        tags: ["Go", "PostgreSQL", "Redis", "Telegram Bot API", "Outline VPN"],
        links: {} },
      { t: "VK Mini App — HMTPK Schedule", role: "Fullstack Developer",
        d: "A VK Mini App for a college schedule with a fast client, offline cache and a native VK-style interface.",
        key: ["client on React + TypeScript", "offline cache for schedule access without a stable connection", "VKUI interface following VK Mini Apps UX"],
        tags: ["React", "TypeScript", "VKUI", "Go", "chi", "Redis", "goquery"],
        links: { live: "vk.com/hmtpk_app", github: "github.com/chazari-x/vkMiniApp-HMTPK-Schedule-v2" } },
    ],
  },
  exp: {
    kicker: "Experience",
    title: "Commercial Experience",
    commercialLabel: "of commercial experience · TypeScript · Go · Fullstack Development",
    commercial: "2 yrs 4 mos",
    jobs: [
      {
        company: "Salesautomators", role: "TypeScript Fullstack Developer",
        period: "Oct 2024 — Dec 2025", duration: "1 yr 3 mos",
        bullets: [
          "Full product delivery: built 2 web products from scratch — an online-courses platform and a store client portal.",
          "Frontend and backend ownership: React + TypeScript on the front, Node.js (AWS Lambda) on the back; DynamoDB, S3, PostgreSQL.",
          "Migration: moved the courses platform to a dedicated backend (Express + PostgreSQL); legacy data migration.",
          "Production systems: ownership of stability and support in production.",
          "Used an AI-assisted engineering workflow to speed up development, migration and product support.",
        ],
        stack: "TypeScript, React, Node.js, AWS (Lambda, API Gateway), DynamoDB, S3, PostgreSQL",
      },
      {
        company: "LTD Comfort", role: "Go Backend Developer",
        period: "Jul 2023 — Jul 2024", duration: "1 yr 1 mo",
        bullets: [
          "Backend services in Go: server logic and API development.",
          "Performance optimization, testing and debugging.",
          "Production support of backend services (a taxi service).",
        ],
        stack: "Go, PostgreSQL, REST API",
      },
    ],
  },
  education: {
    kicker: "Education",
    title: "Education",
    items: [
      { t: "Yandex Practicum", spec: "Go Developer", sub: "2023" },
      { t: "Khanty-Mansiysk College of Technology and Pedagogy", spec: "Information Systems and Programming", sub: "2024" },
    ],
  },
  teaser: {
    title: "Curious how this was built?",
    line: "This site is a sample of my process: I own the goal and System Design, AI does the build.",
    cta: "How it was built",
  },
  footer: {
    heading: "Contacts",
    copyHint: "copy",
    copied: "Copied",
    links: "Links",
    qrCaption: "Open on phone",
    updatedLabel: "Updated",
    locked: "Available via a direct link",
  },
  download: {
    title: "Download CV",
    items: [
      { fmt: "PDF", hint: "print-ready A4", sub: ".pdf" },
      { fmt: "TXT", hint: "for job boards / ATS", sub: ".txt" },
      { fmt: "Markdown", hint: "for developers and AI", sub: ".md" },
      { fmt: "JSON Resume", hint: "machine-readable", sub: ".json" },
      { fmt: "DOCX", hint: "for HR systems", sub: ".docx" },
    ],
  },
  ats: {
    title: "ATS / AI version",
    sub: "Machine-readable plain text — copy or download.",
    summary: "Summary",
    source: "Live version",
    copyAll: "Copy all",
    copied: "Copied",
    dlMd: "Download .md",
    dlTxt: "Download .txt",
    close: "Close",
  },
  modal: { architecture: "Architecture", highlights: "Highlights", metrics: "Scale", openHint: "Details", close: "Close" },
  process: processEn,
};

/* ============================================================
   PROJECT DETAILS — deeper technical write-up per project, shown in the
   modal. Indexed to match the order of projects.items (same order in RU/EN).
   Compiled from the actual repositories.
   ============================================================ */
const DETAILS_RU: ProjectDetails[] = [
  {
    summary: "Локальный демон, который даёт AI-агентам (Claude Code, Cursor, Claude Desktop) структурированный доступ к среде разработки через MCP. Заменяет сырые CLI-команды одним структурированным вызовом — экономит токены и убирает парсинг форматов.",
    architecture: "Архитектура «ядро + плагины»: тонкое ядро-роутер по протоколу MCP оркестрирует 21 плагин, каждый — отдельный процесс по stdio. Единый шлюз discover() параллельно опрашивает активные плагины; плагин включается по декларативным триггерам (файлы, процессы, директории). Ниже по потоку — фильтр приватности, который вычищает секреты до выдачи AI.",
    highlights: [
      "21 плагин под единым MCP-интерфейсом, ~440 инструментов суммарно",
      "Плагин sb-unreal — 216 инструментов: Blueprint K2Node, Material-графы, UMG, Sequencer (Python + опциональный C++-компаньон под UE 5.7)",
      "SDK плагинов: манифесты генерируются из Go-структур, декларативные права и риск-метки",
      "Мультибаза: Postgres, MySQL, SQLite, Redis с интроспекцией схемы и транзакциями",
      "Интеллект по коду: мост к LSP (gopls), семантический поиск на SQLite FTS5 + BM25",
      "Браузерная автоматизация через Chrome DevTools Protocol",
      "Безопасность: фильтр секретов (gitleaks-паттерны, DPAPI), аудит-лог в JSONL, изоляция плагинов через Windows Job Objects",
    ],
    metrics: ["21 плагин", "~440 инструментов", "256 Go-файлов", "sb-unreal: 216 инструментов"],
  },
  {
    summary: "Платформа управления инженерными знаниями: технические спецификации хранятся как Markdown в Git и отдаются через MCP, чтобы AI-агенты могли их читать и безопасно предлагать правки. Решает задачу хранения и доставки инженерных знаний в AI-ассистированную разработку.",
    architecture: "Git-backed Markdown: каждая правка AI — предложение в ветку (ai/<тема>), которое человек принимает в ревью; дефолтная ветка защищена. Доступ — через MCP-инструменты (чтение, поиск, секционные правки, ветки, линт). Мультитенантность: один сервис обслуживает несколько спецификаций и доменов.",
    highlights: [
      "Markdown-in-Git как источник истины: версионирование и история через Git",
      "Каждая запись AI — предложение в ветку, которое человек принимает в Review",
      "MCP-инструменты: чтение, поиск, секционные правки (append/replace/patch), атомарный edit, метаданные, линт",
      "Ветки и синхронизация: create / sync / list, список предложений к ревью",
      "Мультитенантность: один сервис обслуживает несколько спецификаций (SystemBridge, игровые проекты, Unreal Engine)",
      "Картинки и ассеты внутри спецификаций",
    ],
    metrics: ["MCP-first архитектура", "обслуживает несколько спецификаций", "Markdown-in-Git"],
  },
  {
    summary: "Внутренний сервис управления для инфраструктуры игровых серверов FiveM: единое управление жизненным циклом сервера, мониторинг в реальном времени и общий UX в вебе, в игре и в Discord.",
    architecture: "Трёхуровневая схема: игровой сервер (FiveM + C#-слой FXBridge), отдельный управляющий бэкенд на Fastify в своём контейнере (переживает рестарты игрового сервера) и общая база PostgreSQL. Он независимо опрашивает здоровье сервера, собирает метрики Prometheus, отдаёт REST-API модерации и OAuth-вход через Discord с доступом по ролям.",
    highlights: [
      "Мониторинг здоровья вне процесса игрового сервера — ловит зависания, а не только краши",
      "Метрики Prometheus + история в PostgreSQL для Grafana",
      "OAuth-вход через Discord с доступом по ролям (на чтение и на изменение)",
      "REST-API модерации за токеном: kick, warn, ban, whitelist, архивация миров",
      "Единая дизайн-система на 6 UI-пакетов: веб-панель, внутриигровой NUI, экран загрузки, форум, редактор воркфлоу",
      "C#-слой FXBridge: рефлексия и debug-хуки между Lua/JS-логикой игры и .NET",
      "CI/CD на GitHub Actions, деплой в Docker",
    ],
    metrics: ["управляющий бэкенд: 24 модуля", "6 UI-пакетов", "C#-слой: 9 модулей", "Prometheus + PostgreSQL"],
  },
  {
    summary: "Персональная платформа резюме и портфолио: единый типизированный источник контента (RU/EN) превращается в человеческую страницу, машиночитаемую ATS/AI-версию и экспорты. Один контейнер: фронт плюс бэкенд.",
    architecture: "SPA на React + Vite + TypeScript; весь контент — один типизированный data-файл, из него собираются страница, ATS-текст и экспорты. Бэкенд на Express в том же контейнере отдаёт собранный фронт и приватные API (контакты, фото) за токеном в URL. Язык — в адресе (/ru, /en).",
    highlights: [
      "Один источник контента → страница, ATS/AI-версия и 4 формата экспорта (PDF, TXT, Markdown, JSON Resume)",
      "Приватные контакты и фото за токеном (?k=) — отдаёт бэкенд, в статике их нет",
      "Язык в URL (/ru, /en), клиентский роутинг, две темы, реальный QR текущей ссылки",
      "Один Docker-контейнер: Express раздаёт фронт и приватные API",
      "CI/CD: GitHub Actions → GHCR → Coolify по вебхуку",
      "ErrorBoundary плюс boot-fallback: видимая ошибка вместо белого экрана",
    ],
    metrics: ["1 источник контента (RU/EN)", "4 формата экспорта", "3 страницы", "single-container"],
  },
  {
    summary: "Продукт для семейного планирования и задач внутри Telegram: Mini App для совместной работы в реальном времени плюс бот на grammY для уведомлений. Семьи координируют дела, отмечают выполнение, получают награды и синхронизируются с календарём.",
    architecture: "TypeScript-монорепо (pnpm + Turborepo) из трёх приложений: API на Hono, бот на grammY и Mini App на React + Vite. API работает с PostgreSQL, а Redis даёт и pub/sub для realtime (SSE), и очередь BullMQ для асинхронных уведомлений. Mini App авторизуется через Telegram initData (HMAC), общая типобезопасность — через схемы Zod.",
    highlights: [
      "Realtime через SSE: поток на семью на Redis pub/sub с heartbeat для обратных прокси",
      "Очередь BullMQ: дайджесты по расписанию, отложенные напоминания, синхронизация с Google Calendar (ретраи с экспоненциальной задержкой)",
      "Drizzle ORM, схема-first миграции — 22 таблицы (семьи, задачи, награды, OAuth-токены, списки покупок)",
      "Двусторонняя синхронизация с Google Calendar: OAuth, отдельный календарь на пользователя, токены шифруются AES-256-GCM",
      "Хранение фото через Telegram Bot API (file_id), без S3",
      "Событийные мутации: инвалидация кэша рассылается всем подключённым SSE-клиентам",
      "Роли Owner/Adult/Child с гранулярным ACL, встроенный i18n (RU/EN)",
    ],
    metrics: ["22 таблицы БД", "3 приложения в монорепо", "13+ экранов Mini App", "до 99 участников семьи"],
  },
  {
    summary: "Кроссплатформенный Capacitor-плагин, пробрасывающий SDK Yandex MapKit в веб-приложения на iOS и Android. Даёт единый TypeScript-API для встраивания интерактивных карт с навигацией и геовизуализацией в нативные мобильные приложения на Capacitor.",
    architecture: "Три слоя Capacitor: TypeScript-интерфейс с promise-API для веб-кода; нативный iOS-слой на Swift поверх Yandex MapKit SDK с обработкой событий; нативный Android-слой на Kotlin с эквивалентной логикой и управлением потоками. Вызовы JS мостом Capacitor транслируются в нативный код, события (тапы, смена камеры) асинхронно прилетают обратно в веб.",
    highlights: [
      "14 методов: инициализация, управление картой, камерой, плейсмарками, полилиниями, построение маршрутов",
      "Камера: анимированное позиционирование (smooth / linear / none), зум, азимут, наклон",
      "Плейсмарки с кастомными Base64-PNG-иконками и поворотом по направлению",
      "Полилинии: цвет (hex), толщина, многоточечная геометрия",
      "Маршрутизация: авто / пешком / транзит с дистанцией (км) и временем (мин)",
      "4 типа событий: тап по карте, тап по плейсмарку, смена позиции камеры, отрисовка карты",
    ],
    metrics: ["14 методов плагина", "4 типа событий", "2 платформы (iOS, Android)", "3 типа маршрутов"],
  },
  {
    summary: "Десктопная платформа для общения в реальном времени в духе Discord: голос, текст и друзья в нативном приложении. Голосовая инфраструктура на LiveKit (SFU), организация по серверам и каналам.",
    architecture: "Три уровня: Go-бэкенд (роутер chi) с WebSocket поверх PostgreSQL 16 и Redis 7; LiveKit для SFU-маршрутизации голоса; React-фронт по REST и WebSocket в нативной оболочке Tauri v2. Кроссинстансные события — через Redis pub/sub и Streams; обновление десктопа — собственный Rust-лаунчер с проверкой подписи.",
    highlights: [
      "Голос на LiveKit (SFU): шумоподавление RNNoise/Krisp, громкость по пользователю (0–200%), распределённые блокировки на параллельный join",
      "RBAC: 14-битная маска прав, иерархия ролей, переопределения на уровне канала, пересчёт в реальном времени",
      "Кроссинстансные сообщения через Redis pub/sub плюс Streams (окно 5 минут на переподключение)",
      "JWT: access 15 минут, refresh 7 дней (bcrypt, до 10 на пользователя, авто-ротация)",
      "Блочный контент описаний серверов (Markdown, таблицы, эмбеды) с визуальным редактором",
      "Автообновление десктопа: проверка подписи minisign, атомарная замена файлов, сборка в GitHub Actions → S3",
    ],
    metrics: ["16 таблиц БД", "22 миграции", "14 прав в маске", "до 200 каналов / 50 ролей на сервер"],
  },
  {
    summary: "Кроссплатформенное мобильное приложение такси для iOS/Android: карта, геолокация, маршрутизация и оплата. Клиент на React + Capacitor с интеграцией собственного плагина Yandex MapKit.",
    architecture: "React + Capacitor под обе платформы из одного кода; карта и геолокация — через собственный плагин Yandex MapKit (см. отдельный проект). Экраны заказа поездки, построения маршрута, отслеживания геолокации и оплаты.",
    highlights: [
      "React + Capacitor — один код под iOS и Android",
      "Интеграция собственного плагина Yandex MapKit (карта, маршруты, геолокация)",
      "4 ключевых сценария: заказ, маршрут, геолокация, оплата",
      "Нативные возможности карты через мост Capacitor",
    ],
    metrics: ["iOS + Android", "4 ключевых сценария", "React + Capacitor"],
  },
  {
    summary: "Telegram-платформа для выдачи Outline VPN-ключей по промокодам: погашение промокодов, управление жизненным циклом ключей (срок, автоудаление) и админ-панель. Go на long-polling, PostgreSQL и Redis.",
    architecture: "Модульная схема с DI: long-polling-апдейтер (gotgbot/v2) раздаёт события доменным хендлерам; все обёрнуты в per-user rate-limit. FSM-состояние пользователя — в Redis; фоновый воркер раз в час чистит истёкшие ключи в Outline API и в БД. Хранение — 4 таблицы PostgreSQL (серверы, ключи, промокоды, админы).",
    highlights: [
      "Per-user rate-limit (3 запроса/с, burst 5) с авто-очисткой неактивных через 30 минут",
      "FSM через Redis: последнее нажатие хранится по Telegram-ID — многошаговые сценарии без раздувания сессий",
      "Фоновый воркер раз в час: удаляет истёкшие ключи из Outline API и БД с таймаутами на graceful shutdown",
      "Типобезопасная обёртка над Outline API (создание/удаление ключей)",
      "Админ-хендлеры через функциональные фильтры-предикаты, без отдельного middleware",
      "Health/readiness-пробы (/healthz, /readyz) для оркестратора",
    ],
    metrics: ["4 доменные модели", "~2000 строк Go", "14 тест-файлов", "проверка ключей раз в час"],
  },
  {
    summary: "VK Mini App для расписания студентов и преподавателей колледжа (ХМТПК): мобильный просмотр расписания прямо во ВКонтакте, без отдельного сайта. Fullstack: фронтенд на VKUI плюс собственный backend на Go.",
    architecture: "Фронтенд — SPA на React 18 + VKUI с hash-роутером по 11 панелям (моё расписание, по группе, по преподавателю и др.); авторизация через VK Bridge, кэш расписания в localStorage с TTL (офлайн без service worker). Бэкенд — отдельный сервис на Go (chi): парсит сайт расписания колледжа пакетом hmtpk_parser (на goquery), кэширует в Redis и отдаёт группы, преподавателей, расписание и объявления.",
    highlights: [
      "Собственный backend на Go (chi): парсинг HTML-расписания колледжа (пакет hmtpk_parser на goquery) с кэшем в Redis, 4 эндпоинта",
      "Два режима: расписание по группе и по преподавателю с сохранением предпочтений через VK Bridge",
      "Офлайн-кэш на localStorage с разными TTL — недавно открытое доступно без сети",
      "Слияние подгрупп: уроки, разделённые между подгруппами, объединяются при отрисовке",
      "Нативный UI на VKUI 6 с тёмной/светлой темой под систему ВКонтакте",
      "Онбординг из 7 слайдов, авто-вступление в группу, добавление на главный экран через VK Bridge",
    ],
    metrics: ["fullstack: VKUI + Go", "11 экранов", "Go-бэкенд: chi + Redis, 4 эндпоинта", "офлайн-кэш"],
  },
];

const DETAILS_EN: ProjectDetails[] = [
  {
    summary: "A local daemon that gives AI agents (Claude Code, Cursor, Claude Desktop) structured access to the dev environment over MCP. It replaces raw CLI commands with a single structured call — saving tokens and removing format parsing.",
    architecture: "A core-plus-plugins architecture: a thin MCP-router core orchestrates 21 plugins, each a separate process over stdio. A single discover() gateway fans out to active plugins in parallel; a plugin activates via declarative triggers (files, processes, directories). A downstream privacy filter scrubs secrets before output reaches the AI.",
    highlights: [
      "21 plugins under one MCP interface, ~440 tools in total",
      "sb-unreal plugin — 216 tools: Blueprint K2Node, Material graphs, UMG, Sequencer (Python + optional C++ companion for UE 5.7)",
      "Plugin SDK: manifests generated from Go structs, declarative permissions and risk labels",
      "Multi-database: Postgres, MySQL, SQLite, Redis with schema introspection and transactions",
      "Code intelligence: LSP bridge (gopls), semantic search on SQLite FTS5 + BM25",
      "Browser automation via the Chrome DevTools Protocol",
      "Security: secret filter (gitleaks patterns, DPAPI), JSONL audit log, plugin isolation via Windows Job Objects",
    ],
    metrics: ["21 plugins", "~440 tools", "256 Go files", "sb-unreal: 216 tools"],
  },
  {
    summary: "An engineering knowledge platform: technical specifications are stored as Markdown in Git and served over MCP so AI agents can read them and safely propose edits. It solves storing and delivering engineering knowledge into an AI-assisted workflow.",
    architecture: "Git-backed Markdown: every AI edit is a proposal on a branch (ai/<topic>) that a human accepts in review; the default branch is protected. Access is via MCP tools (read, search, section edits, branches, lint). Multi-tenant: one service hosts several specifications and domains.",
    highlights: [
      "Markdown-in-Git as the source of truth: versioning and history through Git",
      "Every AI write is a branch proposal a human accepts in Review",
      "MCP tools: read, search, section edits (append/replace/patch), atomic edit, metadata, lint",
      "Branches and sync: create / sync / list, plus a suggestions list for review",
      "Multi-tenant: one service hosts multiple specifications (SystemBridge, game projects, Unreal Engine)",
      "Images and assets inside specifications",
    ],
    metrics: ["MCP-first architecture", "hosts multiple specifications", "Markdown-in-Git"],
  },
  {
    summary: "An internal management service for FiveM game-server infrastructure: unified server lifecycle management, real-time monitoring, and one UX across web, in-game and Discord.",
    architecture: "A three-tier design: the game server (FiveM + the FXBridge C# layer), a separate Fastify management backend in its own container (it survives game-server restarts), and a shared PostgreSQL database. It independently polls server health, collects Prometheus metrics, and exposes a moderation REST API plus role-gated Discord OAuth login.",
    highlights: [
      "Out-of-process health monitoring — catches hangs, not just crashes",
      "Prometheus metrics + history in PostgreSQL for Grafana",
      "Discord OAuth login with role-gated access (read and mutate)",
      "Token-guarded moderation REST API: kick, warn, ban, whitelist, world archival",
      "One design system across 6 UI packages: web panel, in-game NUI, loading screen, forum, workflow editor",
      "FXBridge C# layer: reflection and debug hooks between Lua/JS game logic and .NET",
      "CI/CD on GitHub Actions, Docker deploy",
    ],
    metrics: ["management backend: 24 modules", "6 UI packages", "C# layer: 9 modules", "Prometheus + PostgreSQL"],
  },
  {
    summary: "A personal résumé and portfolio platform: one typed content source (RU/EN) turns into a human page, a machine-readable ATS/AI version and exports. One container: frontend plus backend.",
    architecture: "A React + Vite + TypeScript SPA; all content lives in one typed data file that produces the page, the ATS text and the exports. An Express backend in the same container serves the built frontend and the private APIs (contacts, photo) behind a URL token. Language is in the URL (/ru, /en).",
    highlights: [
      "One content source → page, ATS/AI version and 4 export formats (PDF, TXT, Markdown, JSON Resume)",
      "Private contacts and photo behind a token (?k=) — served by the backend, never in the static bundle",
      "Language in the URL (/ru, /en), client-side routing, two themes, real QR of the current link",
      "One Docker container: Express serves the frontend and the private APIs",
      "CI/CD: GitHub Actions → GHCR → Coolify via webhook",
      "ErrorBoundary plus a boot fallback: a visible error instead of a blank screen",
    ],
    metrics: ["1 content source (RU/EN)", "4 export formats", "3 pages", "single-container"],
  },
  {
    summary: "A family planning and task-management product inside Telegram: a Mini App for real-time collaboration plus a grammY bot for notifications. Families coordinate chores, track completion, earn rewards and sync with a calendar.",
    architecture: "A TypeScript monorepo (pnpm + Turborepo) of three apps: an API on Hono, a grammY bot, and a React + Vite Mini App. The API talks to PostgreSQL, while Redis provides both pub/sub for realtime (SSE) and a BullMQ queue for async notifications. The Mini App authenticates via Telegram initData (HMAC); shared type safety comes from Zod schemas.",
    highlights: [
      "Realtime via SSE: a per-family stream over Redis pub/sub with a heartbeat for reverse proxies",
      "BullMQ queue: scheduled digests, delayed reminders, Google Calendar sync (retries with exponential backoff)",
      "Drizzle ORM, schema-first migrations — 22 tables (families, tasks, rewards, OAuth tokens, shopping lists)",
      "Two-way Google Calendar sync: OAuth, a dedicated calendar per user, tokens encrypted with AES-256-GCM",
      "Photo storage via the Telegram Bot API (file_id), no S3",
      "Event-driven mutations: cache invalidation is pushed to all connected SSE clients",
      "Owner/Adult/Child roles with granular ACL, built-in i18n (RU/EN)",
    ],
    metrics: ["22 DB tables", "3 apps in the monorepo", "13+ Mini App screens", "up to 99 family members"],
  },
  {
    summary: "A cross-platform Capacitor plugin that bridges the Yandex MapKit SDK into web apps on iOS and Android. It gives a single TypeScript API for embedding interactive maps with navigation and geospatial visualization in native Capacitor apps.",
    architecture: "Three Capacitor layers: a TypeScript interface with a promise API for web code; a native iOS layer in Swift over the Yandex MapKit SDK with event handling; a native Android layer in Kotlin with equivalent logic and threading. JS calls are translated to native code through the Capacitor bridge, and events (taps, camera changes) flow back to the web asynchronously.",
    highlights: [
      "14 methods: initialization, map, camera, placemarks, polylines and routing control",
      "Camera: animated positioning (smooth / linear / none), zoom, azimuth, tilt",
      "Placemarks with custom Base64-PNG icons and directional rotation",
      "Polylines: color (hex), stroke width, multi-point geometry",
      "Routing: driving / walking / transit with distance (km) and duration (min)",
      "4 event types: map tap, placemark tap, camera position change, map rendered",
    ],
    metrics: ["14 plugin methods", "4 event types", "2 platforms (iOS, Android)", "3 route types"],
  },
  {
    summary: "A Discord-like desktop platform for real-time communication: voice, text and friends in a native app. Voice infrastructure on LiveKit (SFU), organized by servers and channels.",
    architecture: "Three tiers: a Go backend (chi router) with WebSocket over PostgreSQL 16 and Redis 7; LiveKit for SFU voice routing; a React frontend over REST and WebSocket in a native Tauri v2 shell. Cross-instance events go through Redis pub/sub and Streams; desktop updates run through a custom Rust launcher with signature verification.",
    highlights: [
      "Voice on LiveKit (SFU): RNNoise/Krisp noise gating, per-user volume (0–200%), distributed locks on concurrent join",
      "RBAC: a 14-bit permission mask, role hierarchy, channel-level overrides, real-time re-evaluation",
      "Cross-instance messaging via Redis pub/sub plus Streams (a 5-minute window for reconnect)",
      "JWT: 15-minute access, 7-day refresh (bcrypt, up to 10 per user, auto-rotation)",
      "Block-based server descriptions (Markdown, tables, embeds) with a visual editor",
      "Desktop autoupdate: minisign signature verification, atomic file swaps, GitHub Actions → S3 builds",
    ],
    metrics: ["16 DB tables", "22 migrations", "14-bit permission mask", "up to 200 channels / 50 roles per server"],
  },
  {
    summary: "A cross-platform taxi app for iOS/Android: map, geolocation, routing and payment. A React + Capacitor client integrating the own Yandex MapKit plugin.",
    architecture: "React + Capacitor for both platforms from a single codebase; map and geolocation come from the own Yandex MapKit plugin (see the separate project). Screens for ride ordering, routing, geolocation tracking and payment.",
    highlights: [
      "React + Capacitor — one codebase for iOS and Android",
      "Integration of the own Yandex MapKit plugin (map, routes, geolocation)",
      "4 core flows: ordering, routing, geolocation, payment",
      "Native map capabilities through the Capacitor bridge",
    ],
    metrics: ["iOS + Android", "4 core flows", "React + Capacitor"],
  },
  {
    summary: "A Telegram platform that issues Outline VPN keys by promo code: promo redemption, key lifecycle management (expiry, auto-removal) and an admin panel. Go on long-polling, PostgreSQL and Redis.",
    architecture: "A modular DI-driven design: a long-polling updater (gotgbot/v2) dispatches events to domain handlers, all wrapped in per-user rate limiting. User FSM state lives in Redis; a background worker purges expired keys from the Outline API and the DB hourly. Storage is 4 PostgreSQL tables (servers, keys, promo codes, admins).",
    highlights: [
      "Per-user rate limiting (3 req/s, burst 5) with auto-eviction of idle users after 30 minutes",
      "FSM via Redis: the last button is stored per Telegram ID — multi-step flows without session bloat",
      "Hourly background worker: removes expired keys from the Outline API and DB with timeouts for graceful shutdown",
      "Type-safe wrapper over the Outline API (create/delete keys)",
      "Admin handlers via functional filter predicates, no separate middleware",
      "Health/readiness probes (/healthz, /readyz) for the orchestrator",
    ],
    metrics: ["4 domain models", "~2000 lines of Go", "14 test files", "hourly key check"],
  },
  {
    summary: "A VK Mini App for a college (HMTPK) student and teacher schedule: mobile schedule browsing right inside VKontakte, with no separate site. Fullstack: a VKUI frontend plus an own Go backend.",
    architecture: "Frontend — a React 18 + VKUI SPA with a hash router across 11 panels (my schedule, by group, by teacher, etc.); auth via VK Bridge, schedule cached in localStorage with TTLs (offline without a service worker). Backend — a separate Go service (chi): it scrapes the college schedule site via the hmtpk_parser package (on goquery), caches in Redis and serves groups, teachers, schedule and announcements.",
    highlights: [
      "Own Go backend (chi): scrapes the college HTML schedule (hmtpk_parser package on goquery) with a Redis cache, 4 endpoints",
      "Two modes: schedule by group and by teacher, with preferences persisted via VK Bridge",
      "Offline cache on localStorage with per-type TTLs — recently viewed data works without a connection",
      "Subgroup merging: lessons split across subgroups are merged at render time",
      "Native UI on VKUI 6 with dark/light theme tied to the VKontakte system appearance",
      "7-slide onboarding, auto-join to the group, add-to-home via VK Bridge",
    ],
    metrics: ["fullstack: VKUI + Go", "11 screens", "Go backend: chi + Redis, 4 endpoints", "offline cache"],
  },
];

/** Technical write-up for a project by its index in projects.items, per locale. */
export function projectDetails(index: number, L: Lang): ProjectDetails | undefined {
  return (L === "ru" ? DETAILS_RU : DETAILS_EN)[index];
}

/** Stable URL slug per project, indexed to projects.items order (same RU/EN), so
 *  an open modal is shareable: ?p=<slug>. */
export const PROJECT_SLUGS = [
  "systembridge",
  "specificationhub",
  "fxserver",
  "resume-site",
  "family-todo",
  "yandex-mapkit",
  "clanvelt",
  "ride-hailing",
  "outline-vpn",
  "vk-schedule",
];

export function slugToIndex(slug: string): number {
  return PROJECT_SLUGS.indexOf(slug);
}

export const RESUME: { common: Common; ru: Locale; en: Locale } = { common, ru, en };
