import { useInView } from '../lib/useInView';
import type { ExperienceItem as ExperienceItemType } from '../data/experience';

interface ExperienceItemProps {
  item: ExperienceItemType;
}

function animStyle(inView: boolean, delayMs: number): React.CSSProperties {
  if (!inView) return { opacity: 0 };
  return {
    opacity: 0,
    animation: `fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms forwards`,
  };
}

export function ExperienceItem({ item }: ExperienceItemProps) {
  const { ref, inView } = useInView();
  const isHighlight = item.highlight === true;
  const dotClassName = isHighlight ? 'bg-primary' : 'bg-slate-600';
  const companyClassName = isHighlight ? 'text-primary' : 'text-slate-400';

  return (
    <div ref={ref} className="relative pl-8 border-l border-border-subtle">
      <div
        className={`absolute -left-[5px] top-0 w-[9px] h-[9px] rounded-full ${dotClassName}`}
      />

      <div style={animStyle(inView, 0)} className="flex flex-col md:flex-row md:justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{item.title}</h3>
          <p className={`font-medium ${companyClassName}`}>{item.company}</p>
        </div>
        <p className="text-slate-500 text-sm mt-1 md:mt-0 font-medium">{item.period}</p>
      </div>

      {item.bullets ? (
        <ul className="space-y-3 text-slate-400">
          {item.bullets.map((bullet, i) => (
            <li key={i} style={animStyle(inView, 100 + i * 100)} className="flex gap-2">
              <span className="text-primary">•</span>
              {bullet}
            </li>
          ))}
        </ul>
      ) : item.description ? (
        <p style={animStyle(inView, 100)} className="text-slate-400">{item.description}</p>
      ) : null}
    </div>
  );
}
