export function Footer() {
  return (
    <footer className="bg-[#F8F8F6] py-12">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <span className="font-display text-lg font-semibold tracking-tight text-[#141518]">
            Várzea Arquitetura
          </span>
          <p className="mt-1.5 text-xs text-[#52545C]">
            Rua Wisard, 312 <span aria-hidden="true">·</span> Vila Madalena, São Paulo — SP{' '}
            <span aria-hidden="true">·</span> CAU/SP PJ 41928-0
          </p>
        </div>

        <nav
          aria-label="Navegação do rodapé"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52545C]"
        >
          <a href="#projetos" className="hover:text-[#141518] transition-colors whitespace-nowrap">
            Projetos
          </a>
          <a href="#atuacao" className="hover:text-[#141518] transition-colors whitespace-nowrap">
            Atuação
          </a>
          <a href="#estudio" className="hover:text-[#141518] transition-colors whitespace-nowrap">
            Estúdio
          </a>
          <a
            href="#publicacoes"
            className="hover:text-[#141518] transition-colors whitespace-nowrap"
          >
            Publicações
          </a>
          <a href="#contato" className="hover:text-[#141518] transition-colors whitespace-nowrap">
            Contato
          </a>
        </nav>

        <p className="text-xs text-[#52545C] whitespace-nowrap">
          © 2026 Várzea Arquitetura
        </p>
      </div>
    </footer>
  );
}
