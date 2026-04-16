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

## Контент

Основной контент редактируется в файлах:

- `src/data/skills.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/data/contacts.ts`
- `src/data/navigation.ts`
