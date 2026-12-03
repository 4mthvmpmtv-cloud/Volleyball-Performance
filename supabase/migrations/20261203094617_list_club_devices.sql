begin;

-- Test acceptance reads only effective N11 grants. The caller's verified
-- session supplies the tenant; the endpoint takes no tenant or device filter.
create function public.list_club_devices(p_token_hash text)
returns table (device_id uuid, organization_id uuid, expires_at timestamptz, devices uuid[])
language sql stable security definer set search_path = ''
as $$
  select caller.device_id, caller.organization_id, caller.expires_at, array(
    select device.id
    from public.club_devices as device
    join public.organization_access as access
      on access.organization_id = device.organization_id and access.id = device.access_id
    where device.organization_id = caller.organization_id
      and device.revoked_at is null and access.revoked_at is null
      and device.access_generation = access.generation
    order by device.created_at, device.id
  )
  from public.read_club_session(p_token_hash) as caller;
$$;

revoke all on function public.list_club_devices(text) from public, anon, authenticated;
grant execute on function public.list_club_devices(text) to service_role;
comment on function public.list_club_devices(text) is 'N11 test acceptance. Returns only active device IDs for a currently valid club session.';

notify pgrst, 'reload schema';
commit;
