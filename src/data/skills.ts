import type { SkillIconName } from '../types/icons';

export interface SkillCard {
  id: string;
  icon: SkillIconName;
  title: string;
  description: string;
  colSpan?: '1' | '2' | '4';
  tags?: string[];
}

export const skillCards: SkillCard[] = [
  {
    id: 'core',
    icon: 'code',
    title: 'Frontend Core',
    description: 'JavaScript (ES6+), TypeScript, React, Next.js 15 (App Router). Глубокое понимание DOM и браузерных API.',
    colSpan: '2',
  },
  {
    id: 'state',
    icon: 'layers',
    title: 'State & UI',
    description: 'Zustand, Redux Toolkit, Tailwind CSS, Framer Motion. Управление сложным состоянием (в т.ч. для чат-интерфейсов).',
    colSpan: '1',
  },
  {
    id: 'integration',
    icon: 'hub',
    title: 'AI & Integrations',
    description: 'n8n, REST API, Webhooks, Google AI API, Server-Sent Events (SSE).',
    colSpan: '1',
  },
  {
    id: 'backend',
    icon: 'database',
    title: 'Backend & DB',
    description:
      'Supabase, PostgreSQL, Prisma ORM, Node.js. Проектирование реляционных баз данных и связка Frontend-приложений с BaaS-инфраструктурой.',
    colSpan: '4',
    tags: ['PostgreSQL', 'Supabase', 'Prisma', 'n8n'],
  },
];
