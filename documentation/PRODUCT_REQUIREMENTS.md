# PRODUCT REQUIREMENTS DOCUMENT

## 1. Product Purpose

Build a professional managed advertising and creator marketing platform connecting verified businesses with suitable influencers, content creators and UGC creators.

The platform will initially operate in Nigeria and be architected for future international expansion.

The company will manage campaigns from advertiser onboarding through creator selection, agreements, delivery, payment processing and reporting.

## 2. Business Principles

- Operate as a managed advertising service.
- Prioritise advertiser and creator trust.
- Verify businesses and creators appropriately.
- Make fees, payment conditions and contractual obligations transparent.
- Do not promise guaranteed views, followers, leads or sales.
- Maintain records of campaign activities and financial transactions.
- Do not operate an unlicensed wallet or escrow service.

## 3. User Roles

### 3.1 Public visitors
- View the company website.
- Read service descriptions and policies.
- Contact the company.
- Register as an advertiser or creator.

### 3.2 Advertisers
- Register and manage a business account.
- Submit business verification information.
- Create advertising campaign requests.
- Describe products, target audiences and deliverables.
- Submit campaign budgets.
- Review quotations.
- Approve campaign agreements.
- Make payments through supported providers.
- Review creators and campaign progress.
- Approve or request revisions to deliverables.
- Access campaign reports.
- Contact customer support.

### 3.3 Creators and influencers
- Register and manage profiles.
- Submit identity and verification information where required.
- Add social media accounts and portfolio examples.
- Describe content categories, languages and locations.
- Set availability and proposed rates.
- Receive campaign invitations.
- Review campaign requirements and compensation.
- Accept or decline individual campaign agreements.
- Submit advertising content.
- Respond to revision requests.
- Submit publication evidence.
- View payment and campaign histories.
- Contact customer support.

### 3.4 Administrators
- Review advertiser and creator applications.
- Verify accounts.
- Review campaign requests.
- Prepare and approve quotations according to permissions.
- Recommend and select creators.
- Manage invitations and campaign progress.
- Review content submissions.
- Monitor financial records.
- Manage disputes and support tickets.
- View reports and audit records.
- Manage authorised staff permissions.

### 3.5 Support staff
- Access assigned customer support tickets.
- Communicate with customers.
- Record internal support notes.
- Escalate payment, contract and security issues.
- Never access or modify financial records without explicit permission.

## 4. Public Website

The first release should include:

- Home page.
- About the company.
- How the service works.
- Advertiser services.
- Creator registration information.
- Pricing and service fees.
- Frequently asked questions.
- Contact page.
- Help centre.
- Privacy policy.
- Terms of service.
- Campaign and payment policies.
- Login and registration.

## 5. Account Management and Security

- Secure registration and login.
- Secure password hashing.
- Account recovery.
- Email verification.
- Session management.
- Role-based permissions.
- Resource-level access control.
- Administrator multi-factor authentication.
- Login rate limiting.
- Account suspension and recovery procedures.
- Security and administrator audit logs.

Every protected operation must verify the user's permissions on the backend.

## 6. Advertiser and Company Verification

Collect only information needed for the intended verification process.

Support:
- Individual advertiser profiles where permitted.
- Business profiles.
- Company registration information where applicable.
- Authorised representative information.
- Verification status.
- Verification review history.
- Requests for additional information.

Unverified businesses must not automatically receive unrestricted campaign privileges.

## 7. Creator Management

Creator profiles should support:
- Display name and profile information.
- Country and city.
- Languages.
- Content categories.
- Social media platforms.
- Public profile links.
- Portfolio and sample content.
- Audience information supplied by the creator.
- Verification status.
- Availability.
- Proposed rates.
- Campaign history.
- Performance records where evidence is available.

Do not invent social media analytics or claim access to private platform data without authorised integrations.

## 8. Campaign Management

An advertiser submits a campaign containing:
- Campaign title and description.
- Advertised product or service.
- Target audience.
- Location and language requirements.
- Preferred social media platforms.
- Required creator count.
- Deliverables.
- Publication requirements.
- Campaign deadline.
- Proposed budget.
- Usage rights.
- Other campaign conditions.

Administrators review campaign requests before approval.

Campaign status should support:
- Draft.
- Submitted.
- Under review.
- Changes requested.
- Quotation prepared.
- Awaiting advertiser approval.
- Awaiting payment.
- Payment verified.
- Creator selection.
- Creator invitations.
- Production.
- Content review.
- Publication.
- Completion.
- Cancellation.
- Refund review.
- Dispute.

Individual creator participation must have its own independent status.

## 9. Creator Matching and Invitations

Recommend creators using:
- Location.
- Language.
- Content category.
- Audience suitability.
- Availability.
- Advertiser requirements.
- Proposed compensation.
- Historical performance where verified.

Administrators review recommendations before final selection.

Creators must be able to accept or decline each individual invitation.

## 10. Digital Campaign Agreements

Each agreement must specify:
- Parties and campaign identification.
- Deliverables.
- Compensation and currency.
- Deadlines.
- Publication requirements.
- Revision limits.
- Usage rights and ownership.
- Sponsored-content disclosure obligations.
- Payment milestones.
- Cancellation conditions.
- Dispute procedures.

Preserve the exact agreement version accepted by each party, together with acceptance timestamps and relevant records.

Changes to accepted terms require appropriate agreement from the affected parties.

Legal professionals must review the contract templates before commercial launch.

## 11. Content Submission and Approval

Creators can submit:
- Images.
- Videos.
- Text content.
- Publication links.
- Delivery evidence.

The system must support:
- Submission history.
- Review status.
- Revision requests.
- Approval records.
- Publication evidence.
- Deadline tracking.

Uploaded files must be protected and validated.

## 12. Payments and Financial Records

Use supported payment providers and arrangements that are legally permitted.

The platform must support:
- Advertiser payment records.
- Server-side payment verification.
- Payment-provider references.
- Payment reconciliation.
- Agreed company fees.
- Creator compensation records.
- Refund records.
- Payout requests and statuses.
- Failed payment investigation.
- Transaction history.
- Financial audit records.

Never mark a payment as successful based only on a screenshot or unverified client request.

Do not implement an internal stored-value wallet or unlicensed escrow arrangement.

Do not process real customer money during development testing.

## 13. Human Customer Support

Phase 1 support is operated by human staff.

Required features:
- Help centre.
- Customer support tickets.
- Ticket categories.
- Ticket priorities.
- Ticket assignment.
- Customer and staff messages.
- Internal notes.
- Ticket history.
- Escalation procedures.
- Resolution records.

The architecture may support an optional future AI integration, but no active AI functionality is included in Phase 1.

## 14. Notifications

Support appropriate notifications for:
- Registration and account verification.
- Campaign submission.
- Campaign approval.
- Quotations.
- Payments.
- Creator invitations.
- Contract acceptance.
- Deadlines.
- Content review.
- Revision requests.
- Publication.
- Payout status.
- Support ticket updates.

## 15. Reporting and Administration

Provide authorised administrators with:
- Active campaigns.
- Completed campaigns.
- Campaign budgets.
- Company revenue records.
- Creator compensation obligations.
- Payment and payout statuses.
- Refunds and disputes.
- Creator participation.
- Outstanding support tickets.
- Audit history.

Reports must distinguish verified information from estimates.

## 16. Security Requirements

Use a secure-by-design approach.

Required controls include:
- Least-privilege access.
- Strong authentication.
- Backend authorization checks.
- Input validation.
- Secure session management.
- Protection against common web and API attacks.
- Rate limiting.
- Secure file handling.
- Payment webhook verification.
- Idempotent payment processing.
- Audit logging.
- Secret management.
- Database backups.
- Recovery testing.
- Dependency security checks.
- Security testing before launch.

Use OWASP ASVS and relevant OWASP API security guidance as review references.

No system can be guaranteed completely immune to attacks.

## 17. Privacy and Legal Readiness

Review applicable Nigerian privacy, advertising, company, consumer protection and payment regulations before launch.

International expansion requires additional country-specific reviews.

Collect only necessary personal information and establish retention, access, deletion and incident-response procedures.

## 18. International Expansion Readiness

Design for:
- Multiple countries.
- Multiple currencies.
- Country-specific payment providers.
- Time zones.
- Language preferences.
- Country-specific contracts and policies.
- Local tax and regulatory requirements.

Nigeria is the initial operating market. International payment and legal integrations will be added after separate validation.

## 19. Phase 1 Exclusions

Do not build these as active Phase 1 features:
- AI customer-care agents.
- AI creator matching.
- AI campaign generation.
- Native Android or iOS applications.
- Unlicensed escrow or wallet services.
- Complex international payment operations.
- Unnecessary microservices.

## 20. Quality and Testing

Every module must have appropriate tests.

Testing must include:
- Successful workflows.
- Invalid input.
- Unauthorised access attempts.
- Cross-account access attempts.
- Failed payments.
- Duplicate payment notifications.
- Creator rejection and cancellation.
- Advertiser cancellation.
- Failed uploads.
- Disputes.
- Recovery and backup procedures.

Do not mark a feature complete until its expected behaviour has been tested.

## 21. Development Priority

1. Architecture and project structure.
2. Database design.
3. Authentication and permissions.
4. Advertiser and creator profiles.
5. Verification.
6. Campaign management.
7. Creator invitations and matching.
8. Digital agreements.
9. Content management.
10. Financial ledger and payment-provider integration.
11. Human customer support.
12. Notifications and reporting.
13. Security review.
14. Deployment and controlled pilot.

## 22. Definition of a Successful First Release

A controlled Nigerian pilot should demonstrate that:

- A business can register and be verified.
- A creator can register and complete a profile.
- An advertiser can submit a campaign.
- An administrator can review and approve it.
- A quotation can be approved.
- Payment can be verified through a supported provider.
- Creators can be invited and accept or decline.
- Accepted agreements are recorded.
- Content can be submitted and reviewed.
- Approved work can be documented.
- Creator payments can be reconciled and processed through an approved arrangement.
- Customers can obtain human support.
- Administrators can investigate problems using reliable records.

The system must pass security and operational reviews before public commercial launch.
