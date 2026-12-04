-- InstaSearch Waitlist Database Schema
-- Run this script in your Supabase Dashboard -> SQL Editor

-- Ensure UUID generation is available
create extension if not exists pgcrypto;

-- 1. Create waitlist table
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null unique check (email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'),
  created_at timestamptz not null default now()
);

-- Normalize email to lowercase on insert/update so duplicate detection is case-insensitive
create or replace function public.normalize_waitlist_entry()
returns trigger
language plpgsql
as $$
begin
  new.name := trim(new.name);
  new.email := lower(trim(new.email));
  return new;
end;
$$;

drop trigger if exists trg_normalize_waitlist_entry on public.waitlist;
create trigger trg_normalize_waitlist_entry
before insert or update on public.waitlist
for each row
execute function public.normalize_waitlist_entry();

-- 2. Enable Row Level Security
alter table public.waitlist enable row level security;

-- 3. Policies
-- Allow anonymous visitors to insert into the waitlist (no SELECT/UPDATE/DELETE for anon, protecting user emails)
drop policy if exists "Allow public waitlist inserts" on public.waitlist;
create policy "Allow public waitlist inserts"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) > 0
    and char_length(trim(email)) > 3
  );

-- Note: Service role / Supabase dashboard admins bypass RLS to view and export waitlist entries.
