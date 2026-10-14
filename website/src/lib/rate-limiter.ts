/**
 * Rate Limiter para Edge (Cloudflare Pages / Workers)
 * Previne ataques de flooding, spam e negação de serviço em rotas de formulário
 */

interface RateLimitConfig {
  maxRequests: number; // Ex: 5 requisições
  windowSeconds: number; // Ex: 600 segundos (10 minutos)
}

// Armazenamento em memória na instância do Worker (Edge isolate)
const memoryCache = new Map<string, { count: number; resetTime: number }>();

/**
 * Checa se o IP excedeu o limite de requisições
 * @param identifier IP do visitante ou token único
 * @param config Configuração de limite e janela de tempo
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = { maxRequests: 5, windowSeconds: 600 }
): { allowed: boolean; remaining: number; resetInSeconds: number } {
  const now = Date.now();
  const record = memoryCache.get(identifier);

  // Limpeza de cache antigo para evitar vazamento de memória
  if (memoryCache.size > 5000) {
    for (const [key, val] of memoryCache.entries()) {
      if (val.resetTime < now) memoryCache.delete(key);
    }
  }

  if (!record || record.resetTime < now) {
    // Nova janela
    memoryCache.set(identifier, {
      count: 1,
      resetTime: now + config.windowSeconds * 1000,
    });
    return {
      allowed: true,
      remaining: config.maxRequests - 1,
      resetInSeconds: config.windowSeconds,
    };
  }

  // Janela existente
  if (record.count >= config.maxRequests) {
    const resetInSeconds = Math.ceil((record.resetTime - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds,
    };
  }

  record.count += 1;
  const resetInSeconds = Math.ceil((record.resetTime - now) / 1000);
  return {
    allowed: true,
    remaining: config.maxRequests - record.count,
    resetInSeconds,
  };
}
