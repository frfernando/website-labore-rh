export type DeliveryResult = {
  delivered: boolean;
  reason?: 'unconfigured' | 'rejected';
};

function envValue(name: 'RESEND_API_KEY' | 'RESEND_FROM_EMAIL' | 'CONTACT_RECIPIENT_EMAIL'): string {
  const value = import.meta.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

function usableKey(key: string): boolean {
  if (key.length < 12) return false;
  if (!key.startsWith('re_')) return false;
  if (key.includes('exemplo') || key.startsWith('re_123')) return false;
  return true;
}

function usableAddress(value: string, fallback: string): string {
  if (!value || value.includes('exemplo')) return fallback;
  return value;
}

export async function deliverLead(
  input: { to: string; replyTo?: string; subject: string; text: string },
): Promise<DeliveryResult> {
  const key = envValue('RESEND_API_KEY');
  const from = usableAddress(envValue('RESEND_FROM_EMAIL'), '');

  if (!usableKey(key) || !from.includes('@')) {
    return { delivered: false, reason: 'unconfigured' };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: input.subject,
      text: input.text,
      reply_to: input.replyTo,
    }),
  });

  if (!response.ok) {
    return { delivered: false, reason: 'rejected' };
  }

  return { delivered: true };
}

export function inbox(kind: 'contato' | 'selecao'): string {
  if (kind === 'selecao') return 'selecao@laborerh.com.br';
  return usableAddress(envValue('CONTACT_RECIPIENT_EMAIL'), 'contato@laborerh.com.br');
}
