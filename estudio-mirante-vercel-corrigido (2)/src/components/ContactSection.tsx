import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { ProjectCategory } from '../data/studioData';

interface ContactSectionProps {
  preselectedCategory?: ProjectCategory | null;
  preselectedReference?: string | null;
}

const TYPOLOGIES: ProjectCategory[] = ['Residencial', 'Cultural', 'Corporativo'];

const SCOPE_OPTIONS = [
  { id: 'estudo', label: 'Estudo Preliminar', weeks: 5 },
  { id: 'executivo', label: 'Projeto Executivo & BIM', weeks: 9 },
  { id: 'interiores', label: 'Arquitetura de Interiores', weeks: 6 },
  { id: 'obra', label: 'Acompanhamento de Obra', weeks: 0 },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedCategory,
  preselectedReference,
}) => {
  // Interactive Scope Estimator State
  const [typology, setTypology] = useState<ProjectCategory>('Residencial');
  const [areaSqm, setAreaSqm] = useState<number>(380);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'estudo',
    'executivo',
    'interiores',
  ]);

  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    typology: ProjectCategory;
    areaSqm: number;
    estimatedWeeks: number;
  } | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setTypology(preselectedCategory);
    }
    if (preselectedReference) {
      setMessage(
        `Tenho interesse em desenvolver um projeto com referências próximas ao trabalho "${preselectedReference}".`
      );
    }
  }, [preselectedCategory, preselectedReference]);

  const toggleScope = (scopeId: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scopeId)) {
        if (prev.length === 1) return prev; // Keep at least 1 selected
        return prev.filter((id) => id !== scopeId);
      }
      return [...prev, scopeId];
    });
  };

  const estimatedWeeks = useMemo(() => {
    const baseWeeks = SCOPE_OPTIONS.reduce((acc, item) => {
      return selectedScopes.includes(item.id) ? acc + item.weeks : acc;
    }, 0);
    const scaleFactor = areaSqm > 800 ? 4 : areaSqm > 450 ? 2 : 0;
    const typologyBonus = typology === 'Cultural' ? 3 : typology === 'Corporativo' ? 2 : 0;
    return Math.max(4, baseWeeks + scaleFactor + typologyBonus);
  }, [selectedScopes, areaSqm, typology]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para contato.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp com DDD (mínimo 10 dígitos).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Descreva brevemente o terreno, imóvel ou necessidade (mínimo 10 caracteres).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmittedSummary({
      name: name.trim(),
      email: email.trim(),
      typology,
      areaSqm,
      estimatedWeeks,
    });
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#1E40AF] mb-2">
            Novos Projetos
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111315]"
            style={{ textWrap: 'balance' }}
          >
            Simule o prazo do estudo e agende uma conversa inicial.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Scope & Timeline Estimator */}
          <div className="lg:col-span-5 bg-white border border-[#E2E4E8] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#111315]">
                Estimador preliminar de escopo
              </h3>
              <p className="text-xs text-[#5A606B] mt-1">
                Ajuste a tipologia e a metragem para estimar o tempo de projeto.
              </p>
            </div>

            {/* Typology Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#111315]">
                Tipologia do projeto
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFEFEA] rounded-lg border border-[#E2E4E8]">
                {TYPOLOGIES.map((item) => {
                  const isActive = typology === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTypology(item)}
                      className={`py-2 px-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#111315] shadow-xs'
                          : 'text-[#5A606B] hover:text-[#111315]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="area-range" className="font-medium text-[#111315]">
                  Área estimada
                </label>
                <span className="font-mono font-medium tabular-nums text-[#1E40AF]">
                  {areaSqm.toLocaleString('pt-BR')} m²
                </span>
              </div>
              <input
                id="area-range"
                type="range"
                min={80}
                max={1500}
                step={20}
                value={areaSqm}
                onChange={(e) => setAreaSqm(Number(e.target.value))}
                className="w-full accent-[#1E40AF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#5A606B]">
                <span>80 m²</span>
                <span>750 m²</span>
                <span>1.500 m²</span>
              </div>
            </div>

            {/* Scope Checkboxes */}
            <div className="space-y-2.5">
              <span className="block text-xs font-medium text-[#111315]">
                Frentes incluídas
              </span>
              <div className="space-y-2">
                {SCOPE_OPTIONS.map((option) => {
                  const checked = selectedScopes.includes(option.id);
                  return (
                    <label
                      key={option.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-[#E2E4E8] hover:border-[#C7CAD1] bg-[#F7F7F5]/60 cursor-pointer transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-sm text-[#111315]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleScope(option.id)}
                          className="w-4 h-4 accent-[#1E40AF] rounded cursor-pointer"
                        />
                        {option.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#5A606B]">
                        {option.weeks > 0 ? `${option.weeks} sem` : 'Obra'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Live Estimate Readout */}
            <div className="pt-5 border-t border-[#E2E4E8] flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-[#5A606B]">Duração estimada de projeto</p>
                <p className="text-xs text-[#5A606B] mt-0.5">
                  {typology} · {areaSqm.toLocaleString('pt-BR')} m²
                </p>
              </div>
              <p className="font-display text-2xl font-bold tabular-nums text-[#111315]">
                {estimatedWeeks} semanas
              </p>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E4E8] rounded-2xl p-6 sm:p-8">
            {submittedSummary ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3 text-[#111315]">
                  <CheckCircle2 className="w-6 h-6 text-[#1E40AF] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      Solicitação registrada com sucesso
                    </h3>
                    <p className="text-sm text-[#5A606B] mt-1 leading-relaxed">
                      Obrigado, {submittedSummary.name}. Nossa equipe técnica analisará seu briefing e retornará pelo e-mail{' '}
                      <span className="font-medium text-[#111315]">{submittedSummary.email}</span>{' '}
                      em até 1 dia útil com opções de horário para a conversa inicial.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E2E4E8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-[#5A606B]">Tipologia</span>
                    <p className="font-medium text-[#111315] mt-0.5">{submittedSummary.typology}</p>
                  </div>
                  <div>
                    <span className="text-[#5A606B]">Área de referência</span>
                    <p className="font-mono font-medium tabular-nums text-[#111315] mt-0.5">
                      {submittedSummary.areaSqm.toLocaleString('pt-BR')} m²
                    </p>
                  </div>
                  <div>
                    <span className="text-[#5A606B]">Prazo estimado</span>
                    <p className="font-mono font-medium tabular-nums text-[#1E40AF] mt-0.5">
                      {submittedSummary.estimatedWeeks} semanas
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-semibold text-[#111315] bg-[#EFEFEA] hover:bg-[#E2E4E8] rounded-lg transition-colors cursor-pointer"
                >
                  Enviar nova solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#111315] mb-1.5"
                    >
                      Nome completo
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Ex.: Mariana Vasconcelos"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-[#F7F7F5]/60 text-[#111315] placeholder:text-[#5A606B]/60 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 ${
                        errors.name ? 'border-red-700' : 'border-[#E2E4E8] focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#111315] mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="nome@empresa.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-[#F7F7F5]/60 text-[#111315] placeholder:text-[#5A606B]/60 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 ${
                        errors.email ? 'border-red-700' : 'border-[#E2E4E8] focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#111315] mb-1.5"
                  >
                    Telefone ou WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="(11) 99999-0000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-[#F7F7F5]/60 text-[#111315] placeholder:text-[#5A606B]/60 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 ${
                      errors.phone ? 'border-red-700' : 'border-[#E2E4E8] focus:border-[#1E40AF]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#111315] mb-1.5"
                  >
                    Sobre o terreno, imóvel e objetivos
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Conte a localização do lote ou imóvel, previsão de início e principais necessidades espaciais."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F7F7F5]/60 text-[#111315] placeholder:text-[#5A606B]/60 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 resize-y ${
                      errors.message ? 'border-red-700' : 'border-[#E2E4E8] focus:border-[#1E40AF]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5A606B]">
                    Escopo selecionado: <span className="font-medium text-[#111315]">{typology} · {areaSqm.toLocaleString('pt-BR')} m²</span>
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Solicitação
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
