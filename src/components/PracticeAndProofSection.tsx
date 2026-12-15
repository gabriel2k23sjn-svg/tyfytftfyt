import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PRACTICE_AREAS, TESTIMONIALS } from '../data/studioData';

export function PracticeAndProofSection() {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section id="atuacao" className="py-16 lg:py-24 border-b border-[#DCE3DF]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm text-[#4A5752] mb-2">Escopo técnico e metodologia</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] mb-8">
              Atuação e método
            </h2>

            <div className="border-t border-[#DCE3DF]">
              {PRACTICE_AREAS.map((area, index) => {
                const isOpen = expandedIndex === index;
                return (
                  <div key={area.number} className="border-b border-[#DCE3DF]">
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full py-6 flex items-start justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono tabular-nums text-sm text-[#0F766E] shrink-0">
                          {area.number}.
                        </span>
                        <div>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111916] group-hover:text-[#0F766E] transition-colors">
                            {area.title}
                          </h3>
                          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4A5752] max-w-prose">
                            {area.summary}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5752] shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F766E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-6 pl-9 pr-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-[#111916]">Entregas principais</p>
                          <p className="mt-1 text-[#4A5752] leading-relaxed">
                            {area.deliverables}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#111916]">
                            Prazo e processo ·{' '}
                            <span className="font-mono tabular-nums font-normal text-[#4A5752]">
                              {area.timeline}
                            </span>
                          </p>
                          <p className="mt-1 text-[#4A5752] leading-relaxed">
                            {area.methodology}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="text-sm text-[#4A5752] mb-2">Resultados em obra</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111916]">
                Relatos de clientes
              </h3>
            </div>

            {TESTIMONIALS.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm sm:text-[15px] leading-[1.65] text-[#111916]">
                  “{testimonial.quote}”
                </blockquote>

                <figcaption className="pt-5 border-t border-[#DCE3DF]">
                  <p className="text-sm font-semibold text-[#111916]">{testimonial.author}</p>
                  <p className="text-xs text-[#4A5752] mt-0.5">
                    {testimonial.role} <span aria-hidden="true">·</span> {testimonial.organization}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#0F766E]">{testimonial.outcome}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
