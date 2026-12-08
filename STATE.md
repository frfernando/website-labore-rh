# 📍 STATE.md — Estado Atual do Projeto & Memória Viva
## Cliente: Labore Recursos Humanos e Engenharia (labore-rh)
## Atualizado em: 2026-12-08

> **MEMÓRIA DO PROJETO:**
> Este arquivo é a Single Source of Truth do estado do projeto. Toda IA deve ler este arquivo primeiro para economizar tokens e saber o próximo passo sem precisar reler o histórico da conversa.

---

## 🧭 Fase Atual da Esteira: **FASE 7: Deploy & Ativação Cloudflare**
- [x] Fase 1: Foundation & Scaffolding Inicial (`./tools/new-client.sh labore-rh`)
- [x] Fase 2: Discovery & Extração de Dados Reais (Endereço Rua José Bongiovani, 538 - Pres. Prudente, fone 18 3221-0105)
- [x] Fase 3: Strategy & Arquitetura de Informação (Dualidade RH + Engenharia de Segurança do Trabalho SST)
- [x] Fase 4: Design System & Tokens Tailwind v4 (Paleta Navy corporativa, Âmbar SST, acessibilidade WCAG 2.2 AA)
- [x] Fase 5: Desenvolvimento de Páginas & Componentes Astro:
  - [x] Portal Institucional (`/`): Apresentação, Serviços de RH, Engenharia/SST, Vagas em Destaque, Localização e Contato com Turnstile.
  - [x] Portal do Candidato (`/cadastrar-curriculo`): Formulário completo com dados pessoais, objetivos, histórico, cursos/NRs, upload de currículo e LGPD.
  - [x] Painel Administrativo (`/admin`): Autenticação, Métricas em Tempo Real, Filtros por Área/Status/Escolaridade, Gestão de Dossiê, Ações Rápidas (WhatsApp/E-mail/Notas), Cadastro Manual no Balcão e Central de Importação em Lote.
  - [x] Central de Importação Multi-Formato: Planilha Excel (.xlsx, .xls), Arquivos CSV, Arquivos XML e PDF com tela de preview e validação antes da persistência.
- [x] Fase 6: Integrações de Borda (Rate Limiting, Turnstile, Repositório de Candidatos e APIs SSR)
- [x] Fase 7: Deploy Cloudflare Pages Homologação
  - URL Principal: `https://labore-rh.pages.dev`
  - URL Preview: `https://1cb470a8.labore-rh.pages.dev`
- [ ] Fase 8: Handoff & Sustentação (DNS próprio final quando validado)

---

## 🎯 Tarefa Ativa Agora
- **Tarefa:** Publicação no Cloudflare Pages e GitHub concluída (SEO técnico ADR 006, escala 8px ADR 005, Fase 1 ADR 004, blog, FAQ, serviços e ativos locais). Pendente DNS de `laborerh.com.br`, Search Console, CNPJ, Google Business e chave real do Resend.
- **Responsável:** Arquiteto Web Elite V5.0
- **Prévia local:** `http://localhost:4324/` (dev Astro; a porta 4322 está ocupada pelo cliente `no-fato`)
- **URLs publicadas:**
  - `https://labore-rh.pages.dev`
  - `https://1cb470a8.labore-rh.pages.dev`

---

## ✅ Tarefas Concluídas
- [x] Scaffolding do projeto criado com `./tools/new-client.sh`.
- [x] Repositório Git isolado inicializado em `clients/labore-rh/.git`.
- [x] Content collections 2.0 migradas para o moderno `src/content.config.ts`.
- [x] Serviços institucionais reais adicionados (Recrutamento & Seleção, Engenharia SST, Laudos PGR/PCMSO, Treinamentos de NRs).
- [x] Portal do Candidato implementado com protocolo de recebimento e persistência.
- [x] Painel Administrativo RH completo com Central de Importação Multi-formato (Excel, XML, CSV, PDF).
- [x] Conteúdo institucional PDF V. 06-2025 centralizado em `website/src/data/company-institutional.ts` (home, serviços, llms.txt, legal, footer/header).
- [x] Serviços MD: treinamento gerencial e profissional adicionados (itens 4–5 do PDF).
- [x] Compilação estrita com Astro Check (`astro check`): 0 erros.
- [x] Deploy no Cloudflare Pages realizado com sucesso (`labore-rh.pages.dev`).
- [x] Fase 1: `portalB2B`, `kanbanATS` e `financeiroGarantias` desligados (ADR 004).

---

## 🧪 Última Evidência Técnica
- **SEO código (2026-12-03):** `astro check` 0 erros. Home com JSON-LD EmploymentAgency + WebSite + WebPage + FAQPage. OG `pt_BR` + `site_name`. Fontes locais (sem Google Fonts). `/rss.xml` 7 itens. Sitemap 29 URLs com `lastmod`, sem `/llms.txt`. 404 custom com `noindex`. Blog com fotos locais. Canônico ainda `https://laborerh.com.br/` (domínio não resolve).
- **Espaçamento (2026-12-03):** escala 8px em `global.css`. Desktop 1440: calha 32px, seção 80px, herói interno 96px, notícias 40px. Mobile ~422: calha 16px, seção 48px, notícias 32px, rodapé `pb-24` (96px) para a barra WhatsApp. Sem overflow horizontal. `/vagas` sobrepõe o herói em 32px (`-mt-8`).
- **Revisão local (2026-12-03):** varredura do site. `astro check` 0 erros. Header deixa de persistir o overlay da home nas outras páginas. IDs da home: `#gestao-pessoas`, `#engenharia-sst`, `#para-candidatos`. Banco de candidatos inicial vazio (sem nomes inventados). Coleções vazias de FAQ e depoimentos saíram do `content.config`. FAQ na home e em `/duvidas`.
- **Revisão anterior:** `http://localhost:4324/vagas` sem anúncio fictício. `POST /api/contact` e `POST /api/candidates` respondem `delivered: false` porque `RESEND_API_KEY` do `.env` ainda é a chave de exemplo.
- **CNPJ:** o placeholder `00.000.000/0001-00` saiu de `site.config.ts`. O número oficial não está no PDF 06-2025.
- **Comando:** `npm run build` + `wrangler pages deploy website/dist/client --project-name labore-rh --branch main` (2026-12-08)
- **Deploy ativo (produção):** `https://1cb470a8.labore-rh.pages.dev` → alias `https://labore-rh.pages.dev` (42 arquivos novos/atualizados enviados + `_headers`)
- **Nota:** deploy de `./dist` completo (worker Astro 7 + binding `SESSION`) retornou 404 sem Function; produção válida via `dist/client` (SSG). Revisar KV `SESSION` + `wrangler.jsonc` antes de SSR/API na borda.
- **Build:** `astro check` (63 arquivos: 0 erros, 0 warnings, 0 hints); 36 rotas estáticas pré-renderizadas.
- **Rotas publicadas (amostra):** `/`, `/a-empresa`, `/servicos`, `/servicos/[slug]`, `/contato`, `/duvidas`, `/vagas`, `/cadastrar-curriculo`, `/blog`, `/blog/[slug]`, `/admin`, `/privacy`, `/terms`, `/accessibility`, `/llms.txt`, `/robots.txt`, `/rss.xml`, `/sitemap.xml`, `/404.html`
