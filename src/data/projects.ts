export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  caseUrl: string;
}

export const projects: Project[] = [
  {
    id: 'lead-widget',
    title: 'AI-виджет для лидогенерации',
    description:
      'Универсальный виджет для сайтов, который квалифицирует лидов с помощью LLM и отправляет данные в CRM через n8n.',
    tags: ['Vanilla JS', 'Supabase'],
    image: '/assets/images/project1.png',
    caseUrl: '#',
  },
  {
    id: 'ai-platform',
    title: 'Внутренняя AI-платформа',
    description:
      'Платформа для автоматизации генерации контента и анализа данных внутри компании. Построена на Next.js 15.',
    tags: ['Next.js', 'Prisma'],
    image: '/assets/images/project2.png',
    caseUrl: '#',
  },
];
