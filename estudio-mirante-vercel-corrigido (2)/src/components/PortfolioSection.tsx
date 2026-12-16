import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/studioData';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Residencial',
  'Cultural',
  'Corporativo',
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<'Todos' | ProjectCategory>('Todos');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Todos') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projetos" className="py-16 md:py-24 border-b border-[#E2E4E8]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Functional Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1E40AF] mb-2">
              Obras Selecionadas
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111315]"
              style={{ textWrap: 'balance' }}
            >
              Projetos definidos por lugar, clima e técnica construtiva.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por tipologia"
            className="inline-flex items-center gap-1 p-1 bg-[#EFEFEA] rounded-lg border border-[#E2E4E8] self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] ${
                    isActive
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#5A606B] hover:text-[#111315]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredProjects.map((project, index) => {
            // Dynamic asymmetric span when showing all projects
            const spanClass =
              activeCategory === 'Todos'
                ? index === 0
                  ? 'md:col-span-7'
                  : index === 1
                  ? 'md:col-span-5'
                  : index === 2
                  ? 'md:col-span-5'
                  : index === 3
                  ? 'md:col-span-7'
                  : 'md:col-span-6'
                : 'md:col-span-6';

            return (
              <article
                key={project.id}
                className={`${spanClass} group bg-white border border-[#E2E4E8] rounded-2xl overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#C7CAD1]`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left w-full flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E40AF]"
                >
                  <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#ECECE7] border-b border-[#E2E4E8]">
                    <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                      <ArchitecturalVisual
                        src={project.image}
                        alt={project.imageAlt}
                        title={project.title}
                        subtitle={`${project.location} · ${project.areaSqm} m²`}
                        blueprintVariant={project.blueprintVariant}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#5A606B] mb-2">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#111315] group-hover:text-[#1E40AF] transition-colors duration-150">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#5A606B] group-hover:text-[#1E40AF] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2.5 text-sm text-[#5A606B] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E2E4E8] flex items-center justify-between gap-4 text-xs text-[#5A606B]">
                      <span className="truncate">{project.outcomeMetric}</span>
                      <span className="font-mono tabular-nums font-medium text-[#111315] shrink-0">
                        {project.areaSqm.toLocaleString('pt-BR')} m²
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
