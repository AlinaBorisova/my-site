export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description?: string;
  bullets?: string[];
  highlight?: boolean;
}

export const experience: ExperienceItem[] =[
  {
    id: 'smart-conversion',
    title: 'Frontend-разработчик (Product Engineer)',
    company: 'Smart-Conversion',
    period: 'Январь 2024 — Настоящее время',
    highlight: true,
    bullets:[
      'Спроектировала легковесный embed-виджет «AI-продавец» на Core JS, Supabase и PostgreSQL (стриминг ответов LLM, обработка SSE и управление состоянием чата).',
      'Разработала с нуля full-stack платформу на Next.js 15 (App Router) и Prisma, ускорив генерацию контента в отделе маркетинга в 5 раз.',
      'Создавала клиентские SPA-приложения, разработала библиотеку переиспользуемых UI-компонентов и настроила интеграции через REST API (AmoCRM, Yandex.Maps).'
    ],
  },
  {
    id: 'freelance',
    title: 'Frontend-разработчик (Проектная работа / Фриланс)',
    company: 'Self-employed',
    period: '2023 — 2024',
    bullets:[
      'Разработала клиентскую логику для личного кабинета участников всероссийской программы (нативный JavaScript, безопасная загрузка и валидация медиа).',
      'Выполняла строгую Pixel Perfect верстку по макетам Figma, создавала сложные интерактивные анимации и оптимизировала Core Web Vitals.',
      'Эффективно взаимодействовала в кросс-функциональных командах (дизайнеры, менеджеры, backend).'
    ],
  }
];