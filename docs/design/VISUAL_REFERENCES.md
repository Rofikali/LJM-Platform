# LJM Visual Design References

Status: initial visual direction; implementation has not started.

## Reference inputs

The following user-provided screenshots are the accepted visual references for the first design pass:

1. **Individual member portal** — screenshot file supplied in the conversation as `Screenshot (427).webp`. It shows a member-facing payments-and-dues view, including pending instalments, due states, payment actions, and member navigation.
2. **Administration dashboard** — screenshot file supplied in the conversation as `Screenshot (426).webp`. It shows an administrative overview with member totals, payment summaries, region/district filters, activity history, and operational job status.

These descriptions record visible UI concepts only. They do not authorize copying the source websites' branding, assets, text, or proprietary implementation. LJM must use its own identity, content, and accessible components.

## Design direction

- Treat the member portal and administration dashboard as separate role-specific experiences.
- Use a consistent LJM design system: typography, spacing, color tokens, buttons, forms, tables, status indicators, responsive navigation, and accessible focus states.
- Keep financial status legible and unambiguous: due, partially paid, paid, overdue, reversed, and unallocated credit must not rely on color alone.
- Member views must expose only the authenticated member's authorized family and payment information.
- Administrative summaries must be backed by server-authorized aggregates; never trust client-supplied family or role identifiers.
- Design mobile-first and test keyboard navigation, contrast, empty states, loading states, and error states.
- Use synthetic/demo data in screenshots, fixtures, and documentation. Never commit real member or payment data.

## Asset handling

The screenshots are reference inputs, not production assets. Their original binary files have not yet been committed to this repository. When the reference set is finalized, add approved files under `docs/design/references/` with descriptive names and update this document. Do not hotlink the originating websites.

## Pending reference

The user mentioned a third image, but only two image files were present in the current upload set. Add the third after it is supplied and classify its intended product area before implementation.
