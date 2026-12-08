import { LABORE_COMPANY } from '../config/site.config';

export const FAQ_ITEMS = [
  {
    id: 'taxa-candidato',
    category: 'candidato',
    question: 'O candidato paga alguma taxa para cadastrar ou participar de processos?',
    answer:
      'Não. Na Labore, o cadastro de currículo e a participação em processos seletivos são gratuitos para candidatos. Recrutamento e engenharia são contratados pelas empresas parceiras.',
  },
  {
    id: 'protocolo-curriculo',
    category: 'candidato',
    question: 'Como sei que meu currículo foi recebido?',
    answer:
      'Ao finalizar o cadastro no portal, o sistema gera um protocolo de inscrição. Você também pode confirmar o envio pelo canal de contato informado na confirmação do cadastro.',
  },
  {
    id: 'presencial',
    category: 'candidato',
    question: 'Posso comparecer pessoalmente para entregar currículo?',
    answer: `Sim. Nossa sede fica na ${LABORE_COMPANY.address}, ${LABORE_COMPANY.neighborhood}, em ${LABORE_COMPANY.city} - ${LABORE_COMPANY.state}. ${LABORE_COMPANY.workingHours}.`,
  },
  {
    id: 'laudos-sst',
    category: 'empresa',
    question: 'Quais laudos de engenharia e SST a Labore elabora?',
    answer:
      'Com Anotação de Responsabilidade Técnica (ART): PGR (NR-01), PCMSO (NR-07), LTCAT, laudos de insalubridade e periculosidade, PPP, além de apoio aos eventos de SST no eSocial (S-2210, S-2220 e S-2240).',
  },
  {
    id: 'treinamentos-nr',
    category: 'empresa',
    question: 'A Labore ministra treinamentos normativos (NRs)?',
    answer:
      'Sim. Treinamentos teóricos e práticos conforme demanda, inclusive in company, incluindo NRs como NR-06, NR-10, NR-12, NR-18 e NR-35, conforme escopo contratado.',
  },
  {
    id: 'proposta-empresa',
    category: 'empresa',
    question: 'Como solicitar proposta de recrutamento ou laudos?',
    answer: `Use a página Fale conosco, ligue ${LABORE_COMPANY.phone} ou escreva para ${LABORE_COMPANY.email}. Para seleção: ${LABORE_COMPANY.emailSelecao}.`,
  },
] as const;

export type FaqCategory = (typeof FAQ_ITEMS)[number]['category'];
