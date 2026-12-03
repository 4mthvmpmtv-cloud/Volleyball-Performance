begin;

do $$
declare
  role_name text;
  relation text;
  table_oid regclass;
begin
  if to_regprocedure('public.list_club_devices(text)') is not null then
    raise exception 'Retired acceptance RPC is still installed';
  end if;

  foreach relation in array array['organizations', 'organization_access', 'device_sessions', 'club_devices'] loop
    table_oid := ('public.' || relation)::regclass;
    if not exists (select from pg_class where oid = table_oid and relrowsecurity and relforcerowsecurity) then
      raise exception 'Missing forced RLS: %', relation;
    end if;
    foreach role_name in array array['anon', 'authenticated', 'service_role'] loop
      if has_table_privilege(role_name, table_oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') then
        raise exception 'Unexpected table privilege for % on %', role_name, relation;
      end if;
    end loop;
  end loop;

  foreach role_name in array array['anon', 'authenticated'] loop
    if has_function_privilege(role_name, 'public.open_club_session(uuid,text,text,text)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.read_club_session(text)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.revoke_club_device(text,uuid)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.authorize_club_device(uuid,text,text,text,text)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.renew_club_session(text,text)', 'EXECUTE') then
      raise exception 'Unexpected session RPC privilege for %', role_name;
    end if;
  end loop;

  begin
    insert into public.device_sessions (
      organization_id, access_id, access_generation, token_hash, expires_at
    ) values ('10000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000022',
      1, repeat('b', 64), now() + interval '30 days');
    raise exception 'Cross-tenant association accepted';
  exception when foreign_key_violation then null;
  end;

  insert into public.device_sessions (
    organization_id, access_id, access_generation, token_hash, created_at, expires_at
  ) values
    ('10000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000011',
      1, repeat('c', 64), now() - interval '2 days', now() - interval '1 day'),
    ('10000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000011',
      1, repeat('d', 64), now(), now() + interval '1 day');

  if exists (select from public.read_club_session(repeat('c', 64))) then
    raise exception 'Expired session accepted';
  end if;
  if not exists (select from public.read_club_session(repeat('d', 64))) then
    raise exception 'Valid session rejected';
  end if;

  update public.organization_access set generation = generation + 1
    where id = '10000000-0000-4000-8000-000000000011';
  if exists (select from public.read_club_session(repeat('d', 64))) then
    raise exception 'Old generation accepted';
  end if;

  update public.organization_access set revoked_at = now()
    where id = '10000000-0000-4000-8000-000000000011';
  if exists (
    select from public.open_club_session('10000000-0000-4000-8000-000000000001',
      encode(sha256(convert_to(repeat('A', 43), 'UTF8')), 'hex'), repeat('e', 64), null)
  ) then
    raise exception 'Revoked access key accepted';
  end if;
end
$$;

rollback;
