import type { APIRoute } from 'astro';
import { AGENCY_CONFIG, LABORE_COMPANY, RH_SERVICE_OFFERINGS } from '../config/site.config';
import { COMPANY_MISSION, COMPANY_ABOUT } from '../data/company-institutional';

export const prerender = true;

export const GET: APIRoute = async () => {
  const siteUrl = 'https://laborerh.com.br';
  const servicesList = RH_SERVICE_OFFERINGS.map((s) => `- ${s.title}: ${s.summary}`).join('\n');

  const content = `# ${AGENCY_CONFIG.name}

> ${COMPANY_ABOUT.intro}

## Identificação
- **Nome:** ${LABORE_COMPANY.name}
- **Sede:** ${LABORE_COMPANY.address}, ${LABORE_COMPANY.neighborhood} — ${LABORE_COMPANY.city} - ${LABORE_COMPANY.state}, CEP ${LABORE_COMPANY.cep}
- **Telefone:** ${LABORE_COMPANY.phone}
- **WhatsApp:** ${LABORE_COMPANY.whatsapp}
- **E-mail geral:** ${LABORE_COMPANY.email}
- **Seleção / RH:** ${LABORE_COMPANY.emailSelecao} • ${LABORE_COMPANY.phoneRecruitment}
- **Horário:** ${LABORE_COMPANY.workingHours}
- **Website:** ${siteUrl}

## Missão
${COMPANY_MISSION}

## Serviços (portfólio institucional)
${servicesList}

## Engenharia de Segurança do Trabalho
- Laudos PGR, PCMSO, LTCAT, insalubridade e periculosidade
- Treinamentos de Normas Regulamentadoras (NRs)
- Apoio a eventos de SST no eSocial

## Páginas principais
- ${siteUrl}/ — Início, soluções e perguntas frequentes
- ${siteUrl}/contato — Fale conosco (formulário, telefone e WhatsApp)
- ${siteUrl}/cadastrar-curriculo — Portal do candidato (LGPD)
- ${siteUrl}/vagas — Oportunidades em aberto
- ${siteUrl}/servicos — Serviços de RH e engenharia
- ${siteUrl}/a-empresa — Quem somos, missão, visão e valores
- ${siteUrl}/duvidas — Perguntas frequentes de candidatos e empresas
- ${siteUrl}/privacy — Política de privacidade
- ${siteUrl}/rss.xml — Feed RSS das publicações
- ${siteUrl}/sitemap.xml — Mapa do site
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
