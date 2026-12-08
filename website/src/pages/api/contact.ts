import type { APIRoute } from 'astro';
import { verifyTurnstileToken } from '../../lib/cloudflare';
import { checkRateLimit } from '../../lib/rate-limiter';
import { deliverLead, inbox } from '../../lib/deliver-lead';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';

  try {
    const rateCheck = checkRateLimit(clientIp, { maxRequests: 5, windowSeconds: 600 });
    if (!rateCheck.allowed) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Muitas tentativas de envio. Aguarde ${rateCheck.resetInSeconds} segundos antes de tentar novamente.`,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': rateCheck.resetInSeconds.toString(),
          },
        },
      );
    }

    const formData = await request.formData();
    const name = formData.get('name')?.toString()?.trim();
    const email = formData.get('email')?.toString()?.trim();
    const phone = formData.get('phone')?.toString()?.trim();
    const company = formData.get('company')?.toString()?.trim() || '';
    const service = formData.get('service')?.toString()?.trim() || '';
    const message = formData.get('message')?.toString()?.trim();
    const turnstileToken = formData.get('cf-turnstile-response')?.toString();

    if (!name || !email || !phone || !message) {
      return new Response(
        JSON.stringify({ success: false, message: 'Nome, e-mail, telefone e mensagem são obrigatórios.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ success: false, message: 'Endereço de e-mail inválido.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    if (turnstileToken) {
      const verification = await verifyTurnstileToken(turnstileToken, undefined, clientIp);
      if (!verification.success) {
        return new Response(
          JSON.stringify({ success: false, message: 'Falha na verificação de segurança. Atualize a página e tente de novo.' }),
          { status: 403, headers: { 'Content-Type': 'application/json' } },
        );
      }
    }

    const text = [
      'Nova mensagem pelo site da Labore.',
      '',
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone: ${phone}`,
      `Empresa: ${company || 'não informada'}`,
      `Assunto: ${service || 'não informado'}`,
      '',
      message,
    ].join('\n');

    const delivery = await deliverLead({
      to: inbox('contato'),
      replyTo: email,
      subject: `Site Labore — ${service || 'contato'} — ${name}`,
      text,
    });

    return new Response(
      JSON.stringify({
        success: true,
        delivered: delivery.delivered,
        code: delivery.delivered ? 'sent' : 'unconfigured',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : 'erro';
    console.error('[ERRO_CONTATO]', detail);
    return new Response(
      JSON.stringify({ success: false, message: 'Erro interno ao processar a mensagem.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
