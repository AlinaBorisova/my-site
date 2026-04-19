/** Видео из приватного Storage: подписанные URL запрашиваются через Edge Function при открытии превью */
export interface CaseVideoStorageRef {
  bucket: string;
  /** Пути внутри бакета, без ведущего «/», например shokurovaks.mp4 */
  paths: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  /** Ссылка на живой сайт (превью в iframe), если есть */
  caseUrl?: string;
  /** Прямые URL видео (публичные ссылки), если не используется caseVideoStorage */
  caseVideo?: string | string[];
  /** Приватный бакет: короткоживущие signed URL через функцию sign-case-video */
  caseVideoStorage?: CaseVideoStorageRef;
}

/** Прямые URL видео (без подписи), если заданы в caseVideo */
export function projectCaseVideoSources(project: Project): string[] {
  const v = project.caseVideo;
  if (v === undefined || v === null) return [];
  if (Array.isArray(v)) return v.filter((url) => url.length > 0);
  return v.length > 0 ? [v] : [];
}

export function projectUsesSignedCaseVideo(project: Project): boolean {
  return (project.caseVideoStorage?.paths?.length ?? 0) > 0;
}

/** Есть ли что показать в модальном превью (видео или сайт) */
export function projectHasPreview(project: Project): boolean {
  if (projectUsesSignedCaseVideo(project)) return true;
  if (projectCaseVideoSources(project).length > 0) return true;
  const url = project.caseUrl;
  return typeof url === 'string' && url.length > 0 && url !== '#';
}

export const projects: Project[] = [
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
    tags: ['Landing Page', 'Medical', 'UX/UI'],
    image: '/assets/images/shokurovaks-preview.png',
    caseUrl: 'https://shokurovaks.ru/',
    caseVideoStorage: {
      bucket: 'videos',
      paths: ['shokurovaks.mp4', 'shokurovaks.mov'],
    },
  },
  {
    id: 'lc-potolok',
    title: 'Luxury Ceiling — натяжные потолки',
    description:
      'Сайт производителя для монтажных компаний СПб: каталог полотен, прайс и заявки, акцент на производство и партнёрство B2B.',
    tags: ['Landing Page', 'B2B', 'Manufacturing'],
    image: '/assets/images/lc-potolok-preview.png',
    caseUrl: 'https://lc-potolok.ru/',
  },
];
