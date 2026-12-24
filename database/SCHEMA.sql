-- ============================================================
-- CREATOR MARKETPLACE PLATFORM
-- Initial PostgreSQL Database Schema
-- Version: 1.0
-- ============================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Automatically update updated_at timestamps.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- ============================================================
-- 1. USER PROFILES
-- Supabase Auth manages passwords and authentication.
-- Never store passwords in this table.
-- ============================================================

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    country_code CHAR(2) NOT NULL DEFAULT 'NG',
    account_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (account_status IN ('pending', 'active', 'suspended', 'closed')),
    platform_role TEXT NOT NULL DEFAULT 'user'
        CHECK (platform_role IN ('user', 'support', 'admin', 'super_admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. ORGANIZATIONS / ADVERTISERS
-- ============================================================

CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    legal_name TEXT,
    organization_type TEXT NOT NULL DEFAULT 'business'
        CHECK (organization_type IN ('business', 'agency', 'nonprofit', 'other')),
    registration_number TEXT,
    country_code CHAR(2) NOT NULL DEFAULT 'NG',
    website_url TEXT,
    verification_status TEXT NOT NULL DEFAULT 'unverified'
        CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')),
    created_by UUID NOT NULL REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.organization_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    member_role TEXT NOT NULL DEFAULT 'member'
        CHECK (member_role IN ('owner', 'manager', 'member')),
    membership_status TEXT NOT NULL DEFAULT 'active'
        CHECK (membership_status IN ('invited', 'active', 'suspended', 'removed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organization_id, user_id)
);

-- ============================================================
-- 3. CREATOR PROFILES
-- ============================================================

CREATE TABLE public.creator_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL,
    biography TEXT,
    country_code CHAR(2) NOT NULL DEFAULT 'NG',
    city TEXT,
    primary_language TEXT,
    creator_type TEXT NOT NULL DEFAULT 'creator'
        CHECK (creator_type IN ('influencer', 'creator', 'ugc_creator', 'agency')),
    verification_status TEXT NOT NULL DEFAULT 'unverified'
        CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')),
    profile_status TEXT NOT NULL DEFAULT 'draft'
        CHECK (profile_status IN ('draft', 'active', 'paused', 'suspended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.creator_social_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID NOT NULL REFERENCES public.creator_profiles(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    account_handle TEXT NOT NULL,
    account_url TEXT,
    audience_size BIGINT CHECK (audience_size >= 0),
    verification_status TEXT NOT NULL DEFAULT 'unverified'
        CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (creator_id, platform, account_handle)
);

-- ============================================================
-- 4. CAMPAIGNS
-- ============================================================

CREATE TABLE public.campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    campaign_objective TEXT,
    target_country CHAR(2) NOT NULL DEFAULT 'NG',
    currency CHAR(3) NOT NULL DEFAULT 'NGN',
    proposed_budget NUMERIC(14,2) CHECK (proposed_budget >= 0),
    approved_budget NUMERIC(14,2) CHECK (approved_budget >= 0),
    platform_fee NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (platform_fee >= 0),
    campaign_status TEXT NOT NULL DEFAULT 'submitted'
        CHECK (campaign_status IN (
            'draft', 'submitted', 'under_review', 'quoted',
            'awaiting_approval', 'awaiting_payment', 'funded',
            'recruiting', 'in_progress', 'under_review_delivery',
            'completed', 'cancelled', 'disputed'
        )),
    start_date DATE,
    end_date DATE,
    created_by UUID NOT NULL REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

-- ============================================================
-- 5. CAMPAIGN CREATOR INVITATIONS
-- ============================================================

CREATE TABLE public.campaign_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    creator_id UUID NOT NULL REFERENCES public.creator_profiles(id),
    offered_amount NUMERIC(14,2) CHECK (offered_amount >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'NGN',
    invitation_status TEXT NOT NULL DEFAULT 'invited'
        CHECK (invitation_status IN (
            'invited', 'accepted', 'declined', 'withdrawn', 'expired'
        )),
    invited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    responded_at TIMESTAMPTZ,
    UNIQUE (campaign_id, creator_id)
);

-- ============================================================
-- 6. CONTRACTS AND ACCEPTANCE RECORDS
-- Preserve contract versions and acceptance evidence.
-- ============================================================

CREATE TABLE public.contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id),
    creator_id UUID REFERENCES public.creator_profiles(id),
    contract_version INTEGER NOT NULL DEFAULT 1 CHECK (contract_version > 0),
    contract_title TEXT NOT NULL,
    contract_content TEXT NOT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'NGN',
    agreed_amount NUMERIC(14,2) NOT NULL CHECK (agreed_amount >= 0),
    contract_status TEXT NOT NULL DEFAULT 'draft'
        CHECK (contract_status IN ('draft', 'issued', 'partially_signed', 'accepted', 'cancelled')),
    created_by UUID NOT NULL REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (campaign_id, creator_id, contract_version)
);

CREATE TABLE public.contract_acceptances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contract_id UUID NOT NULL REFERENCES public.contracts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id),
    acceptance_status TEXT NOT NULL
        CHECK (acceptance_status IN ('accepted', 'rejected')),
    accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    contract_content_hash TEXT NOT NULL,
    UNIQUE (contract_id, user_id)
);

-- ============================================================
-- 7. CONTENT DELIVERABLES
-- ============================================================

CREATE TABLE public.deliverables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id),
    creator_id UUID NOT NULL REFERENCES public.creator_profiles(id),
    contract_id UUID REFERENCES public.contracts(id),
    description TEXT NOT NULL,
    submission_url TEXT,
    evidence_url TEXT,
    deliverable_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (deliverable_status IN (
            'pending', 'submitted', 'under_review', 'revision_requested',
            'approved', 'rejected'
        )),
    revision_notes TEXT,
    submitted_at TIMESTAMPTZ,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 8. PAYMENT TRANSACTIONS
-- These records do not create a wallet or escrow.
-- Payments must be verified through the payment provider.
-- ============================================================

CREATE TABLE public.payment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES public.campaigns(id),
    organization_id UUID REFERENCES public.organizations(id),
    transaction_type TEXT NOT NULL
        CHECK (transaction_type IN (
            'advertiser_payment', 'creator_payout',
            'platform_fee', 'refund', 'provider_fee', 'adjustment'
        )),
    provider_name TEXT NOT NULL,
    provider_reference TEXT UNIQUE,
    currency CHAR(3) NOT NULL DEFAULT 'NGN',
    amount NUMERIC(14,2) NOT NULL CHECK (amount >= 0),
    transaction_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (transaction_status IN (
            'pending', 'processing', 'successful',
            'failed', 'reversed', 'refunded'
        )),
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Append-only financial event records.
CREATE TABLE public.financial_ledger_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL REFERENCES public.payment_transactions(id),
    entry_type TEXT NOT NULL,
    currency CHAR(3) NOT NULL,
    amount NUMERIC(14,2) NOT NULL CHECK (amount >= 0),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 9. CUSTOMER SUPPORT
-- ============================================================

CREATE TABLE public.support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id),
    subject TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'general',
    priority TEXT NOT NULL DEFAULT 'normal'
        CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    ticket_status TEXT NOT NULL DEFAULT 'open'
        CHECK (ticket_status IN ('open', 'assigned', 'in_progress', 'waiting', 'resolved', 'closed')),
    assigned_to UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.support_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID NOT NULL REFERENCES public.support_tickets(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id),
    message TEXT NOT NULL,
    is_internal_note BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 10. SECURITY AUDIT LOG
-- Record important actions. Do not store passwords or secrets.
-- ============================================================

CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID REFERENCES public.profiles(id),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID,
    details JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 11. INDEXES
-- ============================================================

CREATE INDEX idx_organization_members_user
    ON public.organization_members(user_id);

CREATE INDEX idx_creator_social_accounts_creator
    ON public.creator_social_accounts(creator_id);

CREATE INDEX idx_campaigns_organization
    ON public.campaigns(organization_id);

CREATE INDEX idx_campaigns_status
    ON public.campaigns(campaign_status);

CREATE INDEX idx_invitations_creator
    ON public.campaign_invitations(creator_id);

CREATE INDEX idx_invitations_campaign
    ON public.campaign_invitations(campaign_id);

CREATE INDEX idx_contracts_campaign
    ON public.contracts(campaign_id);

CREATE INDEX idx_deliverables_campaign
    ON public.deliverables(campaign_id);

CREATE INDEX idx_payments_campaign
    ON public.payment_transactions(campaign_id);

CREATE INDEX idx_ledger_transaction
    ON public.financial_ledger_entries(transaction_id);

CREATE INDEX idx_support_tickets_user
    ON public.support_tickets(user_id);

CREATE INDEX idx_support_tickets_status
    ON public.support_tickets(ticket_status);

CREATE INDEX idx_audit_logs_actor
    ON public.audit_logs(actor_id);

CREATE INDEX idx_audit_logs_entity
    ON public.audit_logs(entity_type, entity_id);

-- ============================================================
-- 12. UPDATED_AT TRIGGERS
-- ============================================================

CREATE TRIGGER profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER organizations_updated_at
BEFORE UPDATE ON public.organizations
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER creator_profiles_updated_at
BEFORE UPDATE ON public.creator_profiles
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER campaigns_updated_at
BEFORE UPDATE ON public.campaigns
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER deliverables_updated_at
BEFORE UPDATE ON public.deliverables
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER payment_transactions_updated_at
BEFORE UPDATE ON public.payment_transactions
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER support_tickets_updated_at
BEFORE UPDATE ON public.support_tickets
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- END OF INITIAL SCHEMA
-- IMPORTANT: Row-level security policies and permissions
-- must be implemented and tested before using real user data.
-- ============================================================
