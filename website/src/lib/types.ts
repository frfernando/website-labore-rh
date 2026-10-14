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
  notes?: string;
  createdAt: string;
  source: 'portal_web' | 'manual' | 'import_excel' | 'import_csv' | 'import_xml' | 'import_pdf';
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
  whatsapp: string;
  whatsappClean: string;
  email: string;
  workingHours: string;
}

export const LABORE_COMPANY: CompanyInfo = {
  name: 'Labore Recursos Humanos e Engenharia',
  tradeName: 'Labore RH & Engenharia',
  address: 'R. José Bongiovani, 538',
  neighborhood: 'Vila Liberdade',
  city: 'Presidente Prudente',
  state: 'SP',
  cep: '19050-680',
  phone: '(18) 3221-0105',
  whatsapp: '(18) 3221-0105',
  whatsappClean: '551832210105',
  email: 'contato@laborerh.com.br',
  workingHours: 'Segunda a Sexta: 08h às 18h',
};
