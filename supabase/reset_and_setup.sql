-- InstaSearch Supabase Cleanup & Setup Script
-- Run this in Supabase Dashboard -> SQL Editor -> New query
-- 1. Removes all unnecessary tables in the `public` schema (keeping `waitlist` if it exists).
-- 2. Creates the `public.waitlist` table, email normalization trigger, and RLS policies.

do $$
declare
  r record;
begin
  for r in
    select tablename
    from pg_tables
    where schemaname = 'public'
      and tablename <> 'waitlist'
  loop
    execute format('drop table if exists public.%I cascade;', r.tablename);
  end loop;
end
$$;

create extension if not exists pgcrypto;

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null unique check (email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'),
  created_at timestamptz not null default now()
);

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

alter table public.waitlist enable row level security;

drop policy if exists "Allow public waitlist inserts" on public.waitlist;
create policy "Allow public waitlist inserts"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) > 0
    and char_length(trim(email)) > 3
  );
