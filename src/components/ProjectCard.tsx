import { projectHasPreview, type Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onOpenPreview: (project: Project) => void;
}

function cardShellClass(previewable: boolean) {
  return [
    'group glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all block w-full h-full min-h-0 flex flex-col text-left appearance-none font-inherit',
    previewable ? 'cursor-pointer' : 'cursor-default',
  ].join(' ');
}

const imageAreaClass =
  'w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105';

const titleClass =
  'text-2xl font-bold mb-3 group-hover:text-primary transition-colors text-white';

export function ProjectCard({ project, onOpenPreview }: ProjectCardProps) {
  const previewable = projectHasPreview(project);
  const content = (
    <>
      <div className="aspect-video w-full shrink-0 bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-60 z-10" />
        <div
          className={imageAreaClass}
          style={{ backgroundImage: `url('${project.image}')` }}
        />
      </div>
      <div className="p-8 relative z-20 flex flex-col flex-1 min-h-0">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold px-2 py-1 rounded bg-white/10 text-slate-300 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className={titleClass}>{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed flex-1">{project.description}</p>
      </div>
    </>
  );

  if (previewable) {
    return (
      <button
        type="button"
        className={cardShellClass(true)}
        onClick={() => onOpenPreview(project)}
        aria-label={`Открыть превью проекта ${project.title}`}
      >
        {content}
      </button>
    );
  }

  return (
    <article className={cardShellClass(false)} aria-label={project.title}>
      {content}
    </article>
  );
}
