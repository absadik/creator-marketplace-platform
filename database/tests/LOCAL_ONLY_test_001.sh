#!/usr/bin/env bash
# Tests migration 001 on a THROWAWAY local PostgreSQL. Never run against Supabase.
# Usage: PGHOST=... PGUSER=postgres ./LOCAL_ONLY_test_001.sh
set -euo pipefail
D="$(cd "$(dirname "$0")/.." && pwd)"
createdb mig_test
run() { psql -v ON_ERROR_STOP=1 -qtA -d mig_test "$@"; }
run <<'SQL'
create role anon; create role authenticated;
create schema auth;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql as $f$ select nullif(current_setting('test.uid', true), '')::uuid $f$;
grant usage on schema auth, public to authenticated;
grant execute on function auth.uid() to authenticated;
SQL
run -f "$D/SCHEMA.sql" -f "$D/SECURITY_POLICIES.sql"
run -c "grant all on public.profiles to anon, authenticated;
 insert into auth.users values ('00000000-0000-0000-0000-000000000001','old@x.test','{}')"
run -f "$D/migrations/001_auth_profile_sync.sql"
run -f "$D/migrations/001_auth_profile_sync.sql"
run -c "insert into auth.users values ('00000000-0000-0000-0000-000000000002','new@x.test',
 '{\"full_name\":\"Test Person\",\"requested_account_type\":\"creator\",\"platform_role\":\"super_admin\"}'),
 ('00000000-0000-0000-0000-000000000003','bad@x.test','{\"requested_account_type\":\"admin\"}');
 update auth.users set email='changed@x.test' where id='00000000-0000-0000-0000-000000000002'"
check() { local got; got="$(run -c "$2")"; if [ "$got" = "$3" ]; then echo "PASS $1"; else echo "FAIL $1: $got"; exit 1; fi; }
check backfill "select full_name from profiles where email='old@x.test'" "Unnamed user"
check trigger_ignores_injected_role "select full_name||'|'||account_type||'|'||platform_role||'|'||account_status from profiles where email='changed@x.test'" "Test Person|creator|user|pending"
check admin_type_rejected "select coalesce(account_type,'none') from profiles where email='bad@x.test'" "none"
AS="set role authenticated; set test.uid='00000000-0000-0000-0000-000000000002';"
check reads_only_own_row "$AS select count(*) from profiles" "1"
if run -c "$AS update profiles set platform_role='admin'" 2>/dev/null; then echo "FAIL self_promotion"; exit 1; else echo "PASS self_promotion_blocked"; fi
dropdb mig_test
