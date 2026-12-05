# Resume Site — Ринат Чалимов

Личный сайт-резюме / портфолио. **Vite + React + TypeScript**, две страницы
(`/` и `/process`), light/dark, локали RU/EN. Реализован из дизайн-бандла
Claude Design (тёплая бежевая палитра, минимализм).

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck (tsc) + production-сборка в dist/
npm run preview    # предпросмотр собранного dist/
```

## Структура

```
src/
  main.tsx               точка входа, BrowserRouter + ErrorBoundary
  App.tsx                роуты / и /process, полностраничный ATS-режим, scroll-to-top
  context/AppContext.tsx тема + локаль (persist в localStorage) + ATS-режим (через ?ats=1 в URL)
  data/resume.ts         ЕДИНЫЙ типизированный источник контента (RU/EN)
  lib/
    useReveal.ts         reveal-on-scroll хук
    clipboard.ts         copyText + downloadText
    ats.ts               сборка plain-text резюме из resume.ts
    jsonresume.ts        сборка JSON Resume из resume.ts
    nav.ts               навигация с сохранением ?k= токена
  components/
    icons.tsx            набор иконок
    chrome.tsx           Header, тоглы, DownloadMenu, чипы, Reveal
    AtsView.tsx          полностраничная машиночитаемая версия (copy / .md / .txt)
    ErrorBoundary.tsx    видимый экран ошибки вместо белого экрана
    PhotoSlot.tsx        слот под фото (см. ниже)
  pages/
    HomePage.tsx         hero, компетенции, навыки, проекты, опыт, образование, футер
    ProcessPage.tsx      роадмап «как сделан сайт» + стек + статы
  styles/
    tokens.css           дизайн-токены (цвета, типографика, тени) — light+dark
    components.css        вся вёрстка
```

## Контакты: бэкенд + доступ по токену

Приватные контакты (email / телефон / telegram) **не лежат в статике**. Их
отдаёт бэкенд по `GET /api/contacts?k=<токен>` — и только если токен совпадает.
Кто угодно с правильной ссылкой видит контакты; без токена — `403`, на странице
показывается «Доступны по прямой ссылке». GitHub остаётся публичной ссылкой.

- **Источник контактов — только env-переменные:** `CONTACT_EMAIL`,
  `CONTACT_PHONE`, `CONTACT_TELEGRAM`, `CONTACT_TELEGRAM_URL`, `CONTACTS_TOKEN`.
  На диске никаких контактов не лежит.
- **Локально:** скопируй [`.env.example`](.env.example) в `.env` и впиши
  значения. `.env` в `.gitignore`; и dev-сервер (Vite), и прод-сервер
  ([`server/load-env.mjs`](server/load-env.mjs)) подхватывают его в `process.env`.
- **Прод:** задавай те же переменные как реальные env (например, в Coolify) —
  `.env` в образ не пекётся (он в `.dockerignore`). Реальная env всегда
  перекрывает `.env`.
- **Ссылка для рекрутёра:** `https://resume.clanvelt.com/rinat.chalimov/ru?k=<токен>`
  (URL чистый, без `#`). Текущий локальный токен — `rc7k2p`.
- Если `CONTACTS_TOKEN` пустой — гейт выключен (контакты открыты).

**Фото — приватное, как контакты.** Положи портрет в `server/photo.jpg`
(или `.png` / `.webp`). Бэкенд отдаёт его по `GET /api/photo?k=<токен>` — без
токена `403`, без файла `404` → на странице остаётся плейсхолдер. Файл в
`.gitignore` (в публичный репо не попадёт), но **пекётся в Docker-образ**, так
что в проде он внутри контейнера и открывается по тому же токену.

**Чистые URL и поддомен.** Роутинг — BrowserRouter (без `#`): `/process?k=…`.
Прод-сборка идёт с `base: /rinat.chalimov/`, сервер обслуживает префикс
`BASE_PATH` (по умолчанию `/rinat.chalimov`) — под домен
`resume.clanvelt.com/rinat.chalimov`. Favicon берётся по ссылке с
`clanvelt.com/favicon.svg` (единый для всего домена, локальной копии нет).

## Реализовано vs заглушки

- **Работает:** роутинг, light/dark + RU/EN (persist), reveal-анимации,
  полностраничный ATS-режим (открывается по `?ats=1`, копирование + .md/.txt),
  копи-кнопки контактов, реальный QR текущего URL (`qrcode`), печатный
  `@media print` (A4) на главной.
- **Экспорты «Скачать»** генерируются из `resume.ts` на клиенте: **TXT** и
  **Markdown** (`buildAtsDoc`), **JSON Resume** (`buildJsonResume`), **PDF** =
  `window.print()` (печатный стиль).
- **Заглушка:** только **DOCX** в дропдауне «Скачать» пока не генерирует файл.
  Следующий шаг — библиотека `docx`.

## Отличия от дизайн-прототипа (осознанные)

- Шрифт заголовков — **Spectral** (а не Fraunces): у Fraunces нет кириллицы,
  «Ринат Чалимов» сломался бы.
- `<image-slot>` (drag-drop фото из дизайн-тула) → простой `PhotoSlot`
  (заглушка + опциональный `src`); та инфраструктура работает только внутри
  Claude Design.
- Панель **Tweaks** (подбор акцента/скругления) не переносилась — это
  инструмент дизайн-исследования, а не фича сайта.

## Деплой — один контейнер

Фронт и бэкенд **не разнесены**: один Node/Express-процесс
([`server/index.mjs`](server/index.mjs)) отдаёт и собранный сайт из `dist/`, и
приватный `/api/contacts`. В деве паритет даёт Vite-middleware
([`vite.config.ts`](vite.config.ts)), так что `npm run dev` ведёт себя как прод.

```bash
npm run serve          # build + node server/index.mjs (локально, порт 8080)
docker build -t resume-site .
docker run -p 8080:8080 \
  -e CONTACT_EMAIL=... -e CONTACT_PHONE=... \
  -e CONTACT_TELEGRAM=@chazar1 -e CONTACT_TELEGRAM_URL=https://t.me/chazar1 \
  -e CONTACTS_TOKEN=<секрет> resume-site
```

[`Dockerfile`](Dockerfile) — multi-stage (build → run), один образ. Реальные
контакты в образ не пекутся (`.env` в `.dockerignore`) — задавай через env при
запуске.

### CI/CD — GitHub Actions → GHCR → Coolify

Push в `main` (с изменениями в `src/**`, `server/**`, `Dockerfile` и пр.)
запускает [`.github/workflows/docker.yml`](.github/workflows/docker.yml): образ
собирается и пушится в GHCR
(`ghcr.io/xndevapp/resume-site:latest` плюс версия по дате
`YYYY.MDD.<run>`), затем дёргается вебхук Coolify для деплоя.

Секреты репозитория (*Settings → Secrets and variables → Actions*):

- `COOLIFY_WEBHOOK` — URL вебхука деплоя в Coolify. Если не задан — шаг деплоя
  просто пропускается (образ всё равно собран и в GHCR).
- `COOLIFY_TOKEN` — Bearer-токен Coolify.

Контакты и токен на проде задаются как env прямо в Coolify (`CONTACT_EMAIL`,
`CONTACT_PHONE`, `CONTACT_TELEGRAM`, `CONTACT_TELEGRAM_URL`, `CONTACTS_TOKEN`),
а не в образе.
