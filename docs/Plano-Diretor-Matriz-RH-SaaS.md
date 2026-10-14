# Plano Diretor: Plataforma Matriz de RH & Engenharia (SaaS Single-Tenant)

**Produto Matriz:** Labore Recursos Humanos e Engenharia  
**Arquitetura:** Single-Tenant com Matriz Git Centralizada (Astro 7 + Cloudflare Edge)  
**Data:** 14 de Outubro de 2026  
**Objetivo:** Consolidar a Labore como o sistema definitivo de RH + SST e preparar o motor para ser comercializado como franquia/licença de software para agências de RH em todo o Brasil.

---

## Visão Geral das Etapas de Implementação

```
┌────────────────────────────────────────────────────────────────────────┐
│ ETAPA 1: Modularização da Matriz & Configuração White-Label (Fundação) │
│ • Isolar Motor (Engine) da Carroceria (Layout Front-End)               │
│ • Criar arquivo mestre site.config.ts (Logo, Cores, Empresa, Redes)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ ETAPA 2: Pipeline Kanban por Vagas Abertas (O Funil ATS)               │
│ • Gestão de Vagas por Empresa Cliente                                  │
│ • Funil visual estilo Trello (Triagem ➔ Entrevista ➔ ASO ➔ Contratado) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ ETAPA 3: Conexão RH ➔ Engenharia SST (Diferencial da Labore)           │
│ • Ficha de Encaminhamento Admissional (ASO) em 1 clique                │
│ • Mapeamento de riscos do PGR/PCMSO e preparação eSocial (S-2220/2240) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ ETAPA 4: Gerador de Parecer Executivo em PDF (Blindagem de Honorários)  │
│ • Relatório formal dos 3 finalistas para a diretoria da empresa        │
│ • Ocultação de contatos diretos (impede o cliente de burlar comissão)  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ ETAPA 5: Convocação Inteligente em Massa via WhatsApp                  │
│ • Seleção múltipla de candidatos na listagem com 1 clique              │
│ • Disparo pré-formatado de convite para entrevista na sede da agência  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ ETAPA 6: Kit de Instalação e Deploy para Novos Clientes (Distribuição) │
│ • Script de geração de nova agência de RH em 2 minutos                 │
│ • Isolamento de banco Cloudflare D1 e domínio próprio com SSL grátis   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Detalhamento Técnico das Etapas

### 📌 ETAPA 1: Modularização da Matriz & Configuração White-Label
**Objetivo:** Permitir que o site da Labore e os futuros sites de clientes troquem 100% da identidade (nome, logotipo, paleta de cores, endereço e contatos) apenas editando um arquivo de configuração central, sem encostar no código do painel ou das APIs.

- **Entregáveis:**
  1. Criação de `src/config/site.config.ts`:
     - Dados da empresa (Razão Social, Nome Fantasia, CNPJ, Endereço, Cidade, Telefone, WhatsApp).
     - Paleta de cores corporativa (`primary`, `secondary`, `accent`, `navy`).
     - Metadados de SEO e textos institucionais.
  2. Desacoplamento dos componentes: Header, Footer, Hero e Contato passam a consumir exclusivamente o arquivo mestre de configuração.
  3. Separação estrutural de pastas:
     - `src/core/`: Mecânica, APIs, Schemas e Painel Administrativo.
     - `src/theme/`: Estilos visuais e layouts que cada agência pode personalizar.

---

### 📌 ETAPA 2: Pipeline Kanban por Vagas Abertas (O Funil ATS)
**Objetivo:** Transformar a lista de currículos em uma ferramenta de gestão de vagas ativas por empresa cliente.

- **Entregáveis:**
  1. **Módulo de Vagas no Painel:**
     - Cadastro de nova vaga: Cargo, Empresa Solicitante, Salário, Escolaridade, Exigência de NRs (NR-35, NR-11, etc.) e Prazo de Fechamento.
  2. **Quadro Visual Kanban:**
     - Colunas de progresso:
       `1. Triagem Inicial` ➔ `2. Entrevista Labore` ➔ `3. Apresentado ao Cliente` ➔ `4. Exame Admissional (ASO)` ➔ `5. Contratado`.
     - Sistema de arrastar e soltar (Drag & Drop) fluido.
  3. **Vinculação Direta:**
     - Botão em cada currículo do banco: *"Vincular a uma Vaga Ativa"*.

---

### 📌 ETAPA 3: Conexão RH ➔ Engenharia SST (O Diferencial Matador)
**Objetivo:** Fazer o que nenhuma agência de RH comum consegue: integrar a admissão do candidato com a segurança e medicina do trabalho.

- **Entregáveis:**
  1. **Botão de Ação no Aprovado:**
     - Assim que o candidato é movido para *"Contratado"*, o painel ativa o botão: *"Emitir Guia de Encaminhamento ASO"*.
  2. **Geração da Ficha Admissional:**
     - Pré-preenchimento automático dos dados do trabalhador e da empresa contratante.
     - Cruzamento automático do cargo com os riscos do PGR (Ruído, calor, químico, altura NR-35, eletricidade NR-10).
     - Informações prontas para envio aos eventos **S-2220** (Saúde / ASO) e **S-2240** (Condições Ambientais) do eSocial.

---

### 📌 ETAPA 4: Gerador de Parecer Executivo em PDF (Blindagem de Honorários)
**Objetivo:** Fornecer um relatório formal de apresentação de candidatos com a marca da Labore para a diretoria da empresa cliente, protegendo a agência contra fraudes de comissão.

- **Entregáveis:**
  1. **Seleção de Shortlist:**
     - O recrutador seleciona de 1 a 3 candidatos finalistas para a vaga.
  2. **Emissão de PDF Executivo em 1 Clique:**
     - Cabeçalho formal com a marca d'água da Labore.
     - Síntese das qualificações, histórico e parecer psicológico do recrutador.
     - **Proteção Comercial:** Mascaramento automático dos dados de contato direto (telefone, e-mail e endereço) para que a empresa contratante só possa agendar a entrevista através da Labore.

---

### 📌 ETAPA 5: Convocação Inteligente em Massa via WhatsApp
**Objetivo:** Permitir ao recrutador convocar dezenas de candidatos operacionais para entrevistas de uma só vez.

- **Entregáveis:**
  1. **Caixas de Seleção na Tabela:**
     - Seleção múltipla de candidatos na listagem de currículos.
  2. **Disparo de Convites de Entrevista:**
     - Botão *"Convidar Selecionados"*.
     - Modelo de mensagem personalizada contendo: Nome do candidato, cargo pretendido, data, horário e localização da sede física na Rua José Bongiovani, 538.

---

### 📌 ETAPA 6: Kit de Instalação e Deploy White-Label (Para Vender)
**Objetivo:** Permitir que você pegue a Matriz e coloque uma nova agência de RH cliente no ar em 2 minutos com custo R$ 0,00 de servidor.

- **Entregáveis:**
  1. **Template de Novo Cliente:**
     - Repositório pronto para duplicar.
  2. **Script de Inicialização:**
     - Script simples que pergunta: Nome da agência, Domínio, Cores e Logo.
  3. **Conexão Cloudflare Automática:**
     - Deploy automatizado com banco Cloudflare D1 isolado e certificado SSL grátis.

---

## Cronograma de Execução Imediata

Iniciaremos pela **ETAPA 1 (Modularização da Matriz & Arquivo Central de Configuração)**, estabelecendo as fundações para que todas as próximas etapas sejam construídas de forma limpa e replicável.
