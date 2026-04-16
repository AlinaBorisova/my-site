export const navLinks = [
  { href: '#experience', label: 'Опыт' },
  { href: '#projects', label: 'Проекты' },
  { href: '#skills', label: 'Навыки' },
  { href: '#contact', label: 'Контакты' },
] as const;

export const resumeDownload = {
  href: '/resume.pdf',
  downloadFilename: 'Alina_Borisova_Resume.pdf',
  label: 'Скачать резюме',
} as const;
