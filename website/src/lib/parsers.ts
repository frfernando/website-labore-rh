/**
 * Utilitários para parsing de arquivos de currículos em múltiplos formatos:
 * - Planilhas Excel (.xlsx, .xls)
 * - Arquivos CSV (.csv) com auto-detecção de delimitador
 * - Arquivos XML (.xml) com auto-detecção de tags de currículo
 * - Arquivos PDF (.pdf) com extração inteligente de texto e regex
 */

export interface ParsedCandidateRow {
  name: string;
  email: string;
  phone: string;
  cpf?: string;
  targetRole: string;
  area?: string;
  educationLevel?: string;
  city?: string;
  salaryExpectation?: string;
  summary?: string;
  experience?: string;
  status?: string;
  isValid: boolean;
  validationErrors: string[];
}

// 1. Parser de CSV com detecção de delimitador (, ou ;) e aspas
export function parseCSV(content: string): ParsedCandidateRow[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];

  // Detecta delimitador na primeira linha
  const firstLine = lines[0];
  const delimiter = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ';' : ',';

  // Parser simples de linha CSV que respeita aspas
  const parseLine = (line: string): string[] => {
    const result: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === delimiter && !inQuotes) {
        result.push(cur.trim().replace(/^"|"$/g, ''));
        cur = '';
      } else {
        cur += char;
      }
    }
    result.push(cur.trim().replace(/^"|"$/g, ''));
    return result;
  };

  const headers = parseLine(lines[0]).map((h) => h.toLowerCase().trim());
  const rows: ParsedCandidateRow[] = [];

  const findIndex = (terms: string[]) => {
    return headers.findIndex((h) => terms.some((t) => h.includes(t)));
  };

  const nameIdx = findIndex(['nome', 'candidato', 'name']);
  const emailIdx = findIndex(['email', 'e-mail', 'mail']);
  const phoneIdx = findIndex(['telefone', 'celular', 'fone', 'phone', 'whatsapp']);
  const cpfIdx = findIndex(['cpf', 'documento']);
  const roleIdx = findIndex(['cargo', 'função', 'funcao', 'pretensão', 'role', 'vaga']);
  const areaIdx = findIndex(['área', 'area', 'setor', 'departamento']);
  const eduIdx = findIndex(['escolaridade', 'formação', 'formacao', 'grau', 'education']);
  const cityIdx = findIndex(['cidade', 'município', 'municipio', 'city']);
  const salaryIdx = findIndex(['salário', 'salario', 'remuneração', 'pretensao']);
  const summaryIdx = findIndex(['resumo', 'perfil', 'objetivo', 'apresentação', 'apresentacao']);
  const expIdx = findIndex(['experiência', 'experiencia', 'histórico', 'historico']);

  for (let i = 1; i < lines.length; i++) {
    const values = parseLine(lines[i]);
    if (values.every((v) => !v)) continue;

    const name = nameIdx !== -1 ? values[nameIdx] || '' : values[0] || '';
    const email = emailIdx !== -1 ? values[emailIdx] || '' : '';
    const phone = phoneIdx !== -1 ? values[phoneIdx] || '' : '';
    const role = roleIdx !== -1 ? values[roleIdx] || '' : 'A definir';

    const errors: string[] = [];
    if (!name || name.length < 3) errors.push('Nome inválido ou muito curto');
    if (!email && !phone) errors.push('Necessário ao menos e-mail ou telefone');

    rows.push({
      name,
      email,
      phone,
      cpf: cpfIdx !== -1 ? values[cpfIdx] : undefined,
      targetRole: role || 'A definir',
      area: areaIdx !== -1 ? values[areaIdx] : 'Outros',
      educationLevel: eduIdx !== -1 ? values[eduIdx] : 'Não especificado',
      city: cityIdx !== -1 && values[cityIdx] ? values[cityIdx] : 'Presidente Prudente',
      salaryExpectation: salaryIdx !== -1 ? values[salaryIdx] : undefined,
      summary: summaryIdx !== -1 ? values[summaryIdx] : 'Importado via planilha/CSV',
      experience: expIdx !== -1 ? values[expIdx] : undefined,
      isValid: errors.length === 0,
      validationErrors: errors,
    });
  }

  return rows;
}

// 2. Parser de XML para Currículos e cadastros ATS
export function parseXML(xmlString: string): ParsedCandidateRow[] {
  if (typeof DOMParser === 'undefined') return [];

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  const rows: ParsedCandidateRow[] = [];

  // Busca nós comuns de candidato: <candidato>, <curriculo>, <candidate>, <item>, <record>
  const candidateNodes = xmlDoc.querySelectorAll('candidato, curriculo, candidate, item, record, professional');

  candidateNodes.forEach((node) => {
    const getText = (selector: string) => {
      const el = node.querySelector(selector);
      return el ? el.textContent?.trim() || '' : '';
    };

    const name = getText('nome, name, nome_completo, full_name');
    const email = getText('email, e-mail, mail, contato_email');
    const phone = getText('telefone, celular, phone, fone, whatsapp');
    const cpf = getText('cpf, documento');
    const targetRole = getText('cargo, cargo_pretendido, role, funcao, vaga') || 'A definir';
    const area = getText('area, setor, departamento') || 'Outros';
    const educationLevel = getText('escolaridade, formacao, education') || 'Não especificado';
    const city = getText('cidade, city, municipio') || 'Presidente Prudente';
    const salaryExpectation = getText('pretensao_salarial, salario, salary');
    const summary = getText('resumo, perfil, objetivo, summary') || 'Importado via arquivo XML.';
    const experience = getText('experiencia, historico, experience');

    const errors: string[] = [];
    if (!name || name.length < 3) errors.push('Nome ausente ou inválido');
    if (!email && !phone) errors.push('Sem telefone ou e-mail de contato');

    rows.push({
      name,
      email,
      phone,
      cpf: cpf || undefined,
      targetRole,
      area,
      educationLevel,
      city,
      salaryExpectation: salaryExpectation || undefined,
      summary,
      experience: experience || undefined,
      isValid: errors.length === 0,
      validationErrors: errors,
    });
  });

  return rows;
}

// 3. Extrator de dados em texto bruto de currículo (ex: texto extraído de PDF)
export function parseResumeRawText(rawText: string, fileName?: string): ParsedCandidateRow {
  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);

  // Detecção de E-mail via regex
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : '';

  // Detecção de Telefone brasileiro via regex
  const phoneMatch = rawText.match(/(?:\(?\d{2}\)?\s*)?(?:9\s*)?\d{4}[-\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '';

  // Detecção de CPF via regex
  const cpfMatch = rawText.match(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/);
  const cpf = cpfMatch ? cpfMatch[0] : undefined;

  let name = '';
  for (const line of lines) {
    if (
      line.length > 3 &&
      !line.toLowerCase().includes('currículo') &&
      !line.toLowerCase().includes('curriculum') &&
      !line.toLowerCase().includes('resumo') &&
      !line.includes('@') &&
      !line.match(/^\d/)
    ) {
      name = line;
      break;
    }
  }

  if (!name && fileName) {
    name = fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
  }

  let targetRole = 'Candidato (PDF)';
  let area = 'Outros';

  const lower = rawText.toLowerCase();
  if (lower.includes('segurança do trabalho') || lower.includes('tst') || lower.includes('nr-')) {
    area = 'Segurança do Trabalho (SST)';
    targetRole = 'Técnico / Especialista em SST';
  } else if (lower.includes('recursos humanos') || lower.includes('rh') || lower.includes('recrutamento')) {
    area = 'Recursos Humanos';
    targetRole = 'Profissional de RH';
  } else if (lower.includes('engenharia') || lower.includes('crea') || lower.includes('engenheiro')) {
    area = 'Engenharia Civil / Produção';
    targetRole = 'Engenheiro / Técnico';
  } else if (lower.includes('financeiro') || lower.includes('contábil') || lower.includes('administrativo')) {
    area = 'Administrativo / Financeiro';
    targetRole = 'Assistente / Analista Administrativo';
  } else if (lower.includes('vendas') || lower.includes('comercial') || lower.includes('atendimento')) {
    area = 'Comercial / Vendas';
    targetRole = 'Consultor Comercial';
  } else if (lower.includes('empilhadeira') || lower.includes('logística') || lower.includes('estoque') || lower.includes('produção')) {
    area = 'Operacional / Logística';
    targetRole = 'Operador / Logística';
  }

  const errors: string[] = [];
  if (!name) errors.push('Não foi possível identificar o nome no PDF');
  if (!email && !phone) errors.push('Nenhum contato (e-mail ou telefone) detectado no texto');

  return {
    name: name || 'Candidato Não Identificado',
    email,
    phone,
    cpf,
    targetRole,
    area,
    educationLevel: 'Conforme currículo anexo',
    city: lower.includes('presidente prudente') ? 'Presidente Prudente' : 'Região de Presidente Prudente',
    summary: rawText.substring(0, 300) + (rawText.length > 300 ? '...' : ''),
    experience: rawText.substring(0, 800),
    isValid: errors.length === 0,
    validationErrors: errors,
  };
}
