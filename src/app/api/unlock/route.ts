import crypto from 'node:crypto';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  let body: { code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const submitted = typeof body.code === 'string' ? body.code.replace(/[^0-9]/g, '') : '';
  const expected = (process.env.BIRTHDAY_PASSWORD || '18').replace(/[^0-9]/g, '');

  if (!submitted || !expected) {
    return NextResponse.json({ error: 'Enter the numeric birthday.' }, { status: 400 });
  }

  const bufA = Buffer.from(submitted, 'utf8');
  const bufB = Buffer.from(expected, 'utf8');
  const match = bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);

  if (!match) {
    return NextResponse.json({ error: 'Not quite that number. Take your time.' }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
