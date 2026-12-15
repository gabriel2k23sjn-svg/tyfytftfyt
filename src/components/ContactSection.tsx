import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

type BriefingTypology = 'Residencial' | 'Cultural' | 'Corporativo' | 'Paisagismo';

const TYPOLOGIES: BriefingTypology[] = ['Residencial', 'Cultural', 'Corporativo', 'Paisagismo'];

interface FormState {
  name: string;
  email: string;
  typology: BriefingTypology;
  areaSqm: string;
  location: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  location?: string;
  notes?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    typology: 'Residencial',
    areaSqm: '',
    location: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Informe um endereço de e-mail para retorno.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'O formato de e-mail informado não é válido.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Informe a cidade ou bairro do terreno/imóvel.';
    }
    if (!form.notes.trim() || form.notes.trim().length < 12) {
      nextErrors.notes = 'Descreva brevemente o terreno, programa ou prazo desejado.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const code = `VRZ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedProtocol(code);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      typology: 'Residencial',
      areaSqm: '',
      location: '',
      notes: '',
    });
    setErrors({});
    setSubmittedProtocol(null);
  };

  return (
    <section id="contato" className="py-16 lg:py-24 bg-[#F8F8F6] border-b border-[#E2E2DE]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#52545C] mb-2">Novos projetos · 2026–2027</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141518]">
              Agendar conversa inicial
            </h2>
            <p className="mt-5 text-base leading-[1.65] text-[#52545C] max-w-[46ch]">
              Compartilhe as dimensões aproximadas, localização e objetivos do seu terreno ou
              espaço existente. Nossa equipe técnica responde em até dois dias úteis com uma
              proposta de reunião presencial em São Paulo ou por videoconferência.
            </p>

            <div className="mt-10 pt-8 border-t border-[#E2E2DE] space-y-4 text-sm">
              <div>
                <p className="text-xs text-[#52545C]">Endereço do ateliê</p>
                <p className="mt-1 font-medium text-[#141518]">
                  Rua Wisard, 312 — Vila Madalena, São Paulo
                </p>
              </div>
              <div>
                <p className="text-xs text-[#52545C]">Contato direto</p>
                <a
                  href="mailto:contato@varzeaarquitetura.com.br"
                  className="mt-1 inline-block font-medium text-[#141518] hover:text-[#1D4ED8] transition-colors underline underline-offset-4 decoration-[#E2E2DE] hover:decoration-[#1D4ED8]"
                >
                  contato@varzeaarquitetura.com.br
                </a>
              </div>
              <div>
                <p className="text-xs text-[#52545C]">Horário de atendimento</p>
                <p className="mt-1 font-mono tabular-nums text-xs text-[#141518]">
                  Segunda a Sexta · 09:00 — 18:30
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedProtocol ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border border-[#E2E2DE] rounded-xl p-8 sm:p-10"
              >
                <div className="flex items-center gap-3 text-[#14532D]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold">Solicitação registrada com sucesso</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-[#141518]">
                  Obrigado, {form.name.split(' ')[0]}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52545C] max-w-prose">
                  Recebemos seu resumo para o estudo <strong className="text-[#141518]">{form.typology}</strong> em{' '}
                  <strong className="text-[#141518]">{form.location}</strong>. Enviaremos opções de
                  horário para <span className="text-[#141518] font-medium">{form.email}</span>.
                </p>

                <div className="mt-6 py-4 border-y border-[#E2E2DE] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-[#52545C]">Referência</p>
                    <p className="mt-1 font-mono tabular-nums font-semibold text-[#141518]">
                      {submittedProtocol}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52545C]">Tipologia</p>
                    <p className="mt-1 font-semibold text-[#141518]">{form.typology}</p>
                  </div>
                  <div>
                    <p className="text-[#52545C]">Área estimada</p>
                    <p className="mt-1 font-mono tabular-nums font-semibold text-[#141518]">
                      {form.areaSqm.trim() ? `${form.areaSqm.trim()} m²` : 'A definir'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-5 py-2.5 text-sm font-medium text-[#141518] bg-[#EFEFE9] rounded-lg hover:bg-[#E2E2DE] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Enviar nova solicitação
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#E2E2DE] rounded-xl p-6 sm:p-8 space-y-6"
              >
                <div>
                  <span className="block text-xs font-semibold text-[#141518] mb-2">
                    Tipologia do projeto
                  </span>
                  <div
                    role="group"
                    aria-label="Selecionar tipologia do projeto"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  >
                    {TYPOLOGIES.map((type) => {
                      const active = form.typology === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, typology: type }))}
                          aria-pressed={active}
                          className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                            active
                              ? 'bg-[#141518] text-white border-[#141518]'
                              : 'bg-[#F8F8F6] text-[#52545C] border-[#E2E2DE] hover:text-[#141518]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#141518] mb-1.5"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Ex.: Mariana Albuquerque"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F8F8F6] text-[#141518] placeholder:text-[#52545C]/60 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                        errors.name ? 'border-[#B91C1C]' : 'border-[#E2E2DE]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#141518] mb-1.5"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="mariana@empresa.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F8F8F6] text-[#141518] placeholder:text-[#52545C]/60 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#E2E2DE]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-semibold text-[#141518] mb-1.5"
                    >
                      Cidade ou bairro *
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                      placeholder="Ex.: Alto de Pinheiros, São Paulo"
                      aria-invalid={Boolean(errors.location)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F8F8F6] text-[#141518] placeholder:text-[#52545C]/60 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                        errors.location ? 'border-[#B91C1C]' : 'border-[#E2E2DE]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-xs font-semibold text-[#141518] mb-1.5"
                    >
                      Área estimada (m²)
                    </label>
                    <input
                      id="contact-area"
                      type="text"
                      inputMode="numeric"
                      value={form.areaSqm}
                      onChange={(e) => setForm((prev) => ({ ...prev, areaSqm: e.target.value }))}
                      placeholder="Ex.: 450"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-[#E2E2DE] bg-[#F8F8F6] text-[#141518] placeholder:text-[#52545C]/60 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-[#141518] mb-1.5"
                  >
                    Resumo do terreno ou demanda *
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Conte sobre o momento atual do projeto, topografia ou edificação existente e previsão de início."
                    aria-invalid={Boolean(errors.notes)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F8F8F6] text-[#141518] placeholder:text-[#52545C]/60 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] resize-y ${
                      errors.notes ? 'border-[#B91C1C]' : 'border-[#E2E2DE]'
                    }`}
                  />
                  {errors.notes && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.notes}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#52545C]">
                    Campos marcados com * são obrigatórios para análise técnica inicial.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#141518] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Enviar solicitação
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
