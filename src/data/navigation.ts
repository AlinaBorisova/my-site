export const navLinks = [
  { href: '#experience', label: 'Опыт' },
  { href: '#projects', label: 'Проекты' },
  { href: '#skills', label: 'Навыки' },
  { href: '#contact', label: 'Контакты' },
] as const;

export const resumeDownload = {
  href: 'https://soupdokcxiakqijlpiej.supabase.co/storage/v1/object/public/public-files/resume/resume.pdf',
  downloadFilename: 'Alina_Borisova_Resume.pdf',
  label: 'Открыть резюме',
} as const;
