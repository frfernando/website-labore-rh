# 🏛️ DECISIONS.md — Registro de Decisões Arquiteturais (ADRs)
## Cliente: Labore Recursos Humanos e Engenharia (labore-rh)
## Data de Início: 2026-10-14

---

### ADR 001: Posicionamento Estratégico Dual (RH + Engenharia de Segurança)
- **Contexto:** A Labore possui atuação formal em Recursos Humanos e Engenharia em Presidente Prudente - SP (Rua José Bongiovani, 538). A empresa necessita de presença digital sólida, superando notas e avaliações escassas na web através de transparência e canais diretos.
- **Decisão:** Estruturar o portal em dois pilares principais:
  1. *Recursos Humanos:* Recrutamento & Seleção especializado por competências, banco de talentos regional e avaliação psicológica.
  2. *Engenharia & SST:* Laudos ocupacionais (PGR, PCMSO, LTCAT, PPP), eSocial e treinamentos de Normas Regulamentadoras (NRs).
- **Consequências:** Aumenta a autoridade institucional, atrai tanto candidatos quanto decisores corporativos de indústrias e comércios locais.

---

### ADR 002: Motor de Importação Multi-Formato na Borda e Navegador
- **Contexto:** O cliente exigiu importar currículos em lote a partir de planilhas Excel (.xlsx, .xls), arquivos CSV, arquivos XML e currículos em PDF.
- **Decisão:** Implementar processadores especializados e seguros:
  - *CSV:* Parser nativo leve com detecção automática de delimitador (`,` ou `;`) e aspas.
  - *XML:* Parser baseado em DOMParser nativo com mapeamento de tags comuns de currículo/ATS (`<candidato>`, `<curriculo>`, `<candidate>`).
  - *PDF:* Extrator inteligente de dados essenciais (nome, e-mail, telefone, cargo, experiências) via regex e heurística de texto.
  - *Excel (.xlsx, .xls):* Integração dinâmica e sob demanda do SheetJS, evitando sobrecarga de bundle e garantindo 0 vulnerabilidades em auditorias npm.
  - *Preview Grid:* Exibição de tabela de pré-visualização para que o recrutador revise e confirme antes da persistência.
- **Consequências:** Zero risco de injeção no backend, flexibilidade total para a equipe de recrutamento e performance instantânea.

---

### ADR 006: SEO técnico no código (sem domínio próprio ainda)
- **Contexto:** O canônico aponta para `laborerh.com.br`, que ainda não resolve. O que dava para fazer no repositório era markup, metadados e ativos first-party.
- **Decisão:** JSON-LD (`EmploymentAgency` + `ProfessionalService`, `WebSite` com busca em `/vagas`, `FAQPage`, `Service`, `Article`, `BreadcrumbList`). OG completo. Fontes Plus Jakarta Sans self-hosted. Imagens de blog nas fotos editoriais locais. RSS, sitemap com `lastmod`, 404 com `noindex`. Sem CNPJ, sem JobPosting, sem Umami até existir ID.
- **Consequências:** Google só colhe o benefício pleno depois do DNS + deploy + Search Console.

---

### ADR 005: Escala de espaçamento 8px no site público
- **Contexto:** Seções misturavam `py-8`, `py-10`, `py-14`, `py-16`, `py-20`, `py-24` e `7.25rem`, fora de uma escala profissional.
- **Decisão:** Tokens `--lab-space-*` em `global.css`. Classes: `lab-gutter` / `lab-page` (16/24/32px), `lab-section-y` (48/64/80px), `lab-section-y-compact` (32/40px, faixa de notícias), `lab-section-hero-y` (64/80/96px), `lab-panel-pad` (32/40/48px). Rodapé mobile mantém `pb-24` por causa da barra WhatsApp. Painel `/admin` e dashboard B2B fora desta padronização.
- **Consequências:** Ritmo único nas páginas públicas. Exceções só para sobreposição do card em `/vagas` e `/cadastrar-curriculo` (`-mt-8`).

---

### ADR 004: Fase 1 sem portal B2B, kanban e financeiro
- **Contexto:** A primeira entrega precisa do site institucional, das vagas e do banco de talentos. Portal da empresa, pipeline kanban e financeiro com garantias aumentam o escopo antes da validação com o cliente.
- **Decisão:** Três chaves em `website/src/config/site.config.ts` nascem desligadas: `portalB2B`, `kanbanATS` e `financeiroGarantias`. O código permanece no projeto. Religar a chave devolve o recurso sem reescrever a tela.
- **Consequências:** O menu não aponta para `/cliente`. Quem acessa o endereço vê o aviso de fase seguinte. O painel administrativo abre direto no banco de talentos.

---

### ADR 003: Persistência Híbrida e Padrão Repository
- **Contexto:** Necessidade de permitir testes imediatos do painel administrativo e do fluxo de cadastro em qualquer ambiente (dev, preview, CI/CD ou produção).
- **Decisão:** Utilizar o padrão Repository com sincronização em `localStorage` para o cockpit administrativo combinada com endpoints SSR `/api/candidates`, `/api/contact` e Cloudflare KV/D1 compatíveis.
- **Consequências:** O painel funciona imediatamente sem necessidade de credenciais de banco externas para testes, mantendo total compatibilidade para chavear para Cloudflare D1 em produção.
