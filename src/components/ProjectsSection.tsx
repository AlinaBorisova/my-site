import { SectionTitle } from './SectionTitle';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  return (
    <section className="mb-32" id="projects">
      <SectionTitle icon="rocket_launch" className="mb-12">
        Проекты
      </SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
