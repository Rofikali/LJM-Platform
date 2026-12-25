# ADR-0005: Joining-month contribution commencement

- Status: Accepted
- Date: 2026-12-25
- Decision authority: LJM owner, explicit approval in project conversation

## Context

LJM uses a January–December contribution cycle and a baseline contribution of ₹100 per family per applicable month. A family may join after the start of a calendar year. The system must not silently create retroactive obligations for months before that family joined.

## Decision

A family's contribution obligation begins in its joining calendar month. Earlier months in that calendar year are not charged.

Example: a family joining in July has obligations beginning in July. January through June are not back-billed.

This rule determines when obligations begin. It does not waive valid obligations arising from July onward, nor does it decide the separate policy for arrears, waivers, write-offs, or hardship adjustments.

## Consequences

- Persist a clear family membership/joining effective date.
- Obligation generation must be idempotent and must not create pre-joining monthly obligations.
- Historical obligations must not be silently rewritten if a family record's joining date is later corrected; corrections require an audited administrative workflow.
- Test boundary cases for joining in January, mid-year, and December, including leap years (calendar-month logic, not day-count proration).
- The policy is not a daily prorated contribution. The full ₹100 applies for the joining month unless LJM later approves a prospective policy change.
