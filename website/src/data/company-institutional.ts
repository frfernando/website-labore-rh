/**
 * Conteúdo institucional oficial — fonte: docs-complementar/
 * «A Empresa Labore RH e Engenharia - V. 06-2025.pdf»
 */

export const INSTITUTIONAL_SOURCE = 'A Empresa Labore RH e Engenharia — V. 06-2025';

export const COMPANY_ABOUT = {
  intro:
    'A Labore Recursos Humanos, com sede em Presidente Prudente, é uma empresa especializada em fornecer consultoria no desenvolvimento e estruturação dos talentos e sistemas para a implantação de processos e gestão de pessoas.',
  team:
    'Contamos com uma equipe de profissionais altamente qualificados e experientes, com passagens por empresas de diversos segmentos do mercado, especializados e em constante aperfeiçoamento, certificados pelas melhores instituições de ensino.',
  partnership:
    'A Labore tem como princípio norteador o estabelecimento de parceria com seus clientes, buscando a satisfação das necessidades de cada organização e a superação de suas expectativas. Compartilhamos a crença de que a melhoria contínua da prestação de serviços está na qualidade da relação com os clientes, no conhecimento e no respeito à cultura, valores e filosofia de cada organização.',
  followUp:
    'Garantimos um serviço ágil e eficiente por meio de rigoroso acompanhamento do trabalhador no processo de integração e no posto de trabalho, assegurando adaptação e manutenção de um bom nível de produtividade.',
};

export const COMPANY_MISSION =
  'Contribuir para o Desenvolvimento de Pessoas e Organizações, privilegiando e valorizando o capital intelectual como fonte inesgotável de criatividade e saber.';

export const COMPANY_VISION =
  'Ser reconhecida nacionalmente pela qualidade na prestação de serviços, priorizando e garantindo a satisfação de nossos clientes.';

export const COMPANY_VALUES = [
  'Ética',
  'Profissionalismo',
  'Trabalho em Equipe',
  'Competência',
  'Respeito aos clientes e parceiros',
  'Comprometimento',
  'Credibilidade',
  'Aplicabilidade',
  'Agilidade',
] as const;

/** Etapas do processo seletivo (documento institucional). */
export const SELECTION_PROCESS_STAGES = [
  'Testes de conhecimentos em matemática e português',
  'Testes de inteligência e lógica',
  'Entrevista por competências',
  'Entrevistas e testes de conhecimentos específicos',
  'Dinâmicas de grupo',
  'Redação (tema livre ou determinado pelo cliente)',
  'Testes psicológicos',
  'Teste de perfil comportamental Profiler',
  'Testes de habilidade e conhecimento específicos',
  'Avaliações situacionais',
  'Testes de proficiência nos idiomas',
  'Avaliações específicas desenvolvidas em parceria com o cliente',
  'Estudo de caso',
  'Levantamento de informações cadastrais e profissionais (quando solicitado)',
] as const;

export interface RhServiceOffering {
  slug: string;
  order: number;
  title: string;
  summary: string;
  highlights: string[];
}

export const RH_SERVICE_OFFERINGS: RhServiceOffering[] = [
  {
    slug: 'recrutamento-e-selecao',
    order: 1,
    title: 'Recrutamento e Seleção de Candidatos',
    summary:
      'Ferramenta estratégica para detectar as pessoas certas nos lugares certos, com banco de candidatos cadastrados, triados, informatizados e atualizados.',
    highlights: [
      'Alinhamento técnico e comportamental',
      'Banco de talentos regional',
      'Metodologia por competências',
    ],
  },
  {
    slug: 'pesquisa-clima-organizacional',
    order: 2,
    title: 'Pesquisa de Clima Organizacional',
    summary:
      'Análise do ambiente organizacional e das condições de satisfação dos colaboradores, apoiando gestão estratégica e planos de desenvolvimento.',
    highlights: [
      'Alinhamento cultura × prática',
      'Comunicação e integração entre áreas',
      'Identificação de necessidades de treinamento',
    ],
  },
  {
    slug: 'dimensionamento-quadro-pessoal',
    order: 3,
    title: 'Dimensionamento de Quadro de Pessoal',
    summary:
      'Metodologia comparativa de análise de processos e produtividade para definir quantitativo de funcionários, descrições de cargo e necessidades de capacitação.',
    highlights: [
      'Racionalização de serviços',
      'Descrições de cargo',
      'Padrões de desempenho',
    ],
  },
  {
    slug: 'treinamento-desenvolvimento-gerencial',
    order: 4,
    title: 'Treinamento e Desenvolvimento Gerencial',
    summary:
      'Programas sob medida para lideranças, considerando cultura, missão, valores e competências gerenciais exigidas pelo mercado.',
    highlights: [
      'Comportamento humano e liderança',
      'Intervenções para mudança',
      'Ferramentas gerenciais práticas',
    ],
  },
  {
    slug: 'treinamento-desenvolvimento-profissional',
    order: 5,
    title: 'Treinamento e Desenvolvimento Profissional',
    summary:
      'Capacitação in loco ou in company alinhada às necessidades estratégicas dos clientes, com levantamento, planejamento, execução e avaliação.',
    highlights: [
      'Levantamento de necessidades',
      'Treinamentos in company',
      'Cursos conforme NRs (Segurança do Trabalho)',
    ],
  },
  {
    slug: 'trabalho-temporario',
    order: 6,
    title: 'Trabalho Temporário',
    summary:
      'Atendimento à Lei 6.019/74 para demandas transitórias, sazonais e substituições, com unidade dedicada à captação de mão de obra efetiva e temporária.',
    highlights: [
      'Condomínios, indústrias, comércio, hospitais',
      'Administração completa do vínculo',
      'Possibilidade de efetivação',
    ],
  },
  {
    slug: 'terceirizacao-servicos',
    order: 7,
    title: 'Terceirização de Serviços',
    summary:
      'Profissionais treinados para suprir necessidades operacionais e administrativas, com substituição ágil em férias, afastamentos e licenças.',
    highlights: [
      'Apoio administrativo e recepção',
      'Portaria, zeladoria e serviços gerais',
      'Atendimento personalizado',
    ],
  },
  {
    slug: 'consultoria-recursos-humanos',
    order: 8,
    title: 'Consultoria em Recursos Humanos',
    summary:
      'Estruturação de políticas de RH orientadas a resultados: gestão por competências, cargos e salários, avaliação de desempenho e diagnóstico empresarial.',
    highlights: [
      'Programas de cargos e salários',
      'Avaliação de desempenho',
      'Projetos sociais e diagnóstico empresarial',
    ],
  },
];

/** Pilares de confiança (sem métricas inventadas). */
export const TRUST_PILLARS = [
  { label: 'Sede própria', detail: 'Presidente Prudente — SP', tone: 'sky' },
  { label: 'Banco de talentos', detail: 'Cadastro triado e atualizado', tone: 'green' },
  { label: 'Parceria', detail: 'Respeito à cultura de cada cliente', tone: 'orange' },
  { label: 'RH + Engenharia', detail: 'Recursos Humanos e SST integrados', tone: 'navy' },
] as const;
