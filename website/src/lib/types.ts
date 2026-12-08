export type CandidateStatus =
  | 'novo'
  | 'em_analise'
  | 'entrevistado'
  | 'aprovado'
  | 'banco_talentos'
  | 'arquivado';

export type CandidateArea =
  | 'Recursos Humanos'
  | 'Administrativo / Financeiro'
  | 'Comercial / Vendas'
  | 'Operacional / Logística'
  | 'Engenharia Civil / Produção'
  | 'Segurança do Trabalho (SST)'
  | 'Tecnologia / TI'
  | 'Saúde / Enfermagem'
  | 'Outros';

export interface Candidate {
  id: string;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  birthDate?: string;
  city: string;
  neighborhood?: string;
  address?: string;
  area: CandidateArea | string;
  targetRole: string;
  educationLevel: string;
  salaryExpectation?: string;
  availability?: string;
  summary: string;
  experience?: string;
  coursesAndCerts?: string;
  hasResumeFile?: boolean;
  resumeFileName?: string;
  resumeRawText?: string;
  status: CandidateStatus;
  jobId?: string; // Vínculo com a Vaga no Kanban ATS
  kanbanStage?: 'triagem' | 'entrevista' | 'cliente' | 'aso' | 'contratado';
  notes?: string;
  createdAt: string;
  source: 'portal_web' | 'manual' | 'import_excel' | 'import_csv' | 'import_xml' | 'import_pdf';
}

export interface JobOpening {
  id: string;
  title: string;
  companyName: string;
  area: CandidateArea | string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  mandatoryNRs?: string[];
  status: 'aberta' | 'em_selecao' | 'fechada' | 'pausada';
  deadline?: string;
  createdAt: string;
}

export interface CompanyInfo {
  name: string;
  tradeName: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  phone: string;
  phoneRecruitment?: string;
  phoneRecruitmentClean?: string;
  whatsapp: string;
  whatsappClean: string;
  email: string;
  workingHours: string;
  mapsUrl?: string;
}

// Re-exporta a configuração mestre da agência
export {
  AGENCY_CONFIG,
  LABORE_COMPANY,
  COMPANY_ABOUT,
  COMPANY_MISSION,
  COMPANY_VISION,
  COMPANY_VALUES,
} from '../config/site.config';
