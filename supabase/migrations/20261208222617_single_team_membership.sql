begin;

-- Je Mannschaft und Spieler höchstens eine aktive Zuordnung. Rein additiv: vorhandene
-- Daten werden weder geprüft noch geändert, nur neu entstehende Doppelungen abgewiesen.
create function public.roster_double_memberships(p_document jsonb)
returns setof text language sql immutable set search_path = ''
as $$
  select (m->>'teamId') || '/' || (m->>'playerId')
  from pg_catalog.jsonb_array_elements(
    case when pg_catalog.jsonb_typeof(p_document->'memberships') = 'array' then p_document->'memberships' else '[]'::jsonb end
  ) as m
  where m->>'active' = 'true'
  group by 1
  having pg_catalog.count(*) > 1
$$;

create function public.club_roster_single_membership()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if exists (
    select d from public.roster_double_memberships(new.document) as d
    except
    select d from public.roster_double_memberships(case when tg_op = 'UPDATE' then old.document else '{}'::jsonb end) as d
  ) then
    raise exception 'Duplicate team membership' using errcode = '23505', constraint = 'club_roster_single_membership';
  end if;
  return new;
end;
$$;

revoke all on function public.roster_double_memberships(jsonb) from public, anon, authenticated, service_role;
revoke all on function public.club_roster_single_membership() from public, anon, authenticated, service_role;

create trigger club_roster_single_membership
  before insert or update of document on public.club_rosters
  for each row execute function public.club_roster_single_membership();

commit;
