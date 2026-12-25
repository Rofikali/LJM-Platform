# Public Website Specification

Status: required product surface; scope to be refined during M0/M1.

## Objective

LJM includes a public-facing website in addition to the authenticated member portal and private administration dashboard. The public website explains the organization, its purpose, activities, membership/contact process, and governance information. It must not expose private member records or financial data.

## Initial information architecture

- **Home** — concise introduction, purpose, key information, and clear navigation to public pages.
- **About** — organization background, objectives, governance overview, and responsible contact.
- **Activities / News** — approved public updates and events; no private member information.
- **Gallery** — explicitly approved public photographs only, with consent and removal process.
- **Contact** — public contact channels and a controlled enquiry workflow.
- **Privacy** — plain-language privacy notice, data categories, purposes, retention, rights, and contact.
- **Terms** — site and portal usage terms, limitations, and acceptable-use rules.
- **Sign in** — entry point to the authenticated member portal; must not reveal whether a phone number or account exists.

## Product surfaces and boundaries

1. **Public website** — public, SEO-friendly content; no authentication required for approved public pages.
2. **Member portal** — authenticated and family-scoped; members see only records permitted by their role.
3. **Administration dashboard** — authenticated, privileged, server-authorized; all actions audited.

These surfaces may share a Nuxt application and design system, but must have distinct layouts, route access policies, data-fetching rules, and authorization tests. Hiding a menu item or protecting a route only in client middleware is not authorization; enforce access on the server for every protected operation.

## Quality requirements

- Responsive layouts and accessible navigation/forms.
- Semantic HTML, keyboard support, visible focus, and adequate contrast.
- Page titles, descriptions, canonical URLs, sitemap, robots policy, and social metadata where appropriate.
- Public content must be reviewed and approved before publication.
- No private member directory, family roster, dues ledger, payment receipt, phone number, or administrative metric may be exposed publicly.
- Gallery media requires documented approval/consent and a removal process.
- Contact forms require server-side validation, abuse controls, and a privacy notice.
- Use synthetic data in development and test environments.

## Initial route map

- `/` — Home
- `/about`
- `/activities`
- `/gallery`
- `/contact`
- `/privacy`
- `/terms`
- `/login`
- `/portal/**` — authenticated member area
- `/admin/**` — privileged administration area

Exact routes and content ownership remain subject to M0 governance decisions.

## Acceptance criteria

- Public pages render without login and contain no private data.
- Portal and admin routes reject unauthenticated requests.
- Server APIs independently enforce role and family scope.
- SEO metadata and accessibility checks are included in CI.
- Public content, contact handling, gallery consent, and privacy notice have named owners before production release.
