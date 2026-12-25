# ADR-0007: Default arrears policy and optional penalty mode

- Status: Accepted for default policy; optional penalty mode requires separate approval
- Date: 2026-12-25
- Decision authority: Explicit owner approval in project conversation

## Context

LJM needs deterministic handling for monthly family contribution obligations that remain unpaid after their due date. The product should not silently introduce interest, late fees, or penalties.

## Decision

The default policy is **carry forward indefinitely until paid or formally waived, with no interest or penalty**.

The product may offer an optional alternative policy mode for penalties. This option is disabled by default and must not be enabled by implication, deployment configuration drift, or a software update. It can be enabled only after a separate explicit owner decision and a fully specified policy has passed applicable legal review.

Before penalty mode can be implemented or activated, the owner must approve:
- the lawful basis and applicability;
- calculation basis and formula (flat fee, percentage, or other);
- rate/amount, cap, grace period and rounding;
- prospective effective date (no silent retroactive penalties);
- notice and member communication;
- exemptions, hardship waivers and write-off authority;
- permissions, audit events, reporting and correction process.

No penalty value or formula may be guessed by engineering. Historical obligations and balances must not be rewritten merely because the policy setting changes.

Formal waiver/write-off must be an explicit authorized action with amount, reason, actor, timestamp and audit history. Detailed approval authority remains an M0 governance item.

## Consequences

- The default configuration is arrearsPolicy = carry_forward_no_penalty.
- An optional penalty_enabled mode may be represented in settings, but remains unavailable/inactive until its separate approval and specification are complete.
- In default mode, outstanding obligations remain visible indefinitely until settled or formally waived.
- No interest, compounding, late fee or penalty is accrued in default mode.
- Reports distinguish original obligation, payment, reversal, waiver/write-off, optional penalty, unallocated credit and remaining outstanding balance.
- Unit and property tests must verify that default mode never produces a penalty and that policy changes are not retroactive.
