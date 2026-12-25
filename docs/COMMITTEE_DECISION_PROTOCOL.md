# Committee decision and approval protocol

Status: Proposed recordkeeping and software-control baseline. The owner confirmed that Committee-required decisions must occur through Committee meetings or group discussions, not through undocumented individual instructions. Numeric quorum, voting thresholds, notice rules and exact governing procedures remain unspecified.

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

## 7. Numeric governance rules remain open

The platform must not invent:
- minimum attendance/quorum;
- voting majority or tie-break procedure;
- notice period;
- whether electronic group discussion is valid for every decision class;
- eligibility to vote, recusal or conflict rules;
- minute approval procedure.

Before enforcing these, the organization must formally record its governing rules and obtain legal/organizational review as appropriate.

## 8. Privacy and integrity

Store minutes and attendance evidence in restricted storage. Public repository records only the policy and schema, not actual confidential Committee records. Record access to decision evidence. Preserve immutable audit history and prevent an individual administrator from editing a Committee decision without a correction record and authorized process.
