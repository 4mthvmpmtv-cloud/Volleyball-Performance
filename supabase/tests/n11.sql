begin;

do $$
declare
  a uuid := '10000000-0000-4000-8000-000000000001';
  b uuid := '20000000-0000-4000-8000-000000000002';
  replacement_key_hash text := repeat('a', 64);
  key_hash text := encode(sha256(convert_to(repeat('A', 43), 'UTF8')), 'hex');
  legacy_hash text := encode(sha256(convert_to(repeat('L', 43), 'UTF8')), 'hex');
  first_session record;
  renewed record;
  foreign_device record;
begin
  if not exists (
    select from public.device_sessions s
    join public.read_club_session(legacy_hash) r on s.id = r.device_id and r.organization_id = a
    where s.token_hash = legacy_hash and s.device_id is null
      and s.expires_at - s.created_at = interval '30 days'
  ) then
    raise exception 'Migration changed the legacy expiry, ID, or grant type';
  end if;
  if exists (select from public.renew_club_session(legacy_hash, repeat('1', 64))) then
    raise exception 'Legacy session was accepted as device proof';
  end if;

  select * into strict first_session from public.authorize_club_device(
    a, key_hash, repeat('2', 64), repeat('3', 64), null
  );
  if not exists (
    select from public.device_sessions where token_hash = repeat('3', 64)
      and expires_at - created_at = interval '24 hours'
  ) then
    raise exception 'Wrong technical session lifetime';
  end if;

  select * into strict foreign_device from public.authorize_club_device(
    b, encode(sha256(convert_to(repeat('B', 43), 'UTF8')), 'hex'), repeat('8', 64), repeat('9', 64), null
  );
  begin
    insert into public.device_sessions (
      organization_id, access_id, access_generation, device_id, token_hash, expires_at
    ) values (a, '10000000-0000-4000-8000-000000000011', 1,
      foreign_device.device_id, repeat('b', 64), now() + interval '1 day');
    raise exception 'Cross-tenant device binding accepted';
  exception when foreign_key_violation then null;
  end;

  -- Simulate observing both records 31 days after initial authorization.
  update public.club_devices set created_at = created_at - interval '31 days' where id = first_session.device_id;
  update public.device_sessions set created_at = created_at - interval '31 days', expires_at = expires_at - interval '31 days'
    where device_id = first_session.device_id;
  if exists (select from public.read_club_session(repeat('3', 64))) then
    raise exception 'Expired 24-hour session still accepted at day 31';
  end if;
  select * into strict renewed from public.renew_club_session(repeat('2', 64), repeat('4', 64));
  if renewed.device_id <> first_session.device_id or renewed.organization_id <> a then
    raise exception 'Renewal changed device identity or tenant at day 31';
  end if;

  update public.organization_access
    set generation = generation + 1, secret_hash = replacement_key_hash
    where organization_id = a and secret_hash = key_hash;
  if exists (select from public.read_club_session(repeat('4', 64)))
     or exists (select from public.renew_club_session(repeat('2', 64), repeat('5', 64)))
     or exists (select from public.read_club_session(legacy_hash)) then
    raise exception 'Key rotation left old authorization active';
  end if;

  if exists (select from public.authorize_club_device(a, key_hash, repeat('6', 64), repeat('7', 64), null)) then
    raise exception 'Old administration key accepted after rotation';
  end if;
  select * into strict renewed from public.authorize_club_device(
    a, replacement_key_hash, repeat('6', 64), repeat('7', 64), null
  );
  if not exists (select from public.read_club_session(repeat('7', 64))) then
    raise exception 'First authorization after rotation was not usable';
  end if;
end
$$;

rollback;
