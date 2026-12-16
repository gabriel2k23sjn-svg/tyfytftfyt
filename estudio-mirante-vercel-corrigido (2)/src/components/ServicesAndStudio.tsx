import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { SERVICE_PHASES, TESTIMONIALS } from '../data/studioData';
import { ArchitecturalVisual } from './ArchitecturalVisual';

export const ServicesAndStudio: React.FC = () => {
  const [activePhaseId, setActivePhaseId] = useState<string>(SERVICE_PHASES[0].id);

  const activePhase =
    SERVICE_PHASES.find((phase) => phase.id === activePhaseId) ?? SERVICE_PHASES[0];

  return (
    <>
      {/* Services & Methodology Section */}
      <section id="servicos" className="py-16 md:py-24 border-b border-[#E2E4E8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#1E40AF] mb-2">
              Escopo e Metodologia
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111315]"
              style={{ textWrap: 'balance' }}
            >
              Do estudo solar do terreno à entrega das chaves em quatro etapas integradas.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Editorial Numbered Phase Selector */}
            <div className="lg:col-span-6 divide-y divide-[#E2E4E8] border-y border-[#E2E4E8]">
              {SERVICE_PHASES.map((phase) => {
                const isSelected = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePhaseId(phase.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left py-5 px-4 transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E40AF] ${
                      isSelected ? 'bg-white' : 'hover:bg-[#EFEFEA]/70'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-sm font-medium tabular-nums shrink-0 ${
                          isSelected ? 'text-[#1E40AF]' : 'text-[#5A606B]'
                        }`}
                      >
                        {phase.number}.
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#111315]">
                          {phase.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#5A606B] leading-relaxed">
                          {phase.shortDesc}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 mt-1.5 shrink-0 transition-transform duration-150 ${
                        isSelected ? 'text-[#1E40AF] translate-x-0.5' : 'text-[#5A606B]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Phase Technical Breakdown */}
            <div className="lg:col-span-6 bg-white border border-[#E2E4E8] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2E4E8]">
                <div>
                  <p className="text-xs font-mono tabular-nums text-[#1E40AF]">
                    Etapa {activePhase.number}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#111315] mt-1">
                    {activePhase.title}
                  </h3>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#5A606B]">
                  Prazo médio: {activePhase.durationWeeks}
                </span>
              </div>

              <p className="text-sm text-[#5A606B] leading-relaxed">
                {activePhase.technicalFocus}
              </p>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#111315]">
                  Principais entregas desta fase
                </p>
                <ul className="space-y-2.5">
                  {activePhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#111315]"
                    >
                      <Check
                        className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio & Client Evidence Section */}
      <section id="estudio" className="py-16 md:py-24 border-b border-[#E2E4E8]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-14">
          {/* Studio Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7">
              <div className="relative h-[280px] sm:h-[380px] lg:h-full lg:min-h-[400px] rounded-2xl overflow-hidden border border-[#E2E4E8] bg-[#ECECE7]">
                <ArchitecturalVisual
                  src="/src/assets/images/studio_atelier_team_1797292665494.jpg"
                  alt="Bancada de trabalho do Estúdio Mirante com maquetes em madeira balsa, pranchas impressas e iluminação natural."
                  title="Ateliê Vila Madalena"
                  subtitle="Rua Aspicuelta, 412 · São Paulo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-1">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#1E40AF]">
                  Sobre o Estúdio
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
                  style={{ textWrap: 'balance' }}
                >
                  Desenho manual, maquete física e precisão em BIM na mesma mesa.
                </h2>
                <p className="text-sm sm:text-base text-[#5A606B] leading-relaxed">
                  Fundado em 2012 pelos arquitetos Clara Monteiro e Tomás Rezende na Vila Madalena, o Estúdio Mirante reúne 11 profissionais dedicados a projetos de escala humana.
                </p>
                <p className="text-sm sm:text-base text-[#5A606B] leading-relaxed">
                  Cada encomenda passa por testes em maquete física de madeira balsa antes de avançar para a modelagem BIM, garantindo clareza espacial para o cliente e zero improvisos para a equipe de obra.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E2E4E8] flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5A606B]">
                <span>Rua Aspicuelta, 412 · São Paulo</span>
                <span aria-hidden="true">·</span>
                <span>Registro CAU/SP PJ-48291</span>
              </div>
            </div>
          </div>

          {/* Client Testimonials (Claim-to-Proof Adjacency) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-white border border-[#E2E4E8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-mono text-[#5A606B]">
                    {item.projectRef}
                  </p>
                  <p className="text-base text-[#111315] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#E2E4E8] space-y-1.5">
                  <p className="text-sm font-semibold text-[#111315]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#5A606B]">
                    {item.role} <span aria-hidden="true">·</span> {item.organization}
                  </p>
                  <p className="text-xs font-medium text-[#1E40AF] pt-1">
                    Resultado: {item.outcome}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
