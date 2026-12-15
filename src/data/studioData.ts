export type ProjectCategory = 'Todos' | 'Residencial' | 'Cultural' | 'Corporativo';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  location: string;
  year: string;
  areaSqm: string;
  image?: string;
  imageAlt?: string;
  isBlueprintPlate?: boolean;
  summary: string;
  narrative: string;
  performanceMetric: string;
  materials: string[];
  featuredSpan?: boolean;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PracticeArea {
  number: string;
  title: string;
  summary: string;
  deliverables: string;
  timeline: string;
  methodology: string;
}

export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface PublicationEntry {
  id: string;
  year: string;
  vehicle: string;
  title: string;
  category: string;
  excerpt: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_modern_pavilion_1797378139559.jpg',
  alt: 'Pavilhão residencial em concreto aparente, vidro e brises de madeira em meio à Mata Atlântica na Serra da Cantareira.',
  caption: 'Pavilhão Cantareira · Serra da Cantareira, SP',
};

export const STUDIO_ATELIER_IMAGE = {
  src: '/src/assets/images/studio_team_atelier_1797378139355.jpg',
  alt: 'Bancada de trabalho do estúdio Várzea Arquitetura com maquetes de madeira, pranchas impressas e amostras de pedra e concreto.',
};

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '38',
    label: 'Obras entregues',
    detail: 'Residências, espaços culturais e sedes corporativas concluídas.',
  },
  {
    value: '14.200 m²',
    label: 'Área construída',
    detail: 'Projetos executados no estado de São Paulo e Serra da Mantiqueira.',
  },
  {
    value: '11',
    label: 'Prêmios nacionais',
    detail: 'Reconhecimentos do IAB-SP, Bienal de Arquitetura e AsBEA.',
  },
  {
    value: '2016',
    label: 'Fundação em SP',
    detail: 'Prática contínua dedicada à matéria prima local e eficiência passiva.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'galeria-paulista',
    title: 'Galeria Paulista de Arte',
    category: 'Cultural',
    location: 'Jardins, São Paulo',
    year: '2024',
    areaSqm: '1.150 m²',
    image: '/src/assets/images/project_galeria_jardins_1797378139281.jpg',
    imageAlt: 'Interior da Galeria Paulista de Arte com grelha estrutural em concreto aparente, iluminação zenital difusa e piso mineral.',
    summary:
      'Grelha estrutural em concreto protendido que filtra a luz zenital natural e cria vãos livres de 18 metros para exposições de grande escala.',
    narrative:
      'Implantada em um lote estreito nos Jardins, a galeria substitui a iluminação artificial contínua por claraboias orientadas a sul protegidas por vigas profundas de concreto. O visitante percorre três salas sequenciais conectadas por um jardim interno de transição.',
    performanceMetric: '-44% consumo elétrico anual com luz zenital calibrada',
    materials: ['Concreto armado aparente', 'Granito flameado', 'Vidro laminado difusor'],
    featuredSpan: true,
  },
  {
    id: 'casa-alto-pinheiros',
    title: 'Casa Alto de Pinheiros',
    category: 'Residencial',
    location: 'Pinheiros, São Paulo',
    year: '2025',
    areaSqm: '480 m²',
    image: '/src/assets/images/project_casa_pinheiros_1797378136694.jpg',
    imageAlt: 'Residência contemporânea com balanço em concreto, brises verticais de freijó e espelho d’água no pátio central.',
    summary:
      'Pátio central com espelho d’água e painéis articulados em madeira freijó para ventilação cruzada contínua em clima urbano.',
    narrative:
      'Organizada em dois blocos em L que abraçam um jardim sombreado, a casa reduz o ganho térmico da fachada oeste por meio de muxarabis deslizantes de freijó certificado e um reservatório raso que resfria o ar antes da entrada nas salas.',
    performanceMetric: '-38% carga térmica de climatização no verão',
    materials: ['Concreto em fôrma de pinus', 'Madeira freijó maciça', 'Basalto serrado'],
    featuredSpan: false,
  },
  {
    id: 'sede-vila-madalena',
    title: 'Sede Estúdio Vila Madalena',
    category: 'Corporativo',
    location: 'Vila Madalena, São Paulo',
    year: '2024',
    areaSqm: '640 m²',
    image: '/src/assets/images/project_sede_vila_madalena_1797378136975.jpg',
    imageAlt: 'Galpão industrial requalificado com mezanino em madeira laminada colada, treliças metálicas e jardim interno.',
    summary:
      'Requalificação de antigo galpão gráfico dos anos 1960 com inserção de mezanino em madeira engenheirada e jardim central.',
    narrative:
      'Em vez de demolir a estrutura fabril original, o projeto preservou as tesouras metálicas e a alvenaria de tijolo maciço, removendo parte da cobertura central para abrir um pátio de samambaias e trazer ar fresco às estações de trabalho.',
    performanceMetric: '82% da estrutura original preservada na reforma',
    materials: ['Aço estrutural existente', 'Madeira laminada colada (MLC)', 'Tijolo maciço'],
    featuredSpan: false,
  },
  {
    id: 'pavilhao-botanico-serra',
    title: 'Pavilhão Botânico da Serra',
    category: 'Cultural',
    location: 'Campos do Jordão, SP',
    year: '2023',
    areaSqm: '310 m²',
    isBlueprintPlate: true,
    summary:
      'Estação de pesquisa de flora de altitude estruturada em módulos leves de aço patinável apoiados sobre sapatas pontuais sem corte de raízes.',
    narrative:
      'Concebido como um mirante técnico suspenso sobre a declividade natural da Mantiqueira, o pavilhão adota uma malha modular de 4,20 metros que permitiu pré-fabricação integral fora do sítio e montagem limpa em onze dias úteis.',
    performanceMetric: '91% de permeabilidade mantida no terreno natural',
    materials: ['Aço patinável', 'Eucalipto autoclavado', 'Policarbonato alveolar'],
    featuredSpan: true,
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: '01',
    title: 'Arquitetura Residencial e Multifamiliar',
    summary:
      'Casas urbanas, residências de serra e edifícios residenciais de pequena escala projetados com foco em conforto higrotérmico e iluminação natural.',
    deliverables: 'Estudo de viabilidade, projeto legal, executivo completo e detalhamento de marcenaria.',
    timeline: '5 a 8 meses de projeto',
    methodology: 'Simulação solar horária e modelagem BIM integrada desde a etapa de anteprojeto.',
  },
  {
    number: '02',
    title: 'Equipamentos Culturais e Exposições',
    summary:
      'Galerias de arte, pavilhões temporários, centros culturais e desenho expográfico orientados por clareza espacial e acústica calibrada.',
    deliverables: 'Plano diretor espacial, projeto luminotécnico natural/artificial e coordenação técnica.',
    timeline: '6 a 10 meses de projeto',
    methodology: 'Ensaios de iluminação em maquete física escala 1:20 e especificação de materiais minerais.',
  },
  {
    number: '03',
    title: 'Espaços Corporativos e Retrofit Urbano',
    summary:
      'Requalificação de galpões industriais e edifícios comerciais históricos com redução de resíduos construtivos e flexibilidade de layout.',
    deliverables: 'Diagnóstico estrutural, projeto de interiores corporativos e compatibilização de instalações.',
    timeline: '4 a 7 meses de projeto',
    methodology: 'Auditoria de elementos reaproveitáveis combinada com sistemas secos de montagem rápida.',
  },
  {
    number: '04',
    title: 'Paisagismo e Direção de Obra',
    summary:
      'Desenho de jardins com espécies nativas de baixa manutenção hídrica e acompanhamento técnico rigoroso até a entrega das chaves.',
    deliverables: 'Projeto paisagístico, caderno de encargos, visitas semanais e controle de qualidade em obra.',
    timeline: 'Acompanhamento contínuo durante a execução',
    methodology: 'Curadoria direta em viveiros do interior paulista e fiscalização por listas de verificação.',
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    quote:
      'A substituição da cobertura fechada pelas vigas zenitais transformou completamente a experiência de nossas exposições. Eliminamos o uso diurno de projetores nas salas principais sem comprometer a proteção das obras.',
    author: 'Marina Vasconcelos',
    role: 'Diretora Executiva',
    organization: 'Galeria Paulista de Arte',
    outcome: 'Redução de 44% no consumo anual de energia elétrica nos primeiros 12 meses de operação.',
  },
  {
    quote:
      'O estúdio conduziu a requalificação do nosso galpão mantendo 82% da alvenaria e das treliças originais. A inserção do jardim interno reduziu o ruído reverberado e consolidou nossa equipe no mesmo endereço por mais uma década.',
    author: 'Eduardo Monteiro',
    role: 'Sócio-Fundador',
    organization: 'Editora Meridiano (Sede Vila Madalena)',
    outcome: 'Obra entregue dentro do orçamento acordado em 7 meses, com zero aditivos estruturais.',
  },
];

export const PUBLICATIONS: PublicationEntry[] = [
  {
    id: 'iab-2024',
    year: '2024',
    vehicle: 'Prêmio IAB-SP',
    title: 'Menção Honrosa — Categoria Edificações Culturais (Galeria Paulista de Arte)',
    category: 'Premiação',
    excerpt:
      'O júri destacou a precisão construtiva da grelha protendida em concreto aparente e a solução passiva para filtragem da luz natural em lote urbano adensado.',
  },
  {
    id: 'bienal-2023',
    year: '2023',
    vehicle: '14ª Bienal Internacional de Arquitetura de São Paulo',
    title: 'Obra Selecionada — Pavilhão Botânico da Serra e Infraestruturas Leves',
    category: 'Exposição',
    excerpt:
      'Apresentado na mostra principal com desenhos originais em nanquim e protótipo de nó estrutural em aço patinável desmontável.',
  },
  {
    id: 'revista-projeto',
    year: '2025',
    vehicle: 'Revista Projeto · Edição 492',
    title: 'Dossiê Arquitetura Paulista: O Pátio Como Regulador Climático',
    category: 'Publicação',
    excerpt:
      'Reportagem técnica de 12 páginas analisando a Casa Alto de Pinheiros, com cortes construtivos detalhando os painéis deslizantes em freijó.',
  },
  {
    id: 'monografia-varzea',
    year: '2025',
    vehicle: 'Edições Várzea',
    title: 'Matéria e Clima: Caderno de Obras 2016–2025',
    category: 'Monografia',
    excerpt:
      'Publicação impressa reunindo ensaios críticos, tabelas de desempenho térmico e pranchas executivas de dez obras construídas pelo escritório.',
  },
];
