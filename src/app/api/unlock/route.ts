import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { checkRateLimit, getClientKey } from '@/lib/rateLimit';

export async function POST(req: Request) {
  const rl = checkRateLimit(getClientKey(req, 'unlock'), 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Take a quiet breath — try again in a moment.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: { code?: string; scope?: 'door' | 'heart' };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const scope = body.scope === 'heart' ? 'heart' : 'door';
  const submitted = typeof body.code === 'string' ? body.code.replace(/[^0-9]/g, '') : '';

  const rawExpected =
    scope === 'heart'
      ? process.env.HEART_KEY_PASSWORD || '1818'
      : process.env.BIRTHDAY_PASSWORD || '18';

  if (process.env.NODE_ENV === 'production' && !process.env.BIRTHDAY_PASSWORD && scope === 'door') {
    console.warn('[security] BIRTHDAY_PASSWORD is not set in production; using fallback.');
  }

  const expected = rawExpected.replace(/[^0-9]/g, '');

  if (!submitted || !expected) {
    return NextResponse.json({ error: 'Enter the numeric code.' }, { status: 400 });
  }

  const bufA = Buffer.from(submitted, 'utf8');
  const bufB = Buffer.from(expected, 'utf8');
  const match = bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);

  if (!match) {
    return NextResponse.json(
      {
        error:
          scope === 'heart'
            ? 'Not quite that star key.'
            : 'Not quite that number. Take your time.',
      },
      { status: 401 }
    );
  }

  return NextResponse.json({ ok: true });
}
