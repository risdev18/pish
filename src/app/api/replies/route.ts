import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { checkRateLimit, getClientKey } from '@/lib/rateLimit';
import { getLocalReactions } from '@/lib/localReactions';

export async function POST(req: Request) {
  const rl = checkRateLimit(getClientKey(req, 'replies'), 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many attempts. Wait a moment and try again.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: { password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const submitted = typeof body.password === 'string' ? body.password.trim() : '';
  const expected = (
    process.env.ADMIN_PASSWORD ||
    process.env.HEART_KEY_PASSWORD ||
    '1818'
  ).trim();

  if (!submitted || !expected) {
    return NextResponse.json({ error: 'Enter your private password.' }, { status: 400 });
  }

  const bufA = Buffer.from(submitted, 'utf8');
  const bufB = Buffer.from(expected, 'utf8');
  const match = bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);

  if (!match) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && key) {
    try {
      const sb = createClient(url, key, { auth: { persistSession: false } });
      const { data, error } = await sb
        .from('capsule_reactions')
        .select('id, preset, message, created_at')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        return NextResponse.json(
          { error: 'Could not load replies from Supabase.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, source: 'supabase', replies: data || [] });
    } catch {
      return NextResponse.json(
        { error: 'Connection issue loading Supabase replies.' },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({ ok: true, source: 'local', replies: getLocalReactions() });
}
