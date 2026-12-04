-- Two synthetic tenants with predictable keys for disposable integration tests.
insert into public.organizations (id, name) values
  ('10000000-0000-4000-8000-000000000001', 'Testverein A'),
  ('20000000-0000-4000-8000-000000000002', 'Testverein B');
insert into public.organization_access (id, organization_id, secret_hash) values
  ('10000000-0000-4000-8000-000000000011', '10000000-0000-4000-8000-000000000001',
    encode(sha256(convert_to(repeat('A', 43), 'UTF8')), 'hex')),
  ('20000000-0000-4000-8000-000000000022', '20000000-0000-4000-8000-000000000002',
    encode(sha256(convert_to(repeat('B', 43), 'UTF8')), 'hex'));
