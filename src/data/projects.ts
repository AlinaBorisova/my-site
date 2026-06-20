export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: 'mini-apps',
    title: 'Мультиплатформенные Mini Apps (VK / Telegram)',
    description:
      'Приложение для B2B-лидогенерации на React 19 + TypeScript. Масштабируемая архитектура в одном репозитории: единая бизнес-логика, два независимых UI-слоя и две точки сборки (Vite multi-page). Нативные SDK (VK Bridge, TWA) и передача данных через Webhooks в n8n.',
    tags: ['React 19', 'TypeScript', 'Vite', 'VK Bridge', 'TWA', 'n8n'],
    image: '/assets/images/mini-app.png',
  },
  {
    id: 'lead-widget',
    title: 'AI-виджет для лидогенерации',
    description:
      'Универсальный виджет для сайтов, который квалифицирует лидов с помощью LLM и отправляет данные в CRM через n8n.',
    tags: ['Vanilla JS', 'Supabase'],
    image: '/assets/images/project1.png',
  },
  {
    id: 'ai-platform',
    title: 'Внутренняя AI-платформа',
    description:
      'Платформа для автоматизации генерации контента и анализа данных внутри компании. Построена на Next.js 15.',
    tags: ['Next.js', 'Prisma'],
    image: '/assets/images/project2.png',
  },
  {
    id: 'shokurovaks',
    title: 'Сайт пластического хирурга',
    description:
      'Промо-сайт с акцентом на премиальную подачу услуг, доверие через кейсы и удобный сценарий записи на консультацию.',
    tags: ['Vanilla JS', 'SCSS', 'Animations', 'Pixel Perfect'],
    image: '/assets/images/shokurovaks-preview.png',
  },
  {
    id: 'lc-potolok',
    title: 'Luxury Ceiling — натяжные потолки',
    description:
      'Сайт производителя для монтажных компаний СПб: каталог полотен, прайс и заявки, акцент на производство и партнёрство B2B.',
    tags: ['Vanilla JS', 'SCSS', 'Pixel Perfect'],
    image: '/assets/images/lc-potolok-preview.png',
  },
];
