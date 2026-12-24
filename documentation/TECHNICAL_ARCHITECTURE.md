# TECHNICAL ARCHITECTURE

## 1. Architecture Objective

Build a secure, maintainable and expandable managed advertising and creator marketplace.

The initial operating market is Nigeria. The system must be designed so that additional countries, currencies, payment providers and languages can be introduced without redesigning the entire application.

## 2. Architectural Style

Use a modular monolith for Phase 1.

The application will initially have one frontend, one backend application and one primary relational database.

Business modules must have clear boundaries. Avoid unnecessary microservices, distributed infrastructure and duplicated business logic.

## 3. Technology Decisions

### Frontend
- React
- TypeScript
- Vite
- Responsive design for mobile and desktop
- Accessible user interfaces
- API-based communication with the backend

### Backend
- Python
- FastAPI
- Pydantic validation
- Structured application modules
- Server-side business logic
- Centralised authorization
- Versioned REST API

### Database
- PostgreSQL
- Relational data model
- Foreign-key constraints
- Database migrations
- Appropriate indexes
- Transactional financial records
- Backups and recovery procedures

### Authentication
Use a suitable managed authentication provider, subject to a security and commercial review.

The backend must verify authentication tokens and enforce permissions.

Never trust user identity or role information supplied only by the frontend.

### File Storage
Use private object storage for:
- Creator portfolios where access is restricted.
- Campaign content submissions.
- Contract documents.
- Verification documents where necessary.

Use temporary authorised access links when files need to be shared.

### Source Control
GitHub private repository.

Repository:
absadik/creator-marketplace-platform

## 4. Application Structure

The frontend and backend will be organised separately.

Proposed structure:

frontend/
  src/
    app/
    components/
    layouts/
    pages/
    features/
      authentication/
      advertisers/
      creators/
      campaigns/
      contracts/
      payments/
      support/
      administration/
    services/
    hooks/
    types/
    styles/

backend/
  app/
    main.py
    core/
    api/
      v1/
    modules/
      authentication/
      users/
      advertisers/
      creators/
      verification/
      campaigns/
      matching/
      invitations/
      contracts/
      content/
      payments/
      ledger/
      payouts/
      support/
      notifications/
      reporting/
      administration/
      audit/
    database/
    models/
    schemas/
    services/
    tests/

database/
  migrations/
  seeds/

documentation/
  README references and project documentation

tests/
  integration/
  security/
  end_to_end/

The exact structure may be refined during implementation. Do not create empty files simply to imitate this diagram.

## 5. Application Communication

The frontend communicates with the backend using HTTPS REST APIs.

The backend:
- Authenticates requests.
- Checks permissions.
- Validates input.
- Applies business rules.
- Reads and writes database records.
- Communicates with approved external providers.
- Records important operations.

The frontend must never contain private database credentials, payment secrets or authentication service administrative keys.

## 6. Core Business Modules

### Authentication and identity
Registration, login, account recovery, sessions and account security.

### Advertisers
Business profiles, verification and advertiser dashboard.

### Creators
Creator profiles, portfolio, social links, availability and verification.

### Campaigns
Campaign creation, review, quotation, approval and progress tracking.

### Matching and invitations
Creator recommendations, administrator selection and invitations.

### Contracts
Agreement generation, version history, acceptance and timestamps.

### Content
Secure uploads, review, revisions, approval and publication evidence.

### Payments and ledger
Payment verification, reconciliation, fees, refunds, creator obligations and payout records.

### Support
Human-operated support tickets, assignment, messaging and escalation.

### Notifications
In-platform and email notifications.

### Administration
Staff roles, permissions, verification, campaign oversight and business reporting.

### Audit
Protected records of important user, staff, financial and security actions.

## 7. Authentication and Authorization

Use least-privilege access.

Every protected backend operation must check:
1. Whether the user is authenticated.
2. Whether the account is active.
3. Whether the user has the required permission.
4. Whether the requested resource belongs to or is accessible by that user.
5. Whether the operation is permitted in the resource's current state.

Frontend button visibility is not an authorization control.

Support separate roles for advertisers, creators, support staff, campaign managers, finance staff and administrators.

Sensitive administrative actions require stronger controls and audit records.

## 8. Database Design Principles

Use relational tables and explicit relationships.

Important entity groups include:
- Users and authentication identities.
- Roles and permissions.
- Advertiser organizations and memberships.
- Creator profiles and social accounts.
- Verification applications.
- Campaigns and quotations.
- Campaign participants and invitations.
- Contracts and agreement versions.
- Content submissions and evidence.
- Payment transactions.
- Financial ledger entries.
- Refunds and payouts.
- Support tickets and messages.
- Notifications.
- Audit events.

Use appropriate unique constraints, foreign keys and transaction boundaries.

Never store card security codes or raw payment credentials.

## 9. Financial Architecture

The platform will integrate an appropriately authorised payment provider.

Payment processing must be performed through backend-controlled integrations.

Required safeguards:
- Server-side payment verification.
- Signed webhook verification.
- Amount and currency verification.
- Unique payment references.
- Idempotency for repeated requests.
- Duplicate webhook protection.
- Transaction reconciliation.
- Refund records.
- Payout status tracking.
- Financial audit history.

The internal ledger records financial obligations and transactions. It is not an independently operated wallet or escrow service.

Provider capabilities, business eligibility and applicable regulations must be confirmed before implementation.

## 10. Security Architecture

Follow secure development practices informed by OWASP ASVS and OWASP API Security guidance.

Implement:
- Password security through the authentication provider.
- Secure session handling.
- Multi-factor authentication for administrators.
- Rate limiting.
- Input validation.
- Output encoding.
- Protection against SQL injection.
- Protection against cross-site scripting.
- Cross-origin request restrictions.
- Secure file validation.
- Private storage.
- Backend authorization.
- Secret management.
- Security event logging.
- Dependency updates.
- Database backups.
- Recovery testing.

No system can be guaranteed completely immune to attack.

## 11. Human Customer Support

Phase 1 uses human support staff.

The support module includes:
- Tickets.
- Categories.
- Priority.
- Assignment.
- Messages.
- Internal notes.
- Status tracking.
- Escalation.
- Resolution records.

The architecture may later expose a controlled integration interface for optional AI services. No active AI functionality is part of Phase 1.

## 12. International Expansion

Avoid hardcoding Nigeria-specific assumptions throughout the application.

Use:
- Country codes.
- Currency codes.
- Explicit monetary amounts and currency.
- UTC timestamps stored consistently.
- Localised display formats.
- Configurable country-specific policies.
- Provider-specific payment integrations.

Do not implement international payments or tax rules until the relevant country has been reviewed.

## 13. Deployment Architecture

Initial deployment will use:
- Frontend hosting.
- Backend hosting.
- Managed PostgreSQL.
- Private file storage.
- HTTPS.
- Environment-specific configuration.
- Centralised error monitoring.
- Automated backups.

Development, testing and production environments must be separated.

Production secrets must never be committed to GitHub.

## 14. Testing Strategy

### Unit tests
Test individual business rules and services.

### Integration tests
Test backend modules and database interactions.

### API security tests
Test authentication, permissions, validation and access restrictions.

### End-to-end tests
Test complete advertiser-to-creator campaign workflows.

### Financial tests
Test failed payments, duplicate webhooks, refunds, reconciliation and failed payouts.

### Recovery tests
Test backups and restoration procedures.

Do not mark a feature complete without appropriate test evidence.

## 15. Future Integrations

The architecture should allow optional future integration of:
- AI customer assistance.
- AI business reporting.
- Social media analytics providers.
- Additional payment providers.
- Additional communication services.

These integrations are not active Phase 1 features.

## 16. Architecture Decisions Requiring Confirmation

Before implementation, confirm:
- Development environment and available computer.
- Authentication provider and account configuration.
- Database and storage provider configuration.
- Payment-provider eligibility and capabilities.
- Hosting and domain arrangements.
- Legal and contractual requirements.

## 17. Implementation Order

1. Repository and development environment.
2. Backend and frontend foundations.
3. Database configuration and migrations.
4. Authentication and permissions.
5. Advertiser and creator profiles.
6. Verification.
7. Campaign management.
8. Creator invitations and agreements.
9. Content submission and review.
10. Financial ledger.
11. Payment-provider integration.
12. Human support.
13. Notifications and reporting.
14. Security and end-to-end testing.
15. Controlled deployment.

## 18. Architecture Status

Document created as the proposed technical architecture.

Implementation has not yet started.

Any material change to the architecture must be documented and reflected in the development journal.
