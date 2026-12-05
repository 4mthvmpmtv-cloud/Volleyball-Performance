begin;

create table public.club_rosters (
  organization_id uuid primary key references public.organizations(id),
  revision integer not null check (revision > 0),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  mutation_id uuid not null,
  updated_at timestamptz not null default now()
);

alter table public.club_rosters enable row level security;
alter table public.club_rosters force row level security;
revoke all on table public.club_rosters from public, anon, authenticated, service_role;

create function public.club_roster(
  p_token_hash text,
  p_org uuid default null,
  p_device uuid default null,
  p_revision integer default null,
  p_mutation uuid default null,
  p_document jsonb default null
)
returns table (result text, organization_id uuid, device_id uuid, organization_name text,
  revision integer, document jsonb, mutation_id uuid)
language plpgsql security definer set search_path = ''
as $$
declare
  caller record;
  source_session public.device_sessions%rowtype;
  stored public.club_rosters%rowtype;
begin
  if p_document is not null then
    -- Wait for any concurrent revocation or key rotation before checking the grant.
    select s.* into source_session from public.device_sessions s
      where s.token_hash = p_token_hash for share;
    if not found then return; end if;
    perform 1 from public.organization_access a
      where a.id = source_session.access_id and a.organization_id = source_session.organization_id for share;
    if source_session.device_id is not null then
      perform 1 from public.club_devices d
        where d.id = source_session.device_id and d.organization_id = source_session.organization_id for share;
    end if;
  end if;

  select s.*, o.name into caller from public.read_club_session(p_token_hash) s
    join public.organizations o on o.id = s.organization_id;
  if not found then return; end if;

  if p_document is null then
    select r.* into stored from public.club_rosters r where r.organization_id = caller.organization_id;
    return query select 'ok'::text, caller.organization_id, caller.device_id, caller.name,
      coalesce(stored.revision, 0), stored.document, stored.mutation_id;
    return;
  end if;

  if p_org is distinct from caller.organization_id or p_device is distinct from caller.device_id then
    return query select 'scope'::text, null::uuid, null::uuid, null::text, null::integer, null::jsonb, null::uuid;
    return;
  end if;
  if p_revision is null or p_revision < 0 or p_mutation is null or jsonb_typeof(p_document) <> 'object' then
    raise exception 'Invalid roster mutation' using errcode = '22023';
  end if;

  if p_revision = 0 then
    insert into public.club_rosters as r (organization_id, revision, document, mutation_id)
      values (caller.organization_id, 1, p_document, p_mutation)
      on conflict on constraint club_rosters_pkey do nothing returning r.* into stored;
  else
    update public.club_rosters r set revision = r.revision + 1, document = p_document,
      mutation_id = p_mutation, updated_at = pg_catalog.clock_timestamp()
      where r.organization_id = caller.organization_id and r.revision = p_revision returning r.* into stored;
  end if;

  if not found then
    select r.* into stored from public.club_rosters r where r.organization_id = caller.organization_id;
    if stored.mutation_id is distinct from p_mutation or stored.document is distinct from p_document then
      return query select 'conflict'::text, null::uuid, null::uuid, null::text, null::integer, null::jsonb, null::uuid;
      return;
    end if;
  end if;

  return query select 'ok'::text, caller.organization_id, caller.device_id, caller.name,
    stored.revision, stored.document, stored.mutation_id;
end;
$$;

revoke all on function public.club_roster(text, uuid, uuid, integer, uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.club_roster(text, uuid, uuid, integer, uuid, jsonb) to service_role;

notify pgrst, 'reload schema';

commit;
