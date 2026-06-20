export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description?: string;
  bullets?: string[];
  highlight?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    id: 'smart-conversion',
    title: 'Frontend-разработчик',
    company: 'Smart-Conversion',
    period: 'Январь 2024 — настоящее время',
    highlight: true,
    bullets: [
      'Мультиплатформенные Mini Apps (VK / Telegram): приложение для B2B-лидогенерации на React 19 + TypeScript. Масштабируемая архитектура в одном репозитории — единая бизнес-логика, два независимых UI-слоя и две точки сборки (Vite multi-page). Нативные SDK (VK Bridge, TWA), передача данных через Webhooks в n8n.',
      'Embed-виджет «AI-продавец» для сайтов клиентов: нативный JS, стриминг ответов LLM (SSE), Supabase и PostgreSQL, данные через n8n и webhooks.',
      'Внутренняя платформа для маркетинга: Next.js 15, Prisma, NextAuth, Google AI API — сократила цикл еженедельных задач отдела с нескольких дней до одного.',
      'Библиотека UI-компонентов и интеграции REST API: AmoCRM, Яндекс.Карты, CallTouch.',
      'JS-скрипты поведенческого скоринга и нативная защита от ботов: сбор очищенных данных для обучения Яндекс Директа (снижение CPL).'
    ],
  },
  {
    id: 'more-than-trip',
    title: 'Frontend-разработчик',
    company: 'Проект «Больше, чем путешествие» · IT-Форум «Шерегеш»',
    period: 'Сентябрь — декабрь 2024',
    bullets: [
      'Личный кабинет участников программы на нативном JavaScript: загрузка и отображение фото.',
      'Совместная работа с командой (дизайнеры, менеджеры, backend). Стек: HTML5, SCSS, JavaScript.',
    ],
  },
  {
    id: 'native-siberia',
    title: 'Frontend-разработчик',
    company: 'Проект «Метапоисковик Родная Сибирь» · IT-Форум «Шерегеш»',
    period: 'Май — июнь 2023',
    bullets: [
      'Командная разработка под менторством экспертов из Сбера.',
      'Вёрстка по макетам Figma (pixel perfect), анимации на CSS и JavaScript.',
    ],
  },
];
