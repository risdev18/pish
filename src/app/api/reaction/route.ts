import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  let body: { preset?: string | null; message?: string | null };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const preset = typeof body.preset === 'string' ? body.preset.trim().slice(0, 120) : null;
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 600) : null;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && key) {
    try {
      const sb = createClient(url, key, { auth: { persistSession: false } });
      await sb.from('capsule_reactions').insert({ preset, message });
      return NextResponse.json({ ok: true, persisted: true });
    } catch {
      return NextResponse.json({ ok: true, persisted: false });
    }
  }

  return NextResponse.json({ ok: true, persisted: false });
}
