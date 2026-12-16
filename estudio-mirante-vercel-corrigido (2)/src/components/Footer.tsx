import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#EFEFEA] border-t border-[#E2E4E8] py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-[#D4D6DC]">
          <div className="space-y-2 max-w-sm">
            <a
              href="#topo"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('topo');
              }}
              className="font-display text-lg font-bold tracking-tight text-[#111315]"
            >
              Estúdio Mirante
            </a>
            <p className="text-xs text-[#5A606B] leading-relaxed">
              Arquitetura contemporânea, interiores e espaços culturais em São Paulo e interior.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-2">
              <p className="font-semibold text-[#111315]">Navegação</p>
              <ul className="space-y-1.5 text-[#5A606B]">
                <li>
                  <a
                    href="#projetos"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('projetos');
                    }}
                    className="hover:text-[#111315] transition-colors"
                  >
                    Projetos
                  </a>
                </li>
                <li>
                  <a
                    href="#servicos"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('servicos');
                    }}
                    className="hover:text-[#111315] transition-colors"
                  >
                    Serviços
                  </a>
                </li>
                <li>
                  <a
                    href="#estudio"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('estudio');
                    }}
                    className="hover:text-[#111315] transition-colors"
                  >
                    Estúdio
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contato');
                    }}
                    className="hover:text-[#111315] transition-colors"
                  >
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#111315]">Ateliê</p>
              <p className="text-[#5A606B] leading-relaxed">
                Rua Aspicuelta, 412
                <br />
                Vila Madalena, São Paulo — SP
                <br />
                CEP 05433-010
              </p>
            </div>

            <div className="space-y-2 col-span-2 sm:col-span-1">
              <p className="font-semibold text-[#111315]">Atendimento</p>
              <p className="text-[#5A606B] leading-relaxed">
                <a
                  href="mailto:contato@estudiomirante.com.br"
                  className="hover:text-[#1E40AF] transition-colors"
                >
                  contato@estudiomirante.com.br
                </a>
                <br />
                Segunda a Sexta · 9h às 18h
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A606B]">
          <p>© 2026 Estúdio Mirante Arquitetura Ltda. Todos os direitos reservados.</p>
          <p className="font-mono tabular-nums">CAU/SP PJ-48291</p>
        </div>
      </div>
    </footer>
  );
};
