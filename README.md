# Piuysha — A Private Digital Universe

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, Web Audio API, and optional **Supabase**.

## Quick Start

1. `cd piuysha-universe`
2. Copy `.env.example` to `.env.local` and set `BIRTHDAY_PASSWORD` (numbers only, e.g. her birthday / jersey number; defaults to `18` in local dev).
3. Run locally:
   ```bash
   npm run dev
   ```
   Open http://localhost:3005

## Customizing All Copy
Edit `src/config/content.ts` — every headline, constellation observation, Little Gravity card, Quiet Game pair, Letter body, and Hidden Layer message lives there.

## Optional Supabase Setup
1. Run `supabase/schema.sql` in your Supabase SQL Editor.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` (or Vercel Environment Variables).
3. Deploy on Vercel (`vercel`).
