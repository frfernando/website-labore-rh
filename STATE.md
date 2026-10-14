# 📍 STATE.md — Estado Atual do Projeto & Memória Viva
## Cliente: Labore Recursos Humanos e Engenharia (labore-rh)
## Atualizado em: 2026-10-14

> **MEMÓRIA DO PROJETO:**
> Este arquivo é a Single Source of Truth do estado do projeto. Toda IA deve ler este arquivo primeiro para economizar tokens e saber o próximo passo sem precisar reler o histórico da conversa.

---

## 🧭 Fase Atual da Esteira: **FASE 6: Integrações, Validação & Release Gate**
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
- [ ] Fase 7: Deploy & Ativação DNS Cloudflare
- [ ] Fase 8: Handoff & Sustentação

---

## 🎯 Tarefa Ativa Agora
- **Tarefa:** Teste de prévia e auditoria do projeto.
- **Responsável:** Arquiteto Web Elite V5.0
- **Bloqueios:** Nenhum.

---

## ✅ Tarefas Concluídas
- [x] Scaffolding do projeto criado com `./tools/new-client.sh`.
- [x] Repositório Git isolado inicializado em `clients/labore-rh/.git`.
- [x] Content collections 2.0 migradas para o moderno `src/content.config.ts`.
- [x] Serviços institucionais reais adicionados (Recrutamento & Seleção, Engenharia SST, Laudos PGR/PCMSO, Treinamentos de NRs).
- [x] Portal do Candidato implementado com protocolo de recebimento e persistência.
- [x] Painel Administrativo RH completo com Central de Importação Multi-formato (Excel, XML, CSV, PDF).
- [x] Compilação estrita com Astro Check & Build (`npm run build`): 0 erros, 0 warnings, 0 hints.

---

## 🧪 Última Evidência Técnica
- **Comando:** `npm run build`
- **Resultado:** 100% Sucesso. 29 arquivos validados, 0 erros, 0 avisos.
- **Rotas Prerendered:**
  - `dist/index.html`
  - `dist/cadastrar-curriculo/index.html`
  - `dist/admin/index.html`
  - `dist/privacy/index.html`
  - `dist/terms/index.html`
  - `dist/accessibility/index.html`
  - `dist/llms.txt`
