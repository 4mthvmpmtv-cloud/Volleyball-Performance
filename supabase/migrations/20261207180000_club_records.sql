begin;

-- Spiele und Turniere je Verein. Zugriff ausschließlich über die folgenden Funktionen mit gültiger Gerätesitzung.
create table public.club_records (
  organization_id uuid not null references public.organizations(id),
  id uuid not null,
  kind text not null check (kind in ('match', 'tournament')),
  revision integer not null check (revision > 0),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  mutation_id uuid not null,
  updated_at timestamptz not null default now(),
  primary key (organization_id, id)
);

alter table public.club_records enable row level security;
alter table public.club_records force row level security;
revoke all on table public.club_records from public, anon, authenticated, service_role;

create function public.club_record_index(p_token_hash text)
returns table (id uuid, kind text, revision integer)
language sql security definer set search_path = ''
as $$
  select r.id, r.kind, r.revision from public.read_club_session(p_token_hash) s
    join public.club_records r on r.organization_id = s.organization_id
    order by r.updated_at desc;
$$;

create function public.club_record_read(p_token_hash text, p_id uuid)
returns table (kind text, revision integer, mutation_id uuid, document jsonb)
language sql security definer set search_path = ''
as $$
  select r.kind, r.revision, r.mutation_id, r.document from public.read_club_session(p_token_hash) s
    join public.club_records r on r.organization_id = s.organization_id
    where r.id = p_id;
$$;

create function public.club_record_write(
  p_token_hash text, p_org uuid, p_device uuid, p_id uuid, p_kind text,
  p_revision integer, p_mutation uuid, p_document jsonb
)
returns table (result text, revision integer)
language plpgsql security definer set search_path = ''
as $$
declare
  caller record;
  source_session public.device_sessions%rowtype;
  stored public.club_records%rowtype;
begin
  -- Gleichzeitigen Widerruf oder Schlüsselwechsel abwarten, bevor die Freigabe geprüft wird.
  select s.* into source_session from public.device_sessions s where s.token_hash = p_token_hash for share;
  if not found then return; end if;
  perform 1 from public.organization_access a
    where a.id = source_session.access_id and a.organization_id = source_session.organization_id for share;
  if source_session.device_id is not null then
    perform 1 from public.club_devices d
      where d.id = source_session.device_id and d.organization_id = source_session.organization_id for share;
  end if;

  select s.* into caller from public.read_club_session(p_token_hash) s;
  if not found then return; end if;
  if p_org is distinct from caller.organization_id or p_device is distinct from caller.device_id then
    return query select 'scope'::text, null::integer;
    return;
  end if;
  if p_id is null or p_mutation is null or p_revision is null or p_revision < 0
      or p_document is null or jsonb_typeof(p_document) <> 'object' or p_document ->> 'id' is distinct from p_id::text then
    raise exception 'Invalid record mutation' using errcode = '22023';
  end if;

  if p_revision = 0 then
    insert into public.club_records as r (organization_id, id, kind, revision, document, mutation_id)
      values (caller.organization_id, p_id, p_kind, 1, p_document, p_mutation)
      on conflict on constraint club_records_pkey do nothing returning r.* into stored;
  else
    update public.club_records r set revision = r.revision + 1, document = p_document,
      mutation_id = p_mutation, updated_at = pg_catalog.clock_timestamp()
      where r.organization_id = caller.organization_id and r.id = p_id and r.kind = p_kind and r.revision = p_revision
      returning r.* into stored;
  end if;

  if not found then
    -- Wiederholte Übertragung derselben Änderung ist erfolgreich, alles andere ein Konflikt.
    select r.* into stored from public.club_records r where r.organization_id = caller.organization_id and r.id = p_id;
    if stored.mutation_id is distinct from p_mutation or stored.document is distinct from p_document then
      return query select 'conflict'::text, null::integer;
      return;
    end if;
  end if;

  return query select 'ok'::text, stored.revision;
end;
$$;

revoke all on function public.club_record_index(text) from public, anon, authenticated, service_role;
revoke all on function public.club_record_read(text, uuid) from public, anon, authenticated, service_role;
revoke all on function public.club_record_write(text, uuid, uuid, uuid, text, integer, uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.club_record_index(text) to service_role;
grant execute on function public.club_record_read(text, uuid) to service_role;
grant execute on function public.club_record_write(text, uuid, uuid, uuid, text, integer, uuid, jsonb) to service_role;

notify pgrst, 'reload schema';

commit;
