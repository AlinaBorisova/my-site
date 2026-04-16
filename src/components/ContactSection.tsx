import { email, socialLinks } from '../data/contacts';

const currentYear = new Date().getFullYear();

export function ContactSection() {
  return (
    <section className="pt-20 border-t border-border-subtle" id="contact">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
          Давайте создадим классный продукт вместе.
        </h2>
        <p className="text-slate-400 mb-8">
          Готова к обсуждению проектов, вакансий и интересных идей.
        </p>
        <a
          className="text-2xl md:text-3xl font-bold text-primary hover:underline underline-offset-8 transition-all"
          href={`mailto:${email}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать на email"
        >
          {email}
        </a>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8">
        <div className="flex gap-6">
          {socialLinks.map(({ id, href, label, ariaLabel, icon }) => (
            <a
              key={id}
              className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                {icon}
              </span>
              {label}
            </a>
          ))}
        </div>
        <p className="text-slate-500 text-xs tracking-widest uppercase">
          © {currentYear} Алина Борисова. Сделано с любовью к коду.
        </p>
      </div>
    </section>
  );
}
