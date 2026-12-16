import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../data/studioData';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface HeroProps {
  onExplorePortfolio: () => void;
  onRequestStudy: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplorePortfolio, onRequestStudy }) => {
  return (
    <section id="topo" className="pt-10 pb-14 md:pt-14 md:pb-20 border-b border-[#E2E4E8]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#5A606B] tracking-wide mb-5">
                São Paulo <span aria-hidden="true">·</span> Arquitetura, Interiores e Espaços Culturais
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#111315] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                Arquitetura contemporânea moldada pela luz e matéria.
              </h1>

              <p className="text-base text-[#5A606B] leading-relaxed max-w-[46ch] mb-8">
                Projetamos residências, galerias e edifícios corporativos com rigor construtivo, conforto térmico passivo e integração direta à paisagem brasileira.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onRequestStudy}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                Solicitar Estudo
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePortfolio}
                className="inline-flex items-center py-2.5 min-h-[44px] text-sm font-medium text-[#111315] hover:text-[#1E40AF] border-b border-[#111315]/25 hover:border-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
              >
                Ver Obras Selecionadas
              </button>
            </div>
          </div>

          {/* Right Column: Matching-Height Dominant Visual */}
          <div className="lg:col-span-7">
            <div className="relative h-[320px] sm:h-[420px] lg:h-full lg:min-h-[470px] rounded-2xl overflow-hidden border border-[#E2E4E8] bg-[#ECECE7]">
              <ArchitecturalVisual
                src="/src/assets/images/hero_mirante_pavilion_1797292662795.jpg"
                alt="Pavilhão da Serra — residência em concreto aparente, brises de freijó e espelho d’água em São Paulo."
                title="Pavilhão da Serra"
                subtitle="Alto da Boa Vista · 540 m²"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-white">
                  <span className="font-display text-base font-semibold tracking-tight">
                    Pavilhão da Serra
                  </span>
                  <span className="text-xs font-mono tabular-nums text-white/85">
                    Alto da Boa Vista · 540 m² · 2025
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 pt-8 border-t border-[#E2E4E8] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315] tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-[#5A606B] leading-snug">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
