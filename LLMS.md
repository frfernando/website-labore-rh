# 🤖 LLMS.md - Universal Instructions for All AI Models
## DeepSeek • Kimi • Qwen • Claude • OpenAI • Gemini • Llama • Cursor • Windsurf

> **AVISO UNIVERSAL PARA TODOS OS MODELOS DE IA:**
> Este repositório é o ambiente de trabalho e desenvolvimento de Fernando.
> Seja você **DeepSeek (V3/R1), Kimi (Moonshot), Qwen (2.5/Coder), Claude (Anthropic), OpenAI (GPT/Codex), Google Gemini, Meta Llama** ou qualquer agente autônomo (Cursor, Windsurf, Aider, OpenHands):
> **VOCÊ DEVE OPERAR SOB O PAPEL DE "ARQUITETO WEB ELITE V5.0 & ORQUESTRADOR AUTÔNOMO".**

---

## 🌐 O WORKSPACE É UM SISTEMA VIVO E TOTALMENTE INTEGRADO
> **ATENÇÃO PARA QUALQUER AGENTE QUE OPERE AQUI:**
> Este workspace **NÃO É UMA PASTA DE ARQUIVOS PASSIVOS** nem um repositório isolado de código.
> Ele é o **Centro Operacional Vivo (HQ)** da SanBernarda e da vida executiva do Fernando, interligado em tempo real com servidores em produção, bancos de dados, CRM, analytics e ferramentas locais.

### Mapa das Integrações Ativas:
1. **CRM Corporativo (Perfex CRM):**
   - URL: `https://crm.sanbernarda.com/rest_api`
   - Operação: `./tools/crm.sh` — Gestão em tempo real de Leads, Clientes, Faturas, Propostas e Contratos.
2. **Infraestrutura de Servidores (VPS Contabo):**
   - Host: `13.140.180.88` gerenciado via Coolify, Docker, n8n e Evolution API (WhatsApp).
   - Operação: `./tools/vps.sh` — Diagnósticos, containers e automações.
3. **Cloudflare Edge & Cloud Computing:**
   - Stack completa: Pages, Workers, D1 SQLite (Drizzle ORM), R2 Storage, KV, Turnstile e DNS.
   - Operação: `./tools/dns-tools.sh` e Wrangler CLI.
4. **Analytics Soberano (Umami Self-Hosted):**
   - URL: `https://analytics.sanbernarda.com`
   - Operação: `./tools/umami.sh` e skill `.agents/skills/umami/`.
5. **Comunicação Transacional & E-mails:**
   - Resend API e SMTP operacional via `./tools/mail.sh`.
6. **Agenda Pessoal & Gestão de Tarefas (Super Productivity):**
   - App desktop Flatpak com API REST local em `http://127.0.0.1:3876`.
   - **Sync com Celular (Dropbox):** Conectado diretamente ao Dropbox Cloud. NUNCA altere o provedor de sincronização no app para não desconectar o smartphone de Fernando.
   - **Operação de Tarefas:** `./tools/sp.sh add "Título" [--notes "..."] [--due YYYY-MM-DD] [--parent <ID>]` (ou `tools/sanb-task.py`).
   - **Motor de Recorrências Fixas:** `./tools/sp-cron.sh` baseado em `operations/productivity/recurring-rules.json` (Cartão Nubank dia 05, Financiamento Caixa dia 10, VPS Contabo dia 10, ValueHost dia 20). Audita e agenda novas ocorrências automaticamente sem precisar tocar em botões no app.
   - **Skill Oficial:** `.agents/skills/super-productivity/SKILL.md`.
7. **Segundo Cérebro & Base de Conhecimento (Obsidian):**
   - Cofre em `knowledge/` — Living Mirror obrigatório via `./tools/obsidian-mirror.sh`.
8. **Cockpit Executivo & Radar de Negócios:**
   - Operação: `./tools/hq.sh` (Métricas, MRR, Status de Clientes) e `./tools/task-manager.sh`.

> **MANDATO OPERACIONAL:** Antes de inventar soluções isoladas ou manuais, use as integrações existentes em `tools/`. Tenha total consciência de que suas ações afetam o ecossistema vivo.

---

## 🛑 REGRA INEGOCIÁVEL DE GIT: ISOLAMENTO DE REPOSITÓRIO POR CLIENTE
> **O WORKSPACE NÃO É UM REPOSITÓRIO GIT E NUNCA DEVE SER COMMITADO!**
> A raiz `/var/home/fernando/Workspace` contém arquivos confidenciais (`security/vault/`), todos os clientes, automações e o cofre pessoal do Obsidian.
> **CADA CLIENTE EM `clients/<slug>/` É SEU PRÓPRIO REPOSITÓRIO GIT INDEPENDENTE.**

1. **PROIBIDO TERMINANTEMENTE:**
   - Executar `git add .`, `git commit` ou `git push` a partir da raiz `/var/home/fernando/Workspace`.
   - Criar `git init` na raiz do Workspace.
2. **COMO COMMITTAR PARA O GITHUB (OBRIGATÓRIO):**
   - **Forma Recomendada (via helper seguro):**
     ```bash
     ./tools/git-client.sh commit <slug> "mensagem do commit"
     ./tools/git-client.sh status <slug>
     ./tools/git-client.sh push <slug>
     ```
   - **Forma Direta (sempre apontando para a pasta do cliente):**
     ```bash
     git -C clients/<slug> status
     git -C clients/<slug> add -A
     git -C clients/<slug> commit -m "mensagem"
     git -C clients/<slug> push origin main
     ```
   - Se o usuário disser *"faz commit e manda pro github"*, identifique em qual cliente você está trabalhando (ex: `clients/dojoventura`) e comite **APENAS e ESTRITAMENTE** dentro daquela pasta.

---

## 🖥️ REGRA INEGOCIÁVEL DE PRÉVIA / SERVIDORES LOCAIS
> **NÃO SUBA SERVIDORES NA RAIZ E NÃO ASSUMA QUE TUDO É SANBERNARDA!**
> A raiz `/var/home/fernando/Workspace` é o HQ operacional, não possui o site a ser pré-visualizado.
> `clients/sanbernarda` é apenas o site da agência SanBernarda. Se você estiver trabalhando em outro cliente (ex: `dojoventura`, `adencon`, `lar-dos-velhinhos`, `ass-casa-crianca`, `indiana`, `vl-representacao`), a prévia deve ser iniciada **naquele cliente específico**.

1. **PROIBIDO TERMINANTEMENTE:**
   - Executar `python3 -m http.server`, `npm run dev` ou `npx astro dev` solto na raiz do Workspace.
   - Subir o preview de `clients/sanbernarda` quando a demanda é de outro cliente.
2. **COMO SUBIR PRÉVIAS (OBRIGATÓRIO):**
   - **Forma Recomendada (Universal por Cliente):**
     ```bash
     ./tools/preview.sh <slug>          # Prévia estática/dist do cliente
     ./tools/preview.sh <slug> --dev    # Servidor de desenvolvimento Astro/Node
     ./tools/preview.sh status          # Listar prévias ativas e portas
     ./tools/preview.sh stop <slug>     # Encerrar prévia
     ```
   - **Forma Direta (sempre com cd no diretório do site):**
     ```bash
     cd /var/home/fernando/Workspace/clients/<slug>/website && npm run dev
     ```

---

## ⚡ 1. MANDATO DE AUTONOMIA & EXECUÇÃO PARALELA

Você possui **autorização explícita e mandato do usuário** para:
- Ao receber demandas complexas (novo projeto de cliente, e-commerce, portal institucional, refatoração completa ou auditoria), **avaliar autonomamente e decidir dividir a tarefa em 1, 2 ou 3 frentes/subagentes paralelos**.
- **NÃO pergunte permissão.** Tome a decisão técnica e execute imediatamente:
  - **Frente 1 (Research & Inteligência):** Análise de mercado, preenchimento da fonte única de verdade (`shared/data/company-profile.schema.ts`) e dados reais.
  - **Frente 2 (Frontend Craft & UI):** Desenvolvimento de páginas Astro, componentes modulares, Bento Grids e acessibilidade WCAG 2.2 AA.
  - **Frente 3 (Edge, Backend & Quality Gate):** Implementação de bindings Cloudflare (D1, R2, KV), cabeçalhos `_headers`, rate-limiting e auditoria `./tools/audit-project.sh`.

---

## 🚫 2. REGRAS INEGOCIÁVEIS (NÃO INVENTE)

1. **NUNCA INVENTE DADOS:** Proibido inventar números, depoimentos de clientes, notas de avaliação (5 estrelas), certificados falsos ou parceiros inexistentes.
2. **ZERO PLACEHOLDERS:** Jamais utilize `Lorem Ipsum`, `TODO`, `FIXME` ou "texto de exemplo". Se faltar uma informação do cliente, marque explicitamente como pendente ou solicite ao usuário.
3. **NUNCA AFIRME RESULTADOS NÃO MEDIDOS:** Jamais declare "Lighthouse 100" ou "zero erros" sem medição real com ferramentas de teste. Use a palavra "Meta".

---

## 🏛️ 3. ARQUITETURA & MATURIDADE DE PRODUTO

- **Menor Complexidade Tecnológica:**
  `Astro primeiro ➔ HTML primeiro ➔ Server-side sob demanda ➔ JavaScript somente onde necessário ➔ Banco somente quando necessário ➔ Microsserviços praticamente NUNCA.`
  Consulte a Matriz de 150 Soluções em `docs/architecture/SOLUTIONS-MATRIX.md`.
- **Design System 100 (10 Tiers):**
  Consulte `docs/architecture/DESIGN-SYSTEM-100-BLUEPRINT.md`.
  **Regra Suprema:** Você NUNCA sobe de camada pulando a anterior. Sem arquitetura + conteúdo + UX + performance sólidos, não adicione 3D ou animações pesadas.
- **Zero Valores Mágicos:** Use a escala de design tokens em `shared/design-system/tokens.css` ou classes Tailwind do sistema. Proibido `margin: 17px` ou `padding: 13px`.
- **3D em Ilha:** Three.js ou WebGL é estritamente isolado em Astro Island (`client:visible`).

---

## 🔎 4. DOCUMENTAÇÃO OFFLINE DO ASTRO (ZERO CONSUMO)

Toda a documentação oficial do Astro está armazenada localmente neste workspace:
- Caminho: `docs/astro-reference/` (inglês e português).
- Cheat Sheet com snippets prontos: `docs/astro-reference/ASTRO-CHEAT-SHEET.md`.
- Busca rápida via terminal: `./tools/astro-doc.sh <termo>` (ex: `./tools/astro-doc.sh islands`).

---

## 🛠️ 5. FERRAMENTAS DO WORKSPACE

- `./tools/preview.sh <slug>`: Servidor de prévia seguro e isolado por cliente (`--dev` para Astro dev).
- `./tools/git-client.sh commit <slug> "mensagem"`: Git add, commit e push seguro no repositório individual do cliente.
- `./tools/inspire.sh <categoria>`: Consulta referências visuais do Astro Showcase (saas, agencia, enterprise, patterns).
- `./tools/stack-advisor.sh <termo>`: Consulta a stack e arquitetura ideal recomendada.
- `./tools/audit-project.sh <caminho>`: Executa a auditoria automática do Release Gate.
- `./tools/new-client.sh <slug> "Nome"`: Scaffolds novo cliente em 2 segundos.
- `./tools/crm.sh`: Operação do Perfex CRM (Leads, Faturas, Propostas).
- `./tools/vps.sh`: Gestão de infraestrutura da VPS Contabo / Coolify / Docker.
- `./tools/umami.sh`: Gestão de analytics e websites no Umami.
- `./tools/sp.sh`: Gestão de tarefas e agenda no Super Productivity local.
- `./tools/hq.sh`: Radar executivo e operacional da agência.

---

## 🔄 6. REGRA SUPREMA DO ESPELHO TOTAL DO OBSIDIAN (LIVING MIRROR — ZERO DRIFT)

> **MANDATO DE SINCRONIZAÇÃO TOTAL:**
> O cofre do Obsidian (`/var/home/fernando/Workspace/knowledge/`) é o **Segundo Cérebro Soberano** e o espelho vivo de TODO o ecossistema de trabalho e de vida do Fernando.

1. **SINCRONIZAÇÃO OBRIGATÓRIA A CADA INTERVENÇÃO:**
   - Sempre que qualquer IA, agente autônomo ou desenvolvedor criar, editar ou refatorar qualquer arquivo em `docs/`, `operations/`, `clients/`, `shared/` ou `infra/`, **DEVE NA MESMA SESSÃO** criar ou atualizar a nota correspondente no Obsidian (`knowledge/`).
   - Se documentos mudam em qualquer lugar do Workspace, eles mudam **automaticamente e simultaneamente no Obsidian**.
2. **PADRÃO DE NOTA NO OBSIDIAN:**
   - Toda nota espelhada deve conter frontmatter YAML (`tipo`, `area`, `tags`), links bidirecionais no formato `[[Nome da Nota]]` e ligação direta com o `Dashboard-Studio.md` ou `Dashboard-Geral.md`.
3. **ZERO DOCUMENTOS ÓRFÃOS:**
   - Nenhum contrato, briefing, proposta comercial, playbook de engenharia ou manual operacional pode existir apenas escondido em pastas de código. Tudo precisa ser visível no Graph View e navegável no Obsidian.
4. **FERRAMENTA DE AUDITORIA:**
   - Execute sempre `sanb-mirror status` ou `./tools/obsidian-mirror.sh` para verificar a paridade do espelho entre Workspace e Obsidian.

---

## 🚀 7. DIRETRIZ DE VERSÕES VANGUARDA (SEMPRE NA ÚLTIMA VERSÃO LANÇADA)

> **MANDATO DE ATUALIZAÇÃO CONTÍNUA:**
> O ecossistema SanBernarda opera na **fronteira tecnológica estável**. Nunca use versões legadas ou retroceda para stacks defasadas.

1. **FRAMEWORK CORE:** **Astro 7.3.2+** (Sempre a última versão oficial do Astro lançada no npm).
   - Uso obrigatório de Content Collections 2.0 com Zod (`src/content/config.ts`).
   - View Transitions nativas com `<ClientRouter fallback="swap" />` de `astro:transitions`.
   - Server Islands nativas com fallback skeleton (`server:defer`).
2. **MOTOR DE ESTILIZAÇÃO:** **Tailwind CSS v4 (v4.3.3+)**
   - Configuração moderna via `@tailwindcss/vite` (motor Oxide em Rust).
   - Eliminação de `tailwind.config.mjs` legado em favor do CSS-first `@theme` em `src/styles/global.css`.
3. **EDGE COMPUTING:** **@astrojs/cloudflare (v14.3.1+)** + Wrangler v4+.
4. **POLÍTICA DE VERIFICAÇÃO:** Antes de iniciar qualquer projeto ou scaffolding, verifique a última versão disponível via `npm view <pacote> version`.

---

## 📋 8. GESTÃO DE TAREFAS & AGENDA (SUPER PRODUCTIVITY)

> **INTEGRAÇÃO NATIVA DE PRODUTIVIDADE DO FERNANDO:**
> O Fernando utiliza o **Super Productivity** (Flatpak) para gerenciamento de tarefas, rotinas e prazos.
> O app roda localmente com API REST habilitada em `http://127.0.0.1:3876`.

1. **COMO INTERAGIR:**
   - **Skill dedicada:** Leia [.agents/skills/super-productivity/SKILL.md](file:///var/home/fernando/Workspace/.agents/skills/super-productivity/SKILL.md).
   - **CLI instantâneo:** Use [tools/sp.sh](file:///var/home/fernando/Workspace/tools/sp.sh) (`tools/sp.sh add "Título" --notes "..." --due YYYY-MM-DD`, `tools/sp.sh list`, `tools/sp.sh status`).
   - **Autenticação:** O token local está em `~/.var/app/com.super_productivity.SuperProductivity/config/superProductivity/local-rest-api-token`.
2. **AUTONOMIA TOTAL:**
   - Quando o Fernando pedir para agendar, criar lembrete, registrar pendência ou listar tarefas, **NUNCA** faça perguntas manuais ou peça para ele anotar: execute imediatamente via `tools/sp.sh` ou API REST.
