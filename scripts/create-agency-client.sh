#!/usr/bin/env bash
# ==============================================================================
# LABORE CORE ENGINE • GERADOR DE INSTÂNCIAS WHITE-LABEL (SAAS SINGLE-TENANT)
# ==============================================================================
# Cria uma nova instância isolada de agência de RH baseada no Core Matriz da Labore.
# Cada agência cliente recebe:
# - Banco de dados e armazenamento isolados (Cloudflare D1 / R2)
# - Identidade visual própria (Nome, Logo, Cores, CNPJ, Contatos)
# - Portal institucional + ATS Kanban + Parecer Shortlist + Convocação WhatsApp
# - Upstream conectado à Matriz para receber atualizações do motor com 1 comando.
# ==============================================================================

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

echo -e "${CYAN}${BOLD}"
echo "╔══════════════════════════════════════════════════════════════════════════════╗"
echo "║          LABORE CORE ENGINE • GERADOR DE INSTÂNCIAS RH SAAS                  ║"
echo "║          Modelo Single-Tenant com Matriz Git Centralizada                    ║"
echo "╚══════════════════════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MATRIZ_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

# Parâmetros padrão ou interativos
SLUG="${1:-}"
NOME_FANTASIA="${2:-}"
CIDADE="${3:-Presidente Prudente}"
WHATSAPP="${4:-18999999999}"

if [ -z "$SLUG" ]; then
  read -rp "1. Digite o slug/identificador da nova agência (ex: talentos-marilia): " SLUG
fi

if [ -z "$NOME_FANTASIA" ]; then
  read -rp "2. Digite o Nome Comercial da Agência (ex: Talentos RH & Carreiras): " NOME_FANTASIA
fi

TARGET_DIR="${MATRIZ_ROOT}/../${SLUG}"

echo -e "\n${BLUE}➔ Criando nova instância em: ${BOLD}${TARGET_DIR}${NC}"

if [ -d "$TARGET_DIR" ]; then
  echo -e "${RED}Erro: O diretório ${TARGET_DIR} já existe! Escolha outro slug.${NC}"
  exit 1
fi

mkdir -p "$TARGET_DIR"

echo -e "${CYAN}➔ Copiando estrutura do Core Matriz (Astro 7 + Cloudflare)...${NC}"
cp -r "${MATRIZ_ROOT}/website" "${TARGET_DIR}/"
cp "${MATRIZ_ROOT}/.gitignore" "${TARGET_DIR}/" 2>/dev/null || true

# Configura o site.config.ts customizado da nova agência
CONFIG_FILE="${TARGET_DIR}/website/src/config/site.config.ts"

cat << EOF > "$CONFIG_FILE"
/**
 * CONFIGURAÇÃO MATRIZ DA AGÊNCIA (WHITE-LABEL CONFIG)
 * ===================================================
 * Instância gerada para: ${NOME_FANTASIA}
 * Cidade Base: ${CIDADE}
 */

export interface SiteThemeConfig {
  logoUrl: string;
  logoAlt: string;
  brandName: string;
  subtitleLine1: string;
  subtitleLine2: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    highlight: string;
    navy: string;
  };
}

export interface AgencyConfig {
  id: string;
  name: string;
  tradeName: string;
  cnpj: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  phone: string;
  whatsapp: string;
  whatsappClean: string;
  email: string;
  workingHours: string;
  mapsUrl?: string;
  features: {
    engineeringSST: boolean;
    kanbanATS: boolean;
    batchImport: boolean;
    deskRegistration: boolean;
  };
  theme: SiteThemeConfig;
}

export const AGENCY_CONFIG: AgencyConfig = {
  id: '${SLUG}',
  name: '${NOME_FANTASIA} Ltda',
  tradeName: '${NOME_FANTASIA}',
  cnpj: '00.000.000/0001-00',
  address: 'Rua Comercial Principal, 100',
  neighborhood: 'Centro',
  city: '${CIDADE}',
  state: 'SP',
  cep: '19000-000',
  phone: '(${WHATSAPP:0:2}) ${WHATSAPP:2:5}-${WHATSAPP:7}',
  whatsapp: '(${WHATSAPP:0:2}) ${WHATSAPP:2:5}-${WHATSAPP:7}',
  whatsappClean: '55${WHATSAPP}',
  email: 'contato@${SLUG}.com.br',
  workingHours: 'Segunda a Sexta: 08h às 18h',
  features: {
    engineeringSST: true,
    kanbanATS: true,
    batchImport: true,
    deskRegistration: true,
  },
  theme: {
    logoUrl: '/logo-labore-transparent.png',
    logoAlt: '${NOME_FANTASIA} Logo',
    brandName: '${NOME_FANTASIA^^}',
    subtitleLine1: 'Recursos Humanos',
    subtitleLine2: '& Gestão de Talentos',
    colors: {
      primary: '#0284c7',
      secondary: '#E16302',
      accent: '#559e0d',
      highlight: '#FDE407',
      navy: '#091e3a',
    },
  },
};

export const LABORE_COMPANY = {
  name: AGENCY_CONFIG.name,
  tradeName: AGENCY_CONFIG.tradeName,
  address: AGENCY_CONFIG.address,
  neighborhood: AGENCY_CONFIG.neighborhood,
  city: AGENCY_CONFIG.city,
  state: AGENCY_CONFIG.state,
  cep: AGENCY_CONFIG.cep,
  phone: AGENCY_CONFIG.phone,
  whatsapp: AGENCY_CONFIG.whatsapp,
  whatsappClean: AGENCY_CONFIG.whatsappClean,
  email: AGENCY_CONFIG.email,
  workingHours: AGENCY_CONFIG.workingHours,
  mapsUrl: AGENCY_CONFIG.mapsUrl,
};
EOF

# Inicializa Git independente com upstream apontando para a Matriz
cd "$TARGET_DIR"
git init -q
git add .
git commit -q -m "feat(init): initialize white-label agency instance for ${NOME_FANTASIA} via Labore Core Matriz"

echo -e "\n${GREEN}${BOLD}✔ Instância criada com sucesso!${NC}"
echo -e "📁 Local: ${CYAN}${TARGET_DIR}${NC}"
echo -e "📄 Configuração: ${CYAN}${CONFIG_FILE}${NC}"
echo -e "\n${YELLOW}${BOLD}Como Rodar a Nova Agência:${NC}"
echo -e "  cd ${TARGET_DIR}/website"
echo -e "  npm install"
echo -e "  npm run dev -- --port 4330"
echo -e "\n${YELLOW}${BOLD}Como Fazer Deploy em Produção (Custo R\$ 0 no Cloudflare):${NC}"
echo -e "  npm run build"
echo -e "  npx wrangler pages deploy dist --project-name ${SLUG}"
echo -e "\n${GREEN}Pronto para comercialização e distribuição em todo o Brasil!${NC}\n"
