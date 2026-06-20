import { socialLinks } from '../data/contacts';

const heroStyles = [
  'bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2 cursor-pointer',
  'bg-transparent border border-border-subtle hover:bg-white/5 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all cursor-pointer',
] as const;

function fadeUp(delayMs: number): React.CSSProperties {
  return {
    opacity: 0,
    animation: `fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms forwards`,
  };
}

export function Hero() {
  return (
    <section className="mb-24 flex flex-col items-start gap-8">
      <div style={fadeUp(700)} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
        <span className="w-2 h-2 bg-primary rounded-full pulse-dot" />
        <span className="text-xs font-bold text-primary tracking-wide uppercase">
          Открыта к предложениям
        </span>
      </div>
      <div style={fadeUp(900)} className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6 text-white">
          Привет, я Алина Борисова. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
            Frontend-разработчик.
          </span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
          Создаю масштабируемые веб-приложения на React и Next.js, интегрирую AI-решения и
          автоматизирую бизнес-процессы.
        </p>
      </div>
      <div style={fadeUp(1100)} className="flex flex-wrap gap-4 mt-4">
        {socialLinks.map((link, index) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={heroStyles[index]}
            aria-label={link.heroAriaLabel}
          >
            {link.heroLabel}
            {link.heroIcon && (
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                {link.heroIcon}
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
