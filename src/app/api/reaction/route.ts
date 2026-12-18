import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { SITE_CONTENT } from '@/config/content';
import { checkRateLimit, getClientKey } from '@/lib/rateLimit';
import { addLocalReaction } from '@/lib/localReactions';

function cleanText(val: unknown, maxLen: number): string | null {
  if (typeof val !== 'string') return null;
  const stripped = val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return stripped ? stripped.slice(0, maxLen) : null;
}

export async function POST(req: Request) {
  const rl = checkRateLimit(getClientKey(req, 'reaction'), 5, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, persisted: false, error: 'Please wait a moment before sending again.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: { preset?: string | null; message?: string | null };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, persisted: false, error: 'Invalid request' }, { status: 400 });
  }

  const rawPreset = cleanText(body.preset, 120);
  const allowedPresets = new Set<string>(SITE_CONTENT.timeCapsule.presets);
  const preset = rawPreset && allowedPresets.has(rawPreset) ? rawPreset : null;
  const message = cleanText(body.message, 600);

  if (!preset && !message) {
    return NextResponse.json(
      { ok: false, persisted: false, error: 'Choose a feeling or write a short note first.' },
      { status: 400 }
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && key) {
    try {
      const sb = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await sb.from('capsule_reactions').insert({ preset, message });
      if (error) {
        return NextResponse.json(
          { ok: false, persisted: false, error: 'Could not save right now. Please try again.' },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, persisted: true });
    } catch {
      return NextResponse.json(
        { ok: false, persisted: false, error: 'Connection issue while saving. Please try again.' },
        { status: 502 }
      );
    }
  }

  addLocalReaction(preset, message);
  return NextResponse.json({ ok: true, persisted: false, mode: 'local' });
}
