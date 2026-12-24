-- ============================================================
-- CREATOR MARKETPLACE PLATFORM
-- DATABASE SECURITY POLICIES
-- Version: 1.0
--
-- SECURITY MODEL:
-- Deny direct client access by default.
-- Sensitive operations will go through the trusted backend.
-- ============================================================

-- Enable Row Level Security on every application table.

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contract_acceptances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_ledger_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- PROFILE ACCESS
--
-- A signed-in user can read their own profile.
-- No client-side INSERT, UPDATE or DELETE policies are created.
-- Profile changes must be validated by the backend.
-- This prevents users from changing their own platform_role.
-- ============================================================

CREATE POLICY "users_can_read_own_profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (id = (SELECT auth.uid()));

-- ============================================================
-- OTHER TABLES
--
-- RLS is enabled, but no client-facing policies are created.
-- PostgreSQL therefore denies direct access through the
-- Supabase anon and authenticated client roles.
--
-- The trusted backend must validate the user's identity,
-- organization membership, resource ownership and role
-- before performing any operation.
-- ============================================================

-- Organizations:
-- No direct client access.

-- Organization members:
-- No direct client access.

-- Creator profiles:
-- No direct client access.

-- Creator social accounts:
-- No direct client access.

-- Campaigns:
-- No direct client access.

-- Campaign invitations:
-- No direct client access.

-- Contracts:
-- No direct client access.

-- Contract acceptances:
-- No direct client access.

-- Deliverables:
-- No direct client access.

-- Payment transactions:
-- No direct client access.

-- Financial ledger entries:
-- No direct client access.

-- Support tickets:
-- No direct client access.

-- Support messages:
-- No direct client access.

-- Audit logs:
-- No direct client access.

-- ============================================================
-- IMPORTANT SECURITY REQUIREMENTS
--
-- 1. Never put a Supabase service-role key in frontend code.
-- 2. Never expose database passwords in GitHub.
-- 3. Backend endpoints must authenticate every request.
-- 4. Backend must check resource ownership and permissions.
-- 5. Financial operations must be verified server-side.
-- 6. Payment webhooks must verify provider signatures.
-- 7. Admin privileges must never be granted by ordinary users.
-- 8. Test policies using separate advertiser, creator and
--    administrator accounts before production.
--
-- This file is an initial security baseline, not a complete
-- production security certification.
-- ============================================================
