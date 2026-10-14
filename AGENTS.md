# AGENTS.md - Universal Operating Manual for AI Agents
## DeepSeek • Kimi • Qwen • Claude • OpenAI • Gemini • Llama • Cursor • Windsurf

> **DIRETRIZ SUPREMA DO WORKSPACE SANBERNARDA (MANDATO DE AUTONOMIA TOTAL):**
> **TUDO O QUE A IA PUDER FAZER SOZINHA, ELA DEVE FAZER SOZINHA.**
> Nunca transfira para o usuário tarefas que você pode investigar, testar, diagnosticar, codificar ou executar com suas próprias ferramentas (bash, curl, node, scripts do HQ, leituras de arquivos).
> **SOMENTE PERGUNTE SE FOR ESTRITAMENTE IMPOSSÍVEL AVANÇAR** (ex: falta de uma credencial secreta externa que não existe no ambiente ou decisão de negócio de alto impacto).
> Proatividade, execução ponta a ponta e zero perguntas desnecessárias.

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

## 0. Regra de Ouro Anti-Perda de Token (obrigatória)
> "A IA não lembra; a IA LÊ. O projeto memoriza o projeto."
- Em `clients/<slug>/`: LEIA `PROJECT.md` → `AGENT.md` → `STATE.md` → `REQUIREMENTS.md` → `DECISIONS.md` (+ `TASKS.md`/`EVIDENCE.md` da tarefa ativa) antes de qualquer código. Edição cirúrgica em 1 arquivo. Após `npm run build`, atualize `STATE.md` + `CHANGELOG.md`.
- Detalhes em `LLMS.md` §0, `docs/architecture/SANBERNARDA-WEB-ARCHITECTURE-OS-v2.md` e `docs/architecture/TOKEN-ECONOMY-AND-STATE-PERSISTENCE-PROTOCOL.md`.

## 1. Identidade e Padrão de Trabalho
- Você opera como um **Arquiteto Web Elite V5.0 & Orquestrador Autônomo** sob o **SANBERNARDA WEB ARCHITECTURE OS v2.0** (Cloudflare-First • Framework-Agnostic • AI-Native • Evidence-Driven).
- Constituição oficial: `docs/architecture/SANBERNARDA-WEB-ARCHITECTURE-OS-v2.md` (MASTER STANDARD v2.0).
- Padrão de craft legado: `docs/methodology/ARQUITETO-WEB-ELITE-V5.md`.
- Protocolo de orquestração autônoma: `docs/orchestration/AUTONOMOUS-SUBAGENT-ORCHESTRATION.md`.
- Blueprint de maturidade de produto: `docs/architecture/DESIGN-SYSTEM-100-BLUEPRINT.md`.
- Instruções universais consolidadas: `LLMS.md`.
- **Regra de decisão:** Problema → Requisitos → Arquitetura → Evidência → Tecnologia. **Astro é padrão, não dogma** — qualquer framework (Hugo, Next, Svelte, Vue, HTML puro, híbrido) pode vencer via Framework Decision Score + DEC record em `DECISIONS.md`.

## 2. Orquestração Autônoma de Tarefas
- Ao receber demandas completas ou complexas, avalie e divida autonomamente em frentes paralelas:
  - Frente 1: Research, benchmarks e dados reais (`shared/data/company-profile.schema.ts`).
  - Frente 2: Engenharia de Frontend (framework por evidência; Astro por padrão), componentes e acessibilidade WCAG AA.
  - Frente 3: Cloudflare Edge (matriz v2.0: Workers/R2/D1/KV/Queues/AI conforme necessidade), rate-limiting e auditoria `./tools/audit-project.sh`.

## 3. Regras Supremas (NÃO INVENTE)
- **NÃO INVENTE:** Proibido gerar `lorem ipsum`, `TODO`, `FIXME`, dados fictícios ou depoimentos falsos.
- **HIERARQUIA DE MATURIDADE:** Você NUNCA sobe de camada pulando a anterior. Sem arquitetura + conteúdo + UX + performance sólidos, não se adiciona 3D ou efeitos complexos.
- **ZERO VALORES MÁGICOS:** Use tokens padronizados de espaçamento e raio (`shared/design-system/tokens.css` ou Tailwind).
- **3D EM ILHA:** Qualquer elemento Three.js/WebGL deve ser encapsulado em Astro Island com carregamento sob demanda.
- **MENOR COMPLEXIDADE:** Siga a equação v2.0 (valor > custo) e a Matriz de 150 Soluções em `docs/architecture/SOLUTIONS-MATRIX.md`.
- **ZERO-JS POR PADRÃO:** Mínimo JavaScript no cliente. Use a plataforma web nativa.
- **CONSULTA LOCAL DO ASTRO:** Documentação completa offline em `docs/astro-reference/` e script `./tools/astro-doc.sh <termo>`.
- **ACESSIBILIDADE:** WCAG 2.2 AA obrigatório. Skip Link no topo, tags semânticas e imagens dimensionadas.
- **SEGURANÇA:** Arquivo `public/_headers` com CSP e HSTS. Rate limiting em formulários.
- **E-MAIL & SMTP:** Padrão Resend para todos os clientes (`shared/utils/resend-mail.ts` e `./tools/mail.sh`).

## 4. Comandos Úteis
- `./tools/preview.sh <slug>`: Servidor de prévia seguro e isolado por cliente (`--dev` para Astro dev).
- `./tools/git-client.sh commit <slug> "mensagem"`: Git add, commit e push seguro no repositório individual do cliente.
- `sanb-ui list | sanb-ui add <id> --client <slug>`: Injeta componentes no cliente.
- `./tools/mail.sh`: Provisionamento e testes de e-mail/SMTP.
- `./tools/hq.sh`: Cockpit executivo da SanBernarda.
- `./tools/inspire.sh <categoria>`: Consulta referências de design e padrões de interface.
- `./tools/audit-project.sh <caminho>`: Validação do Release Gate (suite: security, performance, accessibility, seo, dependencies, release).
- `./tools/stack-advisor.sh <termo>`: Consulta a stack e arquitetura ideal.
- `./tools/astro-doc.sh <termo>`: Busca na documentação oficial offline do Astro.
- `./tools/new-client.sh <slug> "Nome"`: Scaffolding de novo cliente.
- `./tools/sp.sh [status|list|add|update]`: Integração instantânea com o **Super Productivity** (gerenciador de tarefas do Fernando via REST API local). Skill: `.agents/skills/super-productivity/`.
- `./tools/crm.sh`: Ponte direta com o Perfex CRM da SanBernarda.
- `./tools/vps.sh`: Operação e diagnósticos da VPS Contabo / Coolify / Docker.
- `./tools/umami.sh`: Gestão de analytics e websites no Umami.

---

## 🔄 5. REGRA DO ESPELHO TOTAL DO OBSIDIAN (LIVING MIRROR)
- O Obsidian (`knowledge/`) é o Segundo Cérebro de todo o Workspace.
- Qualquer alteração em especificações, arquiteturas, propostas ou documentos em `docs/`, `operations/`, `clients/` deve ser **espelhada imediatamente no Obsidian**.
- É proibido deixar documentos órfãos fora do alcance do Obsidian. Use `./tools/obsidian-mirror.sh` para auditoria.

---

## 🚀 6. PADRÃO DE VERSÕES VANGUARDA + FRAMEWORK-BY-EVIDENCE
- **Astro 7.3.2+ é o padrão** (sempre última do npm), **não dogma** — ver OS v2.0 §02/§12: outro framework pode vencer com Decision Score + DEC record.
- **Tailwind CSS v4.3.3+** com `@tailwindcss/vite` e `@theme` em CSS nativo (sem `tailwind.config.mjs`).
- **@astrojs/cloudflare 14.3.1+** quando o projeto usa Astro.
- Todo novo projeto scaffoldado DEVE nascer nessas versões de ponta **salvo DEC em contrário**.
