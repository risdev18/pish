import crypto from 'node:crypto';

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

export function getClientKey(req: Request, scope: string): string {
  const fwd = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local';
  const ip = fwd.split(',')[0].trim();
  const salt = process.env.RATE_LIMIT_SALT || 'piyusha-universe-salt';
  return crypto.createHash('sha256').update(`${scope}:${salt}:${ip}`).digest('hex').slice(0, 24);
}

export function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  // Prune expired buckets occasionally to keep memory bounded
  if (buckets.size > 500) {
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
  }

  const entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
