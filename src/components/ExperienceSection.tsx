import { SectionTitle } from './SectionTitle';
import { experience } from '../data/experience';
import { ExperienceItem } from './ExperienceItem';

export function ExperienceSection() {
  return (
    <section className="mb-32" id="experience">
      <SectionTitle icon="work" className="mb-12">
        Опыт работы
      </SectionTitle>
      <div className="space-y-12">
        {experience.map((item) => (
          <ExperienceItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
