import { navLinks, resumeDownload } from '../data/navigation';

export function Header() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-border-subtle" aria-label="Основная навигация">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter text-white">Алина Б.</span>
        </div>
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={resumeDownload.href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-slate-200 transition-all cursor-pointer"
        >
          {resumeDownload.label}
        </a>
      </div>
    </nav>
  );
}
