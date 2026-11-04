# Extração — A Empresa Labore RH e Engenharia (V. 06-2025)

Fonte: `docs-complementar/A Empresa Labore RH e Engenharia - V. 06-2025.pdf`

Implementação no site: `website/src/data/company-institutional.ts` + `website/src/config/site.config.ts`

## Identidade (PDF)

- **Razão social / nome comercial:** Labore Recursos Humanos e Engenharia (Presidente Prudente).
- **Missão, visão, 9 valores:** replicados integralmente em `COMPANY_MISSION`, `COMPANY_VISION`, `COMPANY_VALUES`.
- **Texto “A Empresa”:** parágrafos em `COMPANY_ABOUT`.

## Portfólio RH (8 itens do PDF)

1. Recrutamento e Seleção de Candidatos  
2. Pesquisa de Clima Organizacional  
3. Dimensionamento de Quadro de Pessoal  
4. Treinamento e Desenvolvimento Gerencial  
5. Treinamento e Desenvolvimento Profissional  
6. Trabalho Temporário  
7. Terceirização  
8. Consultoria em Recursos Humanos  

Home (`/#servicos-rh`) e collection `src/content/services/*.md` alinhados a essa lista.

## Processo seletivo

Etapas listadas em `SELECTION_PROCESS_STAGES` — seção home `/#como-funciona`.

## Fora do PDF (mantidos de discovery anterior)

- Endereço: R. José Bongiovani, 538, Vila Liberdade, Pres. Prudente — SP, CEP 19050-680  
- Telefone: (18) 3221-0105  
- E-mails: contato@laborerh.com.br, selecao@laborerh.com.br  
- Seleção: (18) 99742-1188  
- **CNPJ:** não consta no PDF — placeholder em config até confirmação documental.

## Pendências

- Confirmar CNPJ oficial com o cliente.  
- Revisar textos de Engenharia/SST nos MDs de serviço com material técnico complementar (se houver outro PDF).
