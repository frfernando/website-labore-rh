/**
 * CONFIGURAÇÃO MATRIZ DA AGÊNCIA (WHITE-LABEL CONFIG)
 * ===================================================
 * Para criar uma nova instalação de cliente, basta alterar os dados
 * deste arquivo e apontar para o logo correspondente.
 */

export interface SiteThemeConfig {
  logoUrl: string;
  logoAlt: string;
  brandName: string;
  subtitleLine1: string;
  subtitleLine2: string;
  colors: {
    primary: string;      // Azul Royal / Governança / Ações RH (#0284c7)
    secondary: string;    // Laranja Âmbar / Engenharia / Destaque (#E16302)
    accent: string;       // Verde / Carreiras / Status (#559e0d)
    highlight: string;    // Amarelo Luminoso (#FDE407)
    navy: string;         // Azul-Marinho Profundo / Títulos (#091e3a)
  };
}

export interface AgencyConfig {
  id: string;
  name: string;
  tradeName: string;
  cnpj: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  phone: string;
  whatsapp: string;
  whatsappClean: string;
  email: string;
  emailSelecao: string;
  phoneRecruitment: string;
  workingHours: string;
  mapsUrl: string;
  institutionalDocVersion: string;
  features: {
    engineeringSST: boolean;   // Habilita módulo de SST / Laudos / eSocial
    portalB2B: boolean;        // Portal da empresa contratante (/cliente)
    kanbanATS: boolean;        // Pipeline de vagas no painel
    financeiroGarantias: boolean; // Comissões e garantia de reposição
    batchImport: boolean;      // Habilita importador Excel/XML/CSV/PDF
    deskRegistration: boolean; // Habilita cadastro manual de balcão
  };
  theme: SiteThemeConfig;
}

export const AGENCY_CONFIG: AgencyConfig = {
  id: 'labore-prudente',
  name: 'Labore Recursos Humanos e Engenharia',
  tradeName: 'LABORE',
  cnpj: '',
  address: 'R. José Bongiovani, 538',
  neighborhood: 'Vila Liberdade',
  city: 'Presidente Prudente',
  state: 'SP',
  cep: '19050-680',
  phone: '(18) 3221-0105',
  whatsapp: '(18) 3221-0105',
  whatsappClean: '551832210105',
  email: 'contato@laborerh.com.br',
  emailSelecao: 'selecao@laborerh.com.br',
  phoneRecruitment: '(18) 99742-1188',
  workingHours: 'Segunda a Sexta: 08h às 18h',
  institutionalDocVersion: '06-2025',
  mapsUrl: 'https://maps.google.com/?q=R.+Jos%C3%A9+Bongiovani,+538+-+Vila+Liberdade,+Pres.+Prudente+-+SP,+19050-680',
  features: {
    engineeringSST: true,
    portalB2B: false,
    kanbanATS: false,
    financeiroGarantias: false,
    batchImport: true,
    deskRegistration: true,
  },
  theme: {
    logoUrl: '/logo-labore-transparent.png',
    logoAlt: 'Labore Recursos Humanos e Engenharia Logo',
    brandName: 'LABORE',
    subtitleLine1: 'Recursos Humanos',
    subtitleLine2: '& Engenharia',
    colors: {
      primary: '#0284c7',
      secondary: '#E16302',
      accent: '#559e0d',
      highlight: '#FDE407',
      navy: '#091e3a',
    },
  },
};

// Compatibilidade retroativa para componentes existentes
export const LABORE_COMPANY = {
  name: AGENCY_CONFIG.name,
  tradeName: AGENCY_CONFIG.tradeName,
  cnpj: AGENCY_CONFIG.cnpj,
  address: AGENCY_CONFIG.address,
  neighborhood: AGENCY_CONFIG.neighborhood,
  city: AGENCY_CONFIG.city,
  state: AGENCY_CONFIG.state,
  cep: AGENCY_CONFIG.cep,
  phone: AGENCY_CONFIG.phone,
  phoneClean: '551832210105',
  phoneRecruitment: AGENCY_CONFIG.phoneRecruitment,
  phoneRecruitmentClean: '5518997421188',
  whatsapp: AGENCY_CONFIG.whatsapp,
  whatsappClean: AGENCY_CONFIG.whatsappClean,
  email: AGENCY_CONFIG.email,
  emailSelecao: AGENCY_CONFIG.emailSelecao,
  workingHours: AGENCY_CONFIG.workingHours,
  mapsUrl: AGENCY_CONFIG.mapsUrl,
};

export const SITE_ORIGIN = 'https://laborerh.com.br';
export const DEFAULT_OG_IMAGE = '/images/hero-impact.jpg';
export const DEFAULT_OG_WIDTH = 1280;
export const DEFAULT_OG_HEIGHT = 720;

export {
  COMPANY_ABOUT,
  COMPANY_MISSION,
  COMPANY_VISION,
  COMPANY_VALUES,
  SELECTION_PROCESS_STAGES,
  RH_SERVICE_OFFERINGS,
  TRUST_PILLARS,
  INSTITUTIONAL_SOURCE,
} from '../data/company-institutional';
