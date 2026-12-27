# Public Website Specification

Status: Owner-approved product boundary. LJM has a public website and a restricted staff console only. There is no authenticated member portal.

## Objective

The public website explains the organization, its purpose, activities, public notices and approved contact process. It must not expose private family/HOF records or financial data.

## Initial information architecture

- **Home** — concise introduction, purpose, key information and navigation.
- **About** — organization background, objectives and governance overview.
- **Activities / News** — approved public updates and events; no private family information.
- **Gallery** — explicitly approved public photographs only, with documented permission and removal process.
- **Contact** — verified public contact channels and controlled enquiry workflow. Official grievance email: ljmcommitte@gmail.com. Physical grievance drop-box: Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah. Grievance Officer: Secretary; do not publish private custodian or recovery details.
- **Privacy** — plain-language privacy notice, data categories, purposes, retention and contact.
- **Terms** — public website usage terms and acceptable-use rules.
- **Staff sign-in** — entry point for eligible privileged staff only. It must not reveal whether a username/account exists.

## Product surfaces and boundaries

1. **Public website** — anonymous, SEO-friendly content; no authentication required for approved public pages.
2. **Restricted staff console** — authenticated and server-authorized for Superuser, Admin, Treasurer and explicitly permissioned Operator accounts only.
3. **No member portal** — no family/member login, member self-service, public registration or authenticated family experience.

These surfaces may share a Nuxt application and design system, but public and staff layouts must have distinct route access policies, data-fetching rules and authorization tests. Hiding a menu item or protecting a route only in client middleware is not authorization; enforce access on the server for every protected operation.

## Quality requirements

- Responsive layouts and accessible navigation/forms.
- Semantic HTML, keyboard support, visible focus and adequate contrast.
- Page titles, descriptions, canonical URLs, sitemap, robots policy and social metadata where appropriate.
- Public content must be reviewed and approved before publication.
- No private family roster, HOF contact detail, dues ledger, payment receipt or administrative metric may be exposed publicly.
- Gallery media requires documented approval/permission and a removal process.
- Contact forms require server-side validation, abuse controls and a privacy notice.
- Use synthetic data in development and test environments.

## Initial route map

- /
- /about
- /activities
- /gallery
- /contact
- /privacy
- /terms
- /staff/login
- /staff/** — privileged staff console

There is no /portal route. Contact channels are owner-reported verified under M0-E04/E05 (2026-12-27); keep complaint content confidential and re-verify access/custody after any custodian succession. Public website contact publication still requires the separate content/privacy release gate.

## Acceptance criteria

- Public pages render without login and contain no private data.
- Staff routes reject unauthenticated and ineligible accounts.
- Server APIs independently enforce exact permissions and resource scope.
- SEO metadata and accessibility checks are included in CI.
- Public content, contact handling, gallery permission and privacy notice have named owners before production release.
