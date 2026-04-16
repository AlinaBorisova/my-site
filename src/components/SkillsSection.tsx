import { SectionTitle } from './SectionTitle';
import { skillCards } from '../data/skills';

const colSpanClasses: Record<string, string> = {
  '1': 'md:col-span-1',
  '2': 'md:col-span-2',
  '4': 'md:col-span-4',
};

export function SkillsSection() {
  return (
    <section className="mb-32" id="skills">
      <SectionTitle icon="grid_view">Основной стек</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {skillCards.map((card) => (
          <div
            key={card.id}
            className={`glass p-8 rounded-2xl glow-hover transition-all ${colSpanClasses[card.colSpan ?? '1']} ${
              card.tags ? 'flex flex-col md:flex-row md:items-center justify-between gap-6' : ''
            }`}
          >
            <div className={card.tags ? 'max-w-md' : ''}>
              <span className="material-symbols-outlined text-3xl text-primary mb-4">
                {card.icon}
              </span>
              <h3
                className={`font-bold mb-2 text-white ${card.colSpan === '2' || card.colSpan === '4' ? 'text-xl' : 'text-lg'}`}
              >
                {card.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
            </div>
            {card.tags && (
              <div className="flex gap-4 flex-wrap">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-border-subtle text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
