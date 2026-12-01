-- Phase 01 foundation only. This migration deliberately grants no client access.
-- Scoped sessions must be issued by a reviewed server-side access service.
create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 120),
  accent_color text,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.organization_access (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  secret_hash text not null,
  generation bigint not null default 1 check (generation > 0),
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists organization_access_org_active_idx
  on public.organization_access (organization_id) where revoked_at is null;

alter table public.organizations enable row level security;
alter table public.organizations force row level security;
alter table public.organization_access enable row level security;
alter table public.organization_access force row level security;

revoke all on public.organizations from anon, authenticated;
revoke all on public.organization_access from anon, authenticated;

comment on table public.organizations is
  'Tenant root. No client policy is installed until scoped access verification is implemented.';
comment on table public.organization_access is
  'Stores verifier hashes only; access is service-side and must never expose this table to clients.';
