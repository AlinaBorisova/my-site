# Portfolio Site

Личный сайт-портфолио frontend-разработчика на React + TypeScript + Vite.
Проект представляет ключевые секции: hero, навыки, опыт, проекты и контакты.

## Технологии

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React

## Запуск локально

Требования:
- Node.js 18+
- npm

Установка и запуск:

```bash
npm install
npm run dev
```

Приложение будет доступно по адресу `http://localhost:3000`.

## Скрипты

- `npm run dev` - запуск dev-сервера
- `npm run build` - production-сборка
- `npm run preview` - локальный предпросмотр сборки
- `npm run lint` - проверка TypeScript (`tsc --noEmit`)
- `npm run clean` - удаление папки `dist`

## Структура проекта

```text
src/
  components/   # UI-компоненты секций и карточек
  data/         # Контент для секций (skills, experience, projects и др.)
  types/        # Общие типы (иконки и пр.)
  App.tsx       # Компоновка главной страницы
  main.tsx      # Точка входа
```

## Видео кейсов (приватный Storage + signed URL)

Кейс с `caseVideoStorage` в `src/data/projects.ts` запрашивает короткоживущие ссылки через Edge Function `sign-case-video`.

1. В Supabase сделай бакет **private** (не public), файлы положи по тем же путям, что в `paths` (например `videos/shokurovaks.mp4` внутри бакета `videos`).
2. Задеплой функцию: [Supabase CLI](https://supabase.com/docs/guides/functions) — `supabase functions deploy sign-case-video`.
3. На hosted Supabase в функцию обычно уже подставляются `SUPABASE_URL` и `SUPABASE_SERVICE_ROLE_KEY`. Для локального `supabase functions serve` положи их в `supabase/.env.local` (значения из **Project Settings → API**).
4. В корне проекта создай `.env` по образцу `.env.example`: `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` (публичные, для вызова функции из браузера).

## Контент

Основной контент редактируется в файлах:

- `src/data/skills.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/data/contacts.ts`
- `src/data/navigation.ts`
