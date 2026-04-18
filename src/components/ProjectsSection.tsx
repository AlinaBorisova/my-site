import { useEffect, useState } from 'react';
import { SectionTitle } from './SectionTitle';
import { projects, type Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';

function videoMimeType(src: string): string {
  if (src.endsWith('.webm')) return 'video/webm';
  if (src.endsWith('.mp4') || src.endsWith('.m4v')) return 'video/mp4';
  if (src.endsWith('.mov')) return 'video/quicktime';
  return 'video/mp4';
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      document.body.style.overflow = '';
      return;
    }

    const onEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [selectedProject]);

  return (
    <>
      <section className="mb-32" id="projects">
        <SectionTitle icon="rocket_launch" className="mb-12">
          Проекты
        </SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenPreview={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {selectedProject ? (
        <div
          className="fixed inset-0 z-50 bg-transparent p-4 md:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Превью проекта ${selectedProject.title}`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-6xl bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 md:px-6 py-4 border-b border-white/10">
              <div>
                <h3 className="text-white text-lg md:text-xl font-semibold">{selectedProject.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{selectedProject.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Закрыть превью"
              >
                ✕
              </button>
            </div>

            <div className={`h-[70vh] ${selectedProject.caseVideo ? 'bg-black' : 'bg-white'}`}>
              {selectedProject.caseVideo ? (
                <video
                  className="w-full h-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                  poster={selectedProject.image}
                  aria-label={`Видео-превью: ${selectedProject.title}`}
                >
                  <source src={selectedProject.caseVideo} type={videoMimeType(selectedProject.caseVideo)} />
                </video>
              ) : selectedProject.caseUrl ? (
                <iframe
                  title={`Превью сайта ${selectedProject.title}`}
                  src={selectedProject.caseUrl}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-300 px-6 text-center">
                  Для этого проекта пока нет ссылки на живой сайт.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
