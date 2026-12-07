begin;

do $$
declare
  org_a constant uuid := '10000000-0000-4000-8000-000000000001';
  org_b constant uuid := '20000000-0000-4000-8000-000000000002';
  token_a constant text := repeat('1', 64);
  token_b constant text := repeat('2', 64);
  device_a uuid;
  device_b uuid;
  match_id constant uuid := '30000000-0000-4000-8000-000000000003';
  mutation constant uuid := '40000000-0000-4000-8000-000000000004';
  body constant jsonb := '{"id":"30000000-0000-4000-8000-000000000003","n":1}';
  outcome record;
  role_name text;
begin
  if not exists (select from pg_class where oid = 'public.club_records'::regclass and relrowsecurity and relforcerowsecurity) then
    raise exception 'Missing forced RLS on club_records';
  end if;
  foreach role_name in array array['anon', 'authenticated', 'service_role'] loop
    if has_table_privilege(role_name, 'public.club_records', 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') then
      raise exception 'Unexpected table privilege for %', role_name;
    end if;
  end loop;
  foreach role_name in array array['anon', 'authenticated'] loop
    if has_function_privilege(role_name, 'public.club_record_index(text)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.club_record_read(text,uuid)', 'EXECUTE')
       or has_function_privilege(role_name, 'public.club_record_write(text,uuid,uuid,uuid,text,integer,uuid,jsonb)', 'EXECUTE') then
      raise exception 'Unexpected record RPC privilege for %', role_name;
    end if;
  end loop;

  select s.device_id into device_a from public.authorize_club_device(org_a,
    encode(sha256(convert_to(repeat('A', 43), 'UTF8')), 'hex'), repeat('3', 64), token_a, null) s;
  select s.device_id into device_b from public.authorize_club_device(org_b,
    encode(sha256(convert_to(repeat('B', 43), 'UTF8')), 'hex'), repeat('4', 64), token_b, null) s;
  if device_a is null or device_b is null then raise exception 'Test devices missing'; end if;

  select * into outcome from public.club_record_write(token_a, org_a, device_a, match_id, 'match', 0, mutation, body);
  if outcome.result <> 'ok' or outcome.revision <> 1 then raise exception 'Insert failed'; end if;
  select * into outcome from public.club_record_write(token_a, org_a, device_a, match_id, 'match', 0, mutation, body);
  if outcome.result <> 'ok' or outcome.revision <> 1 then raise exception 'Retry is not idempotent'; end if;
  select * into outcome from public.club_record_write(token_a, org_a, device_a, match_id, 'match', 0, gen_random_uuid(), body);
  if outcome.result <> 'conflict' then raise exception 'Stale write accepted'; end if;

  if exists (select from public.club_record_read(token_b, match_id)) or exists (select from public.club_record_index(token_b)) then
    raise exception 'Cross-tenant read';
  end if;
  select * into outcome from public.club_record_write(token_b, org_a, device_b, match_id, 'match', 1, gen_random_uuid(), body);
  if outcome.result <> 'scope' then raise exception 'Cross-tenant write accepted'; end if;
  select * into outcome from public.club_record_write(token_b, org_b, device_b, match_id, 'match', 1, gen_random_uuid(), body);
  if outcome.result <> 'conflict' then raise exception 'Cross-tenant update accepted'; end if;

  if exists (select from public.club_record_index(repeat('9', 64)))
     or exists (select from public.club_record_write(repeat('9', 64), org_a, device_a, match_id, 'match', 1, gen_random_uuid(), body)) then
    raise exception 'Unknown session accepted';
  end if;
  perform public.revoke_club_device(token_a, null);
  if exists (select from public.club_record_read(token_a, match_id)) then raise exception 'Revoked device can still read'; end if;
end;
$$;

rollback;
