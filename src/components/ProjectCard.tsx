import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer">
      <div className="aspect-video bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-60 z-10" />
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
      </div>
      <div className="p-8 relative z-20">
        <div className="flex gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold px-2 py-1 rounded bg-white/10 text-slate-300 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors text-white">
          {project.title}
        </h3>
        <p className="text-slate-400 mb-6 text-sm leading-relaxed">{project.description}</p>
      </div>
    </div>
  );
}
