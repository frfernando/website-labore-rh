# 📍 STATE.md — Estado Atual do Projeto & Memória Viva
## Cliente: Labore Recursos Humanos e Engenharia (labore-rh)
## Atualizado em: 2026-10-26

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
  - URL Preview: `https://a255b612.labore-rh.pages.dev`
- [ ] Fase 8: Handoff & Sustentação (DNS próprio final quando validado)

---

## 🎯 Tarefa Ativa Agora
- **Tarefa:** Validação do preview publicado com o cliente.
- **Responsável:** Arquiteto Web Elite V5.0
- **URLs no Ar:**
  - `https://labore-rh.pages.dev`
  - `https://a255b612.labore-rh.pages.dev`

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

---

## 🧪 Última Evidência Técnica
- **Comando:** `wrangler pages deploy dist/client --project-name labore-rh --branch main` (2026-10-26)
- **Resultado:** HTTP 200 OK em `https://labore-rh.pages.dev`.
- **Rotas Publicadas:**
  - `/` (Home institucional)
  - `/cadastrar-curriculo`
  - `/vagas`
  - `/admin`
  - `/cliente`
  - `/privacy`
  - `/terms`
  - `/accessibility`
  - `/llms.txt`
