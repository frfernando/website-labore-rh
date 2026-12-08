/** Blocos editoriais da home (layout alternado, copy institucional Labore). */

export type StoryIcon =
  | 'users'
  | 'briefcase'
  | 'chart'
  | 'handshake'
  | 'clipboard'
  | 'academic'
  | 'shield'
  | 'search'
  | 'job'
  | 'file'
  | 'chat'
  | 'pin';

export interface HomeStoryBlock {
  id?: string;
  image: string;
  imageAlt: string;
  /** Enquadramento da foto no frame 4:3 */
  imageFocus?: string;
  title: string;
  lead: string;
  bullets: { text: string; icon: StoryIcon }[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  reverse?: boolean;
  blob: 'sky' | 'mint' | 'peach';
  creative: {
    variant: 'empresas' | 'sst' | 'carreira';
    kicker: string;
    chip: string;
    accent: string;
    accentSoft: string;
  };
}

export const HOME_STORY_BLOCKS: HomeStoryBlock[] = [
  {
    id: 'gestao-pessoas',
    image: '/images/story/story-empresas-rh.jpg',
    imageFocus: '50% 42%',
    imageAlt: 'Equipe em reunião de recrutamento e gestão de pessoas',
    title: 'A ajuda que sua empresa precisa para formar o quadro certo',
    lead:
      'Consultoria para estruturar processos e gestão de pessoas em Presidente Prudente, em parceria com a cultura de cada organização.',
    bullets: [
      { icon: 'users', text: 'Recrutamento e seleção por competências, com banco de talentos triado e atualizado.' },
      { icon: 'briefcase', text: 'Trabalho temporário, terceirização e consultoria em RH para demandas da região.' },
      { icon: 'chart', text: 'Clima organizacional, dimensionamento de quadro e treinamentos para lideranças e equipes.' },
      { icon: 'handshake', text: 'Acompanhamento do profissional na integração e no posto de trabalho.' },
    ],
    primary: { label: 'Fale com a Labore', href: '/contato' },
    secondary: { label: 'Recrutamento e seleção', href: '/servicos/recrutamento-e-selecao' },
    blob: 'sky',
    creative: {
      variant: 'empresas',
      kicker: 'Gestão de pessoas',
      chip: 'Seleção por competências',
      accent: '#0284c7',
      accentSoft: '#e0f0fa',
    },
  },
  {
    id: 'engenharia-sst',
    image: '/images/story/story-sst-engenharia.jpg',
    imageFocus: '58% 45%',
    imageAlt: 'Profissional com equipamento de proteção em ambiente industrial',
    title: 'Soluções que impactam diretamente a conformidade do seu negócio',
    lead:
      'Consultoria e auditoria técnica para conformidade legal, gestão de riscos e proteção dos colaboradores.',
    bullets: [
      { icon: 'clipboard', text: 'Laudos PGR, PCMSO, LTCAT e PPP com ART de engenheiros credenciados.' },
      { icon: 'academic', text: 'Treinamentos de NRs teóricos e práticos, in company quando necessário, com certificado.' },
      { icon: 'shield', text: 'Apoio aos eventos S-2210, S-2220 e S-2240 no eSocial.' },
      { icon: 'search', text: 'Inspeções, vistorias e assessoria para adequação às normas vigentes.' },
    ],
    primary: { label: 'Segurança do trabalho', href: '/servicos/engenharia-seguranca-trabalho' },
    secondary: { label: 'Laudos e eSocial', href: '/servicos/laudos-ocupacionais-pgr-pcmso' },
    reverse: true,
    blob: 'peach',
    creative: {
      variant: 'sst',
      kicker: 'Engenharia & SST',
      chip: 'PGR · PCMSO · NRs',
      accent: '#E16302',
      accentSoft: '#fde9d7',
    },
  },
  {
    id: 'para-candidatos',
    image: '/images/story/story-carreira.jpg',
    imageFocus: '48% 38%',
    imageAlt: 'Acolhimento profissional em processo de carreira',
    title: 'Faça a mudança de carreira que você deseja',
    lead:
      'O cadastro e a participação nos processos são gratuitos. Quem contrata o serviço é a empresa.',
    bullets: [
      { icon: 'job', text: 'Vagas publicadas com transparência e processos humanizados na região.' },
      { icon: 'file', text: 'Cadastro gratuito no banco de talentos, com protocolo de inscrição.' },
      { icon: 'chat', text: 'Entrevista e encaminhamento à empresa contratante, sem taxa para o candidato.' },
      { icon: 'pin', text: 'Atendimento presencial na sede da Vila Liberdade, de segunda a sexta, das 08h às 18h.' },
    ],
    primary: { label: 'Procurar vagas', href: '/vagas' },
    secondary: { label: 'Cadastrar currículo', href: '/cadastrar-curriculo' },
    blob: 'mint',
    creative: {
      variant: 'carreira',
      kicker: 'Para candidatos',
      chip: 'Vagas & banco gratuito',
      accent: '#468a0a',
      accentSoft: '#e3f6d4',
    },
  },
];