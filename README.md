# Managed Advertising and Creator Platform

## Project Overview

This project is the development of a professional managed advertising platform connecting businesses, advertisers, influencers, content creators and UGC creators.

The platform will initially serve Nigeria, with an architecture designed to support future expansion into Africa and international markets.

## Business Model

The platform manages the advertising relationship from campaign creation through creator selection, agreements, content delivery, approval, payment processing and reporting.

The platform is a managed service, not an unrestricted advertising directory.

## Main User Categories

- Advertisers and businesses
- Influencers and content creators
- UGC creators
- Agencies and business partners
- Platform administrators
- Customer support staff

## Core Platform Modules

1. Public website and registration
2. Authentication and account security
3. Advertiser profiles and dashboards
4. Creator profiles and portfolios
5. Company and creator verification
6. Campaign creation and management
7. Creator matching and invitations
8. Digital campaign agreements
9. Content submission and approval
10. Payment records and financial reconciliation
11. Creator payout management
12. Human-operated customer support
13. Notifications and reporting
14. Administration and audit records

## Phase 1 AI Decision

Active AI functionality is excluded from the first release.

The architecture may support optional AI integrations in a future phase. Initial customer support and business operations will be handled by authorised human staff.

## Security Principles

- Secure authentication and session management
- Role-based and resource-level access control
- Least-privilege permissions
- Secure password hashing
- Server-side payment verification
- Protected file uploads
- Audit logging
- Data minimisation and privacy protection
- Encrypted backups and recovery testing
- Security testing before public launch

No system is assumed to be completely immune to attacks.

## Initial Technology Direction

- Frontend: React, Vite and TypeScript
- Backend: Python and FastAPI
- Database: PostgreSQL
- Managed infrastructure: selected services subject to security review
- Source control: GitHub

Final technology and hosting decisions will be documented before implementation.

## Development Principles

- Build complete, integrated functionality.
- Avoid unnecessary complexity.
- Use one organised codebase.
- Maintain development documentation.
- Test features before marking them complete.
- Never expose credentials or private keys in source code.
- Do not process real customer payments before financial and security testing.
- Prepare for international expansion without prematurely implementing every country's services.

## Project Status

Built: registration, login, a basic account dashboard and login protection.

Not built yet: profiles, admin dashboard, campaigns, agreements, payments and support.

See `documentation/ROADMAP.md`. Changes go to a branch and are merged after checks pass.

## Development Journal

All important architectural decisions, completed tasks, changed files, test results, unresolved issues and next actions will be recorded in the project documentation.
