#!/usr/bin/env bash
# Apply only to the disposable Phase 01 test database configured for this process.
set -euo pipefail

psql -v ON_ERROR_STOP=1 -f supabase/tests/bootstrap.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261201135835_foundation.sql
psql -v ON_ERROR_STOP=1 -f supabase/migrations/20261201135853_device_sessions.sql
psql -v ON_ERROR_STOP=1 -f supabase/tests/fixtures.sql -f supabase/tests/legacy_session.sql
for migration in supabase/migrations/*.sql; do
  if [[ "${migration##*/}" > 20261201135853_device_sessions.sql ]]; then
    psql -v ON_ERROR_STOP=1 -f "$migration"
  fi
done
psql -v ON_ERROR_STOP=1 -f supabase/tests/permissions.sql -f supabase/tests/n11.sql -f supabase/tests/records.sql -f supabase/tests/memberships.sql
