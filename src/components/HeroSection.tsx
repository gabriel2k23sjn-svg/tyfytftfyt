import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_METRICS } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function HeroSection() {
  return (
    <section className="pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-[#E2E2DE]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#52545C] mb-5">
                São Paulo <span aria-hidden="true">·</span> Arquitetura e Paisagismo
              </p>

              <h1 className="font-display font-semibold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-[#141518] max-w-xl">
                Arquitetura brasileira de precisão, luz e permanência.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#52545C] max-w-[54ch]">
                Projetamos residências, galerias e espaços corporativos pensados para o clima
                tropical e a longevidade da matéria prima local. Conduzimos do estudo preliminar no
                terreno à entrega final da obra.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#contato"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#141518] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Agendar conversa
              </a>

              <a
                href="#projetos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141518] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                <span>Ver projetos selecionados</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-[320px] sm:h-[420px] lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E2E2DE] bg-[#EFEFE9]">
              <ArchitecturalImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Pavilhão Cantareira"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-medium text-white/95">
                {HERO_IMAGE.caption}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[#E2E2DE] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight text-[#141518]">
                {metric.value}
              </span>
              <span className="mt-1.5 text-sm font-semibold text-[#141518]">
                {metric.label}
              </span>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#52545C]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
