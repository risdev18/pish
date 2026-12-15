-- Optional Supabase schema for Piuysha's Universe
-- Run in Supabase SQL Editor if you want reactions persisted in Postgres.

create extension if not exists pgcrypto;

create table if not exists public.capsule_reactions (
  id uuid primary key default gen_random_uuid(),
  preset text,
  message text check (message is null or char_length(message) <= 600),
  created_at timestamptz not null default now()
);

alter table public.capsule_reactions enable row level security;
revoke all on public.capsule_reactions from anon, authenticated;
