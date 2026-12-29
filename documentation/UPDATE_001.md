# Update 001: identity foundation

## Order (do not swap)
1. Supabase > SQL Editor. First check:
       select to_regclass('public.profiles'),
         (select count(*) from pg_trigger where tgrelid='auth.users'::regclass and not tgisinternal);
   First value must be "profiles". If the count is above 0, stop and send me the result.
2. Run all of database/migrations/001_auth_profile_sync.sql (download from this ZIP).
3. Render > Environment: confirm SUPABASE_URL and SUPABASE_ANON_KEY exist.
4. GitHub web > .github/workflows/unpack-zip.yml > edit > replace everything with
   the new unpack-zip.yml > commit.
5. GitHub web > Add file > Create new file: .github/workflows/ci.yml > paste ci.yml > commit.
6. Upload absadik-update-001.zip to the repository ROOT (keep that name). Commit message:
   "Update 001: profile sync and database-backed authentication"
7. Check Actions (installer, then CI) and the Render deploy log.

Note: Render may deploy before CI finishes. This is acceptable for a dev project only.

## Live test
Open https://creator-marketplace-platform.onrender.com/docs
1. POST /api/v1/auth/register with an email you own. Confirm the email.
2. POST /api/v1/auth/login, copy access_token.
3. Press Authorize, paste the token, GET /api/v1/auth/me.
   Expect full_name, account_type and account_status "pending".

## Test results before delivery
Passed: migration on local PostgreSQL 16 with a stand-in auth schema (5 checks,
run twice for re-run safety); 12 auth logic checks using stand-in libraries;
Python syntax; TypeScript check of auth.ts; installer accept/reject cases.
NOT run: backend/tests/test_auth.py (FastAPI not installed where it was built),
frontend build, anything against your Supabase or Render.

## Rollback
Revert the "Install update package" commit in GitHub. The migration only adds
things and removes client write access to profiles, so it can stay.
