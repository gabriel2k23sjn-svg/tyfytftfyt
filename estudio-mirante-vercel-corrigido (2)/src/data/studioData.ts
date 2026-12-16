export type ProjectCategory = 'Residencial' | 'Cultural' | 'Corporativo';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  areaSqm: number;
  client: string;
  image?: string;
  imageAlt: string;
  blueprintVariant?: 'courtyard' | 'contour';
  summary: string;
  challenge: string;
  solution: string;
  materials: string[];
  outcomeMetric: string;
  featuredSpan?: boolean;
}

export interface ServicePhase {
  number: string;
  id: string;
  title: string;
  shortDesc: string;
  durationWeeks: string;
  deliverables: string[];
  technicalFocus: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  organization: string;
  projectRef: string;
  quote: string;
  outcome: string;
}

export const HERO_METRICS = [
  {
    value: '42 Obras',
    detail: 'Projetos construídos entre 2012 e 2026',
  },
  {
    value: '18.400 m²',
    detail: 'Área executada em residências e galerias',
  },
  {
    value: '14 Anos',
    detail: 'Prática autoral em São Paulo e interior',
  },
  {
    value: '94%',
    detail: 'Entregas executivas dentro do prazo contratado',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pavilhao-da-serra',
    title: 'Pavilhão da Serra',
    category: 'Residencial',
    location: 'Alto da Boa Vista, São Paulo',
    year: '2025',
    areaSqm: 540,
    client: 'Família Vasconcelos',
    image: '/src/assets/images/hero_mirante_pavilion_1797292662795.jpg',
    imageAlt:
      'Pavilhão residencial em concreto aparente, brises de freijó e espelho d’água cercado por vegetação atlântica.',
    summary:
      'Residência térrea implantada sobre talude natural com vãos de 11 metros e ventilação cruzada integral.',
    challenge:
      'Integrar a área social a um fragmento preservado de mata nativa sem movimentação excessiva de terra.',
    solution:
      'Laje protendida apoiada em seis pilares periféricos e brises pivotantes de freijó que regulam a insolação poente.',
    materials: ['Concreto aparente', 'Freijó maciço', 'Travertino bruto', 'Vidro insulado'],
    outcomeMetric: 'Redução de 38% na demanda térmica de climatização',
    featuredSpan: true,
  },
  {
    id: 'casa-pinheiros',
    title: 'Casa Pinheiros',
    category: 'Residencial',
    location: 'Pinheiros, São Paulo',
    year: '2025',
    areaSqm: 385,
    client: 'Mariana & Henrique Braga',
    image: '/src/assets/images/project_casa_pinheiros_1797292663207.jpg',
    imageAlt:
      'Sala de estar com teto em concreto ripado, marcenaria de madeira clara e caixilhos metálicos voltados ao jardim.',
    summary:
      'Reforma estrutural de sobrado dos anos 1970 transformado em residência aberta para um jardim interno silencioso.',
    challenge:
      'Superar a compartimentação escura da construção original em um lote urbano estreito de 10 metros de frente.',
    solution:
      'Abertura de pátio lateral ajardinado e substituição das alvenarias térreas por pórtico metálico esbelto.',
    materials: ['Concreto ripado', 'Aço carbono', 'Lâmina de carvalho', 'Cimento queimado'],
    outcomeMetric: 'Ganho de 220% de iluminação natural nos ambientes sociais',
    featuredSpan: false,
  },
  {
    id: 'galeria-jardins',
    title: 'Galeria Jardins',
    category: 'Cultural',
    location: 'Jardim América, São Paulo',
    year: '2024',
    areaSqm: 920,
    client: 'Instituto Soma de Arte Contemporânea',
    image: '/src/assets/images/project_galeria_jardins_1797292663158.jpg',
    imageAlt:
      'Salão expositivo com paredes curvas brancas, claraboia zenital geométrica e piso em granilite claro.',
    summary:
      'Espaço expositivo de pé-direito duplo com iluminação zenital difusa calibrada para obras de grande formato.',
    challenge:
      'Controlar a incidência ultravioleta direta mantendo a leitura espacial da luz natural ao longo do dia.',
    solution:
      'Grelha estrutural em cobertura zenital com aletas difusoras e paredes acústicas em estuque mineral.',
    materials: ['Estuque mineral', 'Granilite lavado', 'Vidro laminado UV', 'Aço pintado'],
    outcomeMetric: '+65 mil visitantes no primeiro ciclo anual de exposições',
    featuredSpan: false,
  },
  {
    id: 'edificio-cobogo',
    title: 'Edifício Cobogó',
    category: 'Corporativo',
    location: 'Vila Madalena, São Paulo',
    year: '2024',
    areaSqm: 1280,
    client: 'Coletivo Norte Comunicação',
    image: '/src/assets/images/project_edificio_vila_1797292663266.jpg',
    imageAlt:
      'Fachada contemporânea em cobogós pré-moldados de concreto, átrio envidraçado e escada externa metálica.',
    summary:
      'Edifício-sede de quatro pavimentos com fachada filtrante em elementos vazados e circulação externa protegida.',
    challenge:
      'Criar áreas de trabalho confortáveis voltadas para oeste sem recorrer a fachadas cortina espelhadas.',
    solution:
      'Pele dupla em cobogós pré-moldados de geometria angular combinada a jardim vertical interno no átrio.',
    materials: ['Cobogó pré-moldado', 'Aço corten e preto', 'Vidro temperado', 'Concreto armado'],
    outcomeMetric: 'Certificação LEED Gold e 41% de economia elétrica anual',
    featuredSpan: true,
  },
  {
    id: 'atelie-paulista',
    title: 'Ateliê Paulista',
    category: 'Cultural',
    location: 'Bela Vista, São Paulo',
    year: '2023',
    areaSqm: 460,
    client: 'Fundação Acervo Vivo',
    imageAlt: 'Planta baixa esquemática e corte técnico do Ateliê Paulista.',
    blueprintVariant: 'courtyard',
    summary:
      'Retrofit de galpão gráfico de 1954 convertido em reserva técnica climatizada, biblioteca e auditório aberto.',
    challenge:
      'Compatibilizar cargas elevadas de arquivos deslizantes com a estrutura original de alvenaria portante.',
    solution:
      'Inserção de laje independente em steel deck e pátio central descoberto que organiza o fluxo do público.',
    materials: ['Tijolo maciço', 'Steel deck', 'Piso epóxi fosco', 'Pinho-de-riga'],
    outcomeMetric: 'Preservação de 100% da fachada histórica original',
    featuredSpan: false,
  },
  {
    id: 'sede-itatiba',
    title: 'Casa de Campo Itatiba',
    category: 'Residencial',
    location: 'Itatiba, São Paulo',
    year: '2023',
    areaSqm: 690,
    client: 'Família Nogueira',
    imageAlt: 'Desenho técnico de implantação em curvas de nível da Casa de Campo Itatiba.',
    blueprintVariant: 'contour',
    summary:
      'Conjunto de três volumes independentes conectados por passarela coberta sobre curvas de nível suaves.',
    challenge:
      'Acomodar programas de convivência e hospedagem mantendo a leitura aberta da paisagem rural.',
    solution:
      'Volumes deslocados em planta que criam praças protegidas do vento sul e enquadram a serra ao norte.',
    materials: ['Taipa estabilizada', 'Eucalipto tratado', 'Pedra madeira', 'Zinco pré-oxidado'],
    outcomeMetric: 'Reaproveitamento de 100% das águas pluviais para irrigação',
    featuredSpan: false,
  },
];

export const SERVICE_PHASES: ServicePhase[] = [
  {
    number: '01',
    id: 'viabilidade',
    title: 'Estudo Preliminar & Terreno',
    shortDesc: 'Levantamento solar, topográfico, legal e concepção volumétrica inicial.',
    durationWeeks: '4 a 6 semanas',
    deliverables: [
      'Análise de insolação, ventos dominantes e legislação municipal',
      'Plantas de implantação e estudos de massa em maquete digital e física',
      'Estimativa paramétrica inicial de custo por metro quadrado',
    ],
    technicalFocus: 'Definição do partido arquitetônico e viabilidade financeira antes do detalhamento.',
  },
  {
    number: '02',
    id: 'executivo',
    title: 'Projeto Executivo & BIM',
    shortDesc: 'Compatibilização integral entre arquitetura, estrutura e instalações.',
    durationWeeks: '8 a 12 semanas',
    deliverables: [
      'Modelo federado BIM com detecção prévia de interferências',
      'Caderno completo de detalhamento construtivo, esquadrias e paginações',
      'Planilha quantitativa para concorrência limpa entre construtoras',
    ],
    technicalFocus: 'Redução drástica de aditivos e retrabalhos durante a execução no canteiro.',
  },
  {
    number: '03',
    id: 'interiores',
    title: 'Arquitetura de Interiores',
    shortDesc: 'Marcenaria sob medida, iluminação técnica, acústica e curadoria de materiais.',
    durationWeeks: '6 a 9 semanas',
    deliverables: [
      'Desenho executivo de marcenaria, serralheria e marmoraria',
      'Projeto luminotécnico com cenários de uso e especificações de IRC',
      'Especificação completa de mobiliário nacional e revestimentos',
    ],
    technicalFocus: 'Continuidade material entre a casca arquitetônica e o uso cotidiano dos espaços.',
  },
  {
    number: '04',
    id: 'obra',
    title: 'Gestão e Acompanhamento de Obra',
    shortDesc: 'Visitas técnicas periódicas, controle de qualidade e diário de obra.',
    durationWeeks: 'Durante toda a execução',
    deliverables: [
      'Reuniões semanais em canteiro com atas e registro fotográfico técnico',
      'Aprovação de amostras, protótipos de fachada e testes de estanqueidade',
      'Conferência de medições físicas para liberação de faturas de empreiteiros',
    ],
    technicalFocus: 'Fidelidade rigorosa ao projeto aprovado e controle contínuo de prazo.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-soma',
    author: 'Beatriz Alencar',
    role: 'Diretora Executiva',
    organization: 'Instituto Soma de Arte Contemporânea',
    projectRef: 'Galeria Jardins · 920 m²',
    quote:
      'Assumimos um imóvel comercial compartimentado e com iluminação artificial deficiente. O Estúdio Mirante redesenhou a cobertura zenital e o fluxo das salas sem estourar o orçamento de reforma.',
    outcome: 'Inauguração entregue 11 dias antes da abertura da bienal paralela.',
  },
  {
    id: 'dep-norte',
    author: 'Rafael Camargo',
    role: 'Sócio-Fundador',
    organization: 'Coletivo Norte Comunicação',
    projectRef: 'Edifício Cobogó · 1.280 m²',
    quote:
      'Antes da mudança, gastávamos alto com ar-condicionado e trabalhávamos em lajes sem contato visual. A fachada em cobogós e o átrio verde transformaram a rotina de 68 pessoas.',
    outcome: 'Economia mensal de 41% em energia elétrica comprovada no primeiro ano.',
  },
];
