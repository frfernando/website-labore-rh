import type { APIRoute } from 'astro';
import { checkRateLimit } from '../../lib/rate-limiter';
import { INITIAL_CANDIDATES } from '../../lib/seed-data';
import type { Candidate } from '../../lib/types';

export const prerender = false;

// Em memória no isolate para SSR / runtime
let serverCandidates: Candidate[] = [...INITIAL_CANDIDATES];

export const GET: APIRoute = async ({ url }) => {
  const area = url.searchParams.get('area');
  const status = url.searchParams.get('status');
  const search = url.searchParams.get('q')?.toLowerCase();

  let results = [...serverCandidates];

  if (area && area !== 'all') {
    results = results.filter((c) => c.area.toLowerCase() === area.toLowerCase());
  }

  if (status && status !== 'all') {
    results = results.filter((c) => c.status === status);
  }

  if (search) {
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.targetRole.toLowerCase().includes(search) ||
        c.city.toLowerCase().includes(search) ||
        c.summary.toLowerCase().includes(search)
    );
  }

  return new Response(JSON.stringify({ success: true, data: results, total: results.length }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';

  // Rate Limiting de proteção contra spam: máx 10 cadastros por 10 min por IP
  const rate = checkRateLimit(clientIp, { maxRequests: 10, windowSeconds: 600 });
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({
        success: false,
        message: `Limite de envios atingido. Aguarde ${rate.resetInSeconds}s.`,
      }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json();

    if (!body.name || !body.email || !body.phone || !body.targetRole) {
      return new Response(
        JSON.stringify({ success: false, message: 'Campos obrigatórios: Nome, E-mail, Telefone e Cargo Pretendido.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const newCandidate: Candidate = {
      id: 'cand-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      name: body.name.trim(),
      cpf: body.cpf ? body.cpf.trim() : 'Não informado',
      email: body.email.trim(),
      phone: body.phone.trim(),
      birthDate: body.birthDate || '',
      city: body.city || 'Presidente Prudente',
      neighborhood: body.neighborhood || '',
      address: body.address || '',
      area: body.area || 'Outros',
      targetRole: body.targetRole.trim(),
      educationLevel: body.educationLevel || 'Ensino Médio Completo',
      salaryExpectation: body.salaryExpectation || 'A combinar',
      availability: body.availability || 'Imediata',
      summary: body.summary || 'Cadastro realizado via portal.',
      experience: body.experience || '',
      coursesAndCerts: body.coursesAndCerts || '',
      hasResumeFile: Boolean(body.hasResumeFile),
      resumeFileName: body.resumeFileName || '',
      resumeRawText: body.resumeRawText || '',
      status: 'novo',
      notes: body.notes || 'Candidatura espontânea recebida via portal.',
      createdAt: new Date().toISOString(),
      source: body.source || 'portal_web',
    };

    serverCandidates.unshift(newCandidate);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Currículo cadastrado com sucesso no banco de talentos da Labore!',
        protocol: newCandidate.id.toUpperCase(),
        data: newCandidate,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, message: 'Erro ao processar cadastro: ' + error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
