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

### ADR 003: Persistência Híbrida e Padrão Repository
- **Contexto:** Necessidade de permitir testes imediatos do painel administrativo e do fluxo de cadastro em qualquer ambiente (dev, preview, CI/CD ou produção).
- **Decisão:** Utilizar o padrão Repository com sincronização em `localStorage` para o cockpit administrativo combinada com endpoints SSR `/api/candidates`, `/api/contact` e Cloudflare KV/D1 compatíveis.
- **Consequências:** O painel funciona imediatamente sem necessidade de credenciais de banco externas para testes, mantendo total compatibilidade para chavear para Cloudflare D1 em produção.
