begin;

-- Keep the verifier and sessions outside the privileges of all API clients.
revoke all on table public.organizations, public.organization_access
  from public, anon, authenticated, service_role;

alter table public.organization_access
  add constraint organization_access_tenant_key unique (organization_id, id);

create table public.device_sessions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  access_id uuid not null,
  access_generation bigint not null check (access_generation > 0),
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null check (expires_at > created_at),
  revoked_at timestamptz,
  foreign key (organization_id, access_id)
    references public.organization_access (organization_id, id) on delete cascade
);

create index device_sessions_tenant_access_idx on public.device_sessions (organization_id, access_id);

alter table public.device_sessions enable row level security;
alter table public.device_sessions force row level security;
revoke all on table public.device_sessions from public, anon, authenticated, service_role;

create function public.open_club_session(
  p_org uuid, p_key_hash text, p_token_hash text, p_previous_token_hash text
)
returns table (device_id uuid, expires_at timestamptz)
language sql security definer set search_path = ''
as $$
  with opened as (
    insert into public.device_sessions as session (
      organization_id, access_id, access_generation, token_hash, expires_at
    )
    select access.organization_id, access.id, access.generation, p_token_hash,
           pg_catalog.now() + interval '30 days'
    from public.organization_access as access
    where access.organization_id = p_org
      and access.secret_hash = p_key_hash
      and access.revoked_at is null
    order by access.created_at desc, access.id
    limit 1
    returning session.id, session.expires_at
  ), replaced as (
    update public.device_sessions
    set revoked_at = pg_catalog.now()
    where token_hash = p_previous_token_hash
      and revoked_at is null
      and exists (select 1 from opened)
  )
  select opened.id, opened.expires_at from opened;
$$;

create function public.read_club_session(p_token_hash text)
returns table (device_id uuid, organization_id uuid, expires_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select session.id, session.organization_id, session.expires_at
  from public.device_sessions as session
  join public.organization_access as access
    on access.organization_id = session.organization_id and access.id = session.access_id
  where session.token_hash = p_token_hash
    and session.revoked_at is null and session.expires_at > pg_catalog.now()
    and access.revoked_at is null and access.generation = session.access_generation;
$$;

create function public.revoke_club_device(p_token_hash text, p_device uuid)
returns boolean
language sql security definer set search_path = ''
as $$
  with revoked as (
    update public.device_sessions as target
    set revoked_at = pg_catalog.now()
    from public.read_club_session(p_token_hash) as caller
    where target.id = coalesce(p_device, caller.device_id)
      and target.organization_id = caller.organization_id
      and target.revoked_at is null
    returning target.id
  )
  select exists (select 1 from revoked);
$$;

revoke all on function public.open_club_session(uuid, text, text, text),
  public.read_club_session(text), public.revoke_club_device(text, uuid)
  from public, anon, authenticated;

grant execute on function public.open_club_session(uuid, text, text, text),
  public.read_club_session(text), public.revoke_club_device(text, uuid)
  to service_role;

comment on table public.organizations is
  'Tenant root. Browser roles lack privileges; authorized access is mediated by scoped server operations.';
comment on table public.device_sessions is
  'Club administrator sessions. Stores token hashes only. Each row represents one browser session grant.';

commit;
