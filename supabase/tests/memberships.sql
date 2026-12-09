-- Doppelte Mannschaftszuordnungen werden auf Datenbankebene abgewiesen.
begin;
do $$
declare
  org uuid;
  one jsonb := '{"memberships":[{"teamId":"t1","playerId":"p1","active":true},{"teamId":"t2","playerId":"p1","active":true},{"teamId":"t1","playerId":"p1","active":false}]}';
  two jsonb := '{"memberships":[{"teamId":"t1","playerId":"p1","active":true},{"teamId":"t1","playerId":"p1","active":true}]}';
begin
  select id into org from public.organizations order by id limit 1;
  delete from public.club_rosters where organization_id = org;
  begin
    insert into public.club_rosters values (org, 1, two, gen_random_uuid());
    raise exception 'duplicate insert accepted';
  exception when unique_violation then null;
  end;
  insert into public.club_rosters values (org, 1, one, gen_random_uuid());
  begin
    update public.club_rosters set document = two where organization_id = org;
    raise exception 'duplicate update accepted';
  exception when unique_violation then null;
  end;
  if has_function_privilege('anon', 'public.roster_double_memberships(jsonb)', 'execute') then
    raise exception 'helper is public';
  end if;
end $$;
rollback;
