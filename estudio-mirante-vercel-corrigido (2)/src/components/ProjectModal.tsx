import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/studioData';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onRequestSimilar: (category: ProjectCategory, projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onRequestSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const currentIndex = allProjects.findIndex((p) => p.id === project.id);
        const next = allProjects[(currentIndex + 1) % allProjects.length];
        if (next) onSelectProject(next);
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = allProjects.findIndex((p) => p.id === project.id);
        const prev = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
        if (prev) onSelectProject(prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, allProjects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F7F5] border border-[#E2E4E8] rounded-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2E4E8] bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#5A606B] min-w-0">
            <span className="font-medium text-[#111315]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização do projeto"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E4E8] bg-[#F7F7F5] text-[#111315] hover:bg-[#EFEFEA] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="w-full h-64 sm:h-96 bg-[#ECECE7] border-b border-[#E2E4E8]">
            <ArchitecturalVisual
              src={project.image}
              alt={project.imageAlt}
              title={project.title}
              subtitle={`${project.location} · ${project.areaSqm} m²`}
              blueprintVariant={project.blueprintVariant}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div>
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-[#5A606B] leading-relaxed max-w-2xl">
                  {project.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRequestSimilar(project.category, project.title)}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                Solicitar projeto semelhante
              </button>
            </div>

            {/* Key Architectural Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#E2E4E8]">
              <div>
                <p className="text-xs text-[#5A606B]">Área construída</p>
                <p className="mt-1 font-mono text-sm font-medium text-[#111315] tabular-nums">
                  {project.areaSqm.toLocaleString('pt-BR')} m²
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A606B]">Ano de conclusão</p>
                <p className="mt-1 font-mono text-sm font-medium text-[#111315] tabular-nums">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A606B]">Cliente</p>
                <p className="mt-1 text-sm font-medium text-[#111315]">
                  {project.client}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A606B]">Desempenho</p>
                <p className="mt-1 text-sm font-medium text-[#1E40AF]">
                  {project.outcomeMetric}
                </p>
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#111315] mb-2">
                  Desafio do terreno e programa
                </h4>
                <p className="text-sm text-[#5A606B] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#111315] mb-2">
                  Solução espacial e construtiva
                </h4>
                <p className="text-sm text-[#5A606B] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Materials (Zero-Pill Unboxed Text) */}
            <div className="pt-4 border-t border-[#E2E4E8]">
              <p className="text-xs text-[#5A606B] mb-1.5">Paleta material predominante</p>
              <p className="text-sm font-medium text-[#111315]">
                {project.materials.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Navigation between Projects */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-[#E2E4E8] bg-white shrink-0">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 py-2 px-3 min-h-[40px] text-xs font-medium text-[#5A606B] hover:text-[#111315] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 py-2 px-3 min-h-[40px] text-xs font-medium text-[#5A606B] hover:text-[#111315] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
