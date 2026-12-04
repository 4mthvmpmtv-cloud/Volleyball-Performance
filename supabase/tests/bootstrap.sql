-- Only for a fresh, disposable PostgreSQL instance. Supabase already defines these roles.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create role authenticator login noinherit password 'disposable-local-authenticator';
grant anon, authenticated, service_role to authenticator;

-- Match the broad defaults that the application migrations must revoke.
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
