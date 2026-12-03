-- Persist one valid legacy session before applying N11.
do $$
begin
  if not exists (
    select from public.open_club_session('10000000-0000-4000-8000-000000000001',
      encode(sha256(convert_to(repeat('A', 43), 'UTF8')), 'hex'),
      encode(sha256(convert_to(repeat('L', 43), 'UTF8')), 'hex'), null)
  ) then
    raise exception 'Could not create pre-migration legacy session';
  end if;
end
$$;
