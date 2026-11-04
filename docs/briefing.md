# Briefing de Projeto: Labore Recursos Humanos e Engenharia

- **Cliente:** Labore Recursos Humanos e Engenharia
- **Slug:** labore-rh
- **Data de Início:** 2026-10-14
- **Status:** Fase 6 — refinamento de conteúdo institucional (PDF V. 06-2025 integrado ao portal)

## 1. Objetivo do Projeto

Portal institucional + banco de talentos + vitrine de vagas + painéis admin/cliente (demo B2B), com foco em recrutamento, consultoria em RH e engenharia de segurança do trabalho em Presidente Prudente e região.

## 2. Público-Alvo & Posicionamento

- **Empresas:** terceirização de RH, seleção, SST, laudos e treinamentos NRs.
- **Candidatos:** cadastro gratuito, processos seletivos por competências, transparência LGPD.
- **Tom:** corporativo, parceria de longo prazo, ética e agilidade (valores oficiais do PDF 06-2025).

## 3. Identidade Visual

- Cores: navy `#091e3a`, azul RH `#0284c7`, laranja SST `#E16302`, verde `#559e0d`.
- Logo: `website/public/logo-labore-transparent.png`
- Referência institucional: `docs-complementar/A Empresa Labore RH e Engenharia - V. 06-2025.pdf`

## 4. Dados oficiais (site)

| Campo | Valor |
|-------|--------|
| Endereço | R. José Bongiovani, 538 — Vila Liberdade — Pres. Prudente/SP — CEP 19050-680 |
| Telefone | (18) 3221-0105 |
| E-mail geral | contato@laborerh.com.br |
| Seleção | selecao@laborerh.com.br • (18) 99742-1188 |
| CNPJ | Pendente confirmação (não consta no PDF 06-2025) |

Missão, visão, valores e 8 serviços de RH: ver `website/src/data/company-institutional.ts`.

## 5. Seções & Funcionalidades

- [x] Hero e seção **A Empresa** (`/#a-empresa`)
- [x] Portfólio RH (8 serviços) e SST
- [x] Como funciona a seleção (etapas do PDF)
- [x] Cadastro de currículo, vagas, contato com Turnstile
- [x] Políticas (privacidade, termos, acessibilidade) com controlador Labore
- [ ] Deploy Cloudflare Pages + DNS produção
- [ ] CNPJ real no rodapé quando confirmado
