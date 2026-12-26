# Committee decision and approval protocol

Status: Proposed recordkeeping baseline; not formally adopted. The owner-supplied draft dated 2026-12-26 proposes 7-day regular notice, 24-hour emergency notice, strict-majority quorum, simple-majority voting, President tie-break and minutes within 48 hours. See `M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md` Section 4. These values remain proposals until the Committee ratifies them and the official membership denominator, voting denominator, recusal and tie edge cases are resolved.

## 1. Purpose

Define how the platform records evidence that an action requiring Committee authority has been discussed and decided. This document does not create or replace the organization's constitution, bylaws, applicable law or valid Committee procedure.

## 2. Accepted decision channels

A Committee-reserved decision must originate from one of:
- a Committee meeting; or
- a documented Committee group discussion recognized by the organization.

An informal one-to-one instruction, private message from one office-holder, or undocumented verbal statement is not Committee approval.

## 3. Decision record fields

- Decision ID and decision category.
- Meeting/group-discussion type.
- Date/time and medium/location.
- Agenda item and purpose.
- Participants/attendance evidence and roles.
- Notice/reference if applicable.
- Proposal text and alternatives considered.
- Outcome: approved, rejected, deferred or withdrawn.
- Votes/abstentions/dissent if the organization records them.
- Quorum/voting validation result only when formal rules and evidence exist.
- Conditions, limits and effective date.
- Minutes or evidence reference, stored in restricted organizational storage.
- Person recording the decision and date recorded.
- Related expense, rate change, policy or system action IDs.
- Correction/supersession history.

Do not publish confidential minutes or personal details in this public repository.

## 4. Software gate

For a Committee-reserved action, require:
1. authenticated eligible staff account;
2. exact technical permission;
3. resource scope;
4. decision record in approved state;
5. decision category and scope match;
6. effective date reached and no superseding/revocation;
7. evidence reference present;
8. audit record linking decision and executed action.

If any required evidence is missing, block execution and show the missing requirement. Do not infer a quorum or voting threshold.

## 5. Decision lifecycle

`DRAFT → RECORDED → VERIFIED → EFFECTIVE → SUPERSEDED`

Possible terminal states: `REJECTED`, `WITHDRAWN`, `EXPIRED`. Corrections create a new version or linked correction record; never silently rewrite a past decision.

## 6. Matters likely to require Committee reservation

This list is a proposed starter for formal review, not a final statement of the organization's bylaws:
- contribution-rate changes;
- annual budget approval and material budget changes;
- unbudgeted or exceptional expenses;
- expense thresholds/categories reserved by policy;
- new payment methods or financial accounts;
- material privacy/publication policy changes;
- retention/deletion policy changes;
- appointment/delegation changes where governing rules reserve them;
- other matters explicitly reserved by the constitution, bylaws or Committee resolution.

## 7. Proposed numeric rules — not yet operative

The new draft proposes: regular notice of at least 7 days; emergency notice of at least 24 hours; quorum of at least 50% + 1 of total Executive Committee membership; simple majority greater than 50% of those present; President tie-break; minutes within 48 hours; confirmation/signature at the next meeting. These values must not be enforced until ratified. The Committee must also resolve the official membership denominator, rounding, abstentions/recusals, President absence/conflict, remote attendance evidence and minute corrections.

## 8. Numeric governance rules remain open

The platform must not invent:
- minimum attendance/quorum;
- voting majority or tie-break procedure;
- notice period;
- whether electronic group discussion is valid for every decision class;
- eligibility to vote, recusal or conflict rules;
- minute approval procedure.

Before enforcing these, the organization must formally record its governing rules and obtain legal/organizational review as appropriate.

## 9. Adoption boundary

The owner has approved proceeding with this protocol as the proposed platform baseline. Before production enforcement, the Whole Committee must formally confirm the governing procedure, including quorum, voting, notice, electronic group-discussion validity, attendance, conflicts/recusal and minutes approval. Until then, the platform may validate that a decision record and evidence reference exist, but must not claim that an unverified record satisfies legal or constitutional quorum/voting requirements.

## 10. Privacy and integrity

Store minutes and attendance evidence in restricted storage. Public repository records only the policy and schema, not actual confidential Committee records. Record access to decision evidence. Preserve immutable audit history and prevent an individual administrator from editing a Committee decision without a correction record and authorized process.


## 11. Ratification evidence

A draft rule becomes operative only after a valid Committee resolution is recorded with the policy version, notice, membership denominator, attendance, quorum calculation, motion, votes, recusals, outcome, effective date and restricted evidence reference. Do not infer adoption from this public draft or from an individual office-holder's approval.
