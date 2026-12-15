import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { BlueprintPlate } from './BlueprintPlate';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
        const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
        onSelectProject(nextProject);
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
        const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prevProject);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F8F6] rounded-xl border border-[#E2E2DE] overflow-hidden my-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2E2DE] bg-white">
          <div className="flex items-center gap-2 text-xs text-[#52545C]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha técnica do projeto"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#141518] hover:bg-[#EFEFE9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full h-64 sm:h-96 border-b border-[#E2E2DE] bg-[#EFEFE9]">
          {project.isBlueprintPlate ? (
            <BlueprintPlate />
          ) : (
            <ArchitecturalImage
              src={project.image || ''}
              alt={project.imageAlt || project.title}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141518]"
          >
            {project.title}
          </h3>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E2E2DE]">
            <div>
              <p className="text-xs text-[#52545C]">Localização</p>
              <p className="mt-1 text-sm font-semibold text-[#141518]">{project.location}</p>
            </div>
            <div>
              <p className="text-xs text-[#52545C]">Área construída</p>
              <p className="mt-1 text-sm font-mono tabular-nums font-semibold text-[#141518]">
                {project.areaSqm}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#52545C]">Ano de entrega</p>
              <p className="mt-1 text-sm font-mono tabular-nums font-semibold text-[#141518]">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#52545C]">Desempenho</p>
              <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">
                {project.performanceMetric}
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#141518] max-w-[68ch]">
            {project.narrative}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E2E2DE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#52545C]">
              <span className="font-semibold text-[#141518] mr-2">Materiais predominantes:</span>
              {project.materials.join(' · ')}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141518] bg-white border border-[#E2E2DE] rounded-lg hover:border-[#141518] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141518] bg-white border border-[#E2E2DE] rounded-lg hover:border-[#141518] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
