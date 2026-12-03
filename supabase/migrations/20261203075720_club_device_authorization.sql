begin;

create table public.club_devices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  access_id uuid not null,
  access_generation bigint not null check (access_generation > 0),
  proof_hash text not null unique check (proof_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  foreign key (organization_id, access_id)
    references public.organization_access (organization_id, id) on delete cascade,
  unique (organization_id, id, access_id, access_generation)
);

alter table public.club_devices enable row level security;
alter table public.club_devices force row level security;
revoke all on table public.club_devices from public, anon, authenticated, service_role;
create index club_devices_access_idx on public.club_devices (organization_id, access_id);

alter table public.device_sessions
  add column device_id uuid,
  add constraint device_sessions_club_device_fk
    foreign key (organization_id, device_id, access_id, access_generation)
    references public.club_devices (organization_id, id, access_id, access_generation) on delete cascade;
create index device_sessions_device_idx
  on public.device_sessions (organization_id, device_id) where device_id is not null;

create function public.authorize_club_device(
  p_org uuid, p_key_hash text, p_proof_hash text, p_token_hash text, p_previous_token_hash text
)
returns table (device_id uuid, expires_at timestamptz)
language sql security definer set search_path = ''
as $$
  with authorized as (
    insert into public.club_devices as device (organization_id, access_id, access_generation, proof_hash)
    select access.organization_id, access.id, access.generation, p_proof_hash
    from public.organization_access as access
    where access.organization_id = p_org and access.secret_hash = p_key_hash and access.revoked_at is null
    order by access.created_at desc, access.id
    limit 1
    returning device.*
  ), issued as (
    insert into public.device_sessions as session (organization_id, access_id, access_generation, device_id, token_hash, expires_at)
    select organization_id, access_id, access_generation, id, p_token_hash,
           pg_catalog.now() + interval '24 hours'
    from authorized
    returning session.device_id, session.expires_at
  ), previous_device as (
    update public.club_devices as device
    set revoked_at = pg_catalog.now()
    from public.device_sessions as previous
    where previous.token_hash = p_previous_token_hash
      and previous.organization_id = device.organization_id and previous.device_id = device.id
      and device.revoked_at is null and exists (select 1 from issued)
  ), previous_legacy_session as (
    update public.device_sessions as session
    set revoked_at = pg_catalog.now()
    where session.token_hash = p_previous_token_hash
      and session.device_id is null and session.revoked_at is null and exists (select 1 from issued)
  )
  select issued.device_id, issued.expires_at from issued;
$$;

create function public.renew_club_session(p_proof_hash text, p_token_hash text)
returns table (device_id uuid, organization_id uuid, expires_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  authorized public.club_devices%rowtype;
begin
  -- The same row lock serializes renewal with individual revocation.
  select device.* into authorized
  from public.club_devices as device
  where device.proof_hash = p_proof_hash and device.revoked_at is null
  for update;
  if not found then return; end if;

  perform 1 from public.organization_access as access
  where access.organization_id = authorized.organization_id and access.id = authorized.access_id
    and access.generation = authorized.access_generation and access.revoked_at is null
  for share;
  if not found then return; end if;

  -- Each renewal issues an independently valid short session. Parallel responses
  -- can arrive out of order without overwriting the browser with an invalid token.
  return query
    insert into public.device_sessions as session (organization_id, access_id, access_generation, device_id, token_hash, expires_at)
    values (authorized.organization_id, authorized.access_id, authorized.access_generation, authorized.id,
            p_token_hash, pg_catalog.clock_timestamp() + interval '24 hours')
    returning session.device_id, session.organization_id, session.expires_at;
end;
$$;

create or replace function public.read_club_session(p_token_hash text)
returns table (device_id uuid, organization_id uuid, expires_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select coalesce(session.device_id, session.id), session.organization_id, session.expires_at
  from public.device_sessions as session
  join public.organization_access as access
    on access.organization_id = session.organization_id and access.id = session.access_id
  left join public.club_devices as device
    on device.organization_id = session.organization_id and device.id = session.device_id
    and device.access_id = session.access_id and device.access_generation = session.access_generation
  where session.token_hash = p_token_hash
    and session.revoked_at is null and session.expires_at > pg_catalog.now()
    and access.revoked_at is null and access.generation = session.access_generation
    and (session.device_id is null or (device.id is not null and device.revoked_at is null));
$$;

create or replace function public.revoke_club_device(p_token_hash text, p_device uuid)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  caller record;
  target_id uuid;
begin
  select * into caller from public.read_club_session(p_token_hash);
  if not found then return false; end if;
  target_id := coalesce(p_device, caller.device_id);

  update public.club_devices as device
  set revoked_at = pg_catalog.clock_timestamp()
  where device.id = target_id and device.organization_id = caller.organization_id and device.revoked_at is null;
  if found then return true; end if;

  update public.device_sessions as session
  set revoked_at = pg_catalog.clock_timestamp()
  where session.id = target_id and session.organization_id = caller.organization_id
    and session.device_id is null and session.revoked_at is null;
  return found;
end;
$$;

revoke all on function public.authorize_club_device(uuid, text, text, text, text),
  public.renew_club_session(text, text)
  from public, anon, authenticated;
grant execute on function public.authorize_club_device(uuid, text, text, text, text),
  public.renew_club_session(text, text)
  to service_role;

comment on table public.club_devices is 'Permanent club grants. Stores only a hash of the dedicated renewal proof.';
comment on table public.device_sessions is 'Short device sessions. Existing rows without device_id retain their original expiry.';

notify pgrst, 'reload schema';
commit;
