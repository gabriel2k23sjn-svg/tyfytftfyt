import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { BlueprintPlate } from './BlueprintPlate';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Residencial', 'Cultural', 'Corporativo'];

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projetos" className="py-16 lg:py-24 border-b border-[#DCE3DF]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm text-[#4A5752] mb-2">Obras e estudos construídos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916]">
              Projetos selecionados
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por tipologia"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8ECEA] rounded-lg border border-[#DCE3DF] self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    isActive
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'text-[#4A5752] hover:text-[#111916]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const useWideSpan = activeCategory === 'Todos' && project.featuredSpan;

            return (
              <article
                key={project.id}
                className={`group flex flex-col bg-white border border-[#DCE3DF] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#0F766E] ${
                  useWideSpan ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F766E]"
                >
                  <div className="w-full overflow-hidden border-b border-[#DCE3DF] h-64 sm:h-80">
                    {project.isBlueprintPlate ? (
                      <BlueprintPlate compact />
                    ) : (
                      <ArchitecturalImage
                        src={project.image || ''}
                        alt={project.imageAlt || project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    )}
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5752] mb-2">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.areaSqm}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#111916] group-hover:text-[#0F766E] transition-colors duration-150">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 text-[#4A5752] group-hover:text-[#0F766E] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#4A5752] max-w-prose">
                        {project.summary}
                      </p>
                    </div>

                    <p className="mt-5 pt-4 border-t border-[#DCE3DF] text-xs font-medium text-[#0F766E]">
                      {project.performanceMetric}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
