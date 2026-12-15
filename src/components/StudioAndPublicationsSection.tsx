import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PUBLICATIONS, STUDIO_ATELIER_IMAGE } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function StudioAndPublicationsSection() {
  const [selectedPubId, setSelectedPubId] = useState<string>(PUBLICATIONS[0].id);

  return (
    <section id="estudio" className="bg-[#0E1714] text-[#F4F6F5] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-16 border-b border-white/15">
          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full lg:min-h-[380px] rounded-xl overflow-hidden border border-white/15 bg-[#15221D]">
              <ArchitecturalImage
                src={STUDIO_ATELIER_IMAGE.src}
                alt={STUDIO_ATELIER_IMAGE.alt}
                fallbackTitle="Ateliê Várzea — Vila Madalena"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#9FB2AA] tracking-[0.01em] mb-3">
                Vila Madalena <span aria-hidden="true">·</span> São Paulo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                O estúdio
              </h2>
              <p className="mt-5 text-base leading-[1.7] tracking-[0.01em] text-[#D3DDD9] max-w-[58ch]">
                Fundado em 2016 por Clarice Mendonça e Rafael Nogueira, o escritório Várzea reúne
                doze arquitetos, paisagistas e pesquisadores dedicados a obras de escala humana e
                rigor construtivo. Trabalhamos com maquetes físicas, ensaios de iluminação natural e
                parceria estreita com estruturalistas e mestres de obra locais.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-white">Clarice Mendonça</p>
                <p className="mt-1 text-xs text-[#9FB2AA] tracking-[0.01em]">
                  Sócia-diretora de Projeto <span aria-hidden="true">·</span> FAU-USP · CAU A84210-4
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Rafael Nogueira</p>
                <p className="mt-1 text-xs text-[#9FB2AA] tracking-[0.01em]">
                  Sócio-diretor Técnico <span aria-hidden="true">·</span> Mackenzie · CAU A91032-7
                </p>
              </div>
            </div>
          </div>
        </div>

        <div id="publicacoes" className="pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-[#9FB2AA] tracking-[0.01em] mb-2">
                Acervo e reconhecimento
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Publicações e premiações
              </h2>
            </div>
            <p className="text-xs text-[#9FB2AA] tracking-[0.01em]">
              Selecione um registro para ler a sinopse editorial
            </p>
          </div>

          <div className="border-t border-white/15">
            {PUBLICATIONS.map((entry) => {
              const isOpen = selectedPubId === entry.id;
              return (
                <div key={entry.id} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setSelectedPubId(isOpen ? '' : entry.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5EEAD4]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                      <span className="font-mono tabular-nums text-xs text-[#5EEAD4] shrink-0">
                        {entry.year}
                      </span>
                      <div>
                        <span className="text-xs text-[#9FB2AA] tracking-[0.01em] block sm:inline sm:mr-3">
                          {entry.vehicle} <span aria-hidden="true">·</span> {entry.category}
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-medium text-white group-hover:text-[#5EEAD4] transition-colors mt-0.5 sm:mt-0">
                          {entry.title}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-[#9FB2AA] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#5EEAD4]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 sm:pl-14 pr-4">
                      <p className="text-sm leading-relaxed tracking-[0.01em] text-[#D3DDD9] max-w-prose">
                        {entry.excerpt}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
