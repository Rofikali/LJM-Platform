# Data model

Status: Domain contract proposal; schemas and migrations are implemented in M2.

## Separation
Family = contribution unit. Person = human profile. User = login identity. FamilyAccess = authorization link. Never equate a login account with a family.

## Entities
- Family: id, familyCode, familyName, primaryContactPersonId, contactPhone?, address?, status, createdAt/By, updatedAt/By.
- Person: id, familyId, fullName, relationshipToPrimaryContact, phone?, mediaAssetId?, isPrimaryContact, status, timestamps and actors.
- User: id, personId?, username, verified email/phone?, passwordHash, status, createdAt, updatedAt.
- FamilyAccess: id, userId, familyId, accessProfile, status, grantedBy/At, revokedBy/At.
- ContributionPolicy: id, amountPaise, currency INR, effectiveFrom month, effectiveTo?, approvedBy/At, reason.
- Obligation: id, familyId, year, month 1–12, expectedAmountPaise, policyId, createdAt/By; unique familyId+year+month.
- Payment: id, familyId, obligationId, amountPaise>0, method, externalReference?, receiptNumber, paidAt, recordedAt/By, status confirmed|reversed, idempotencyKey.
- PaymentReversal/Adjustment: id, paymentId, amountPaise, reason, approvedBy, occurredAt; original payment remains.
- Receipt: id, unique receiptNumber, paymentId, issuedAt/By, status issued|void, voidReason/By/At.
- Session: id, userId, tokenHash, createdAt, expiresAt, revokedAt?, lastSeenAt.
- AuditEvent: id, actor, action, entity type/id, occurredAt, requestId, reason?, allowlisted before/after.
- MediaAsset: id, owner type/id, privateStorageKey, contentType, byteSize, checksum, uploadedAt/By.

## Money and time
Use integer paise: ₹100 = 10,000 paise. Persist UTC ISO-8601 timestamps. Store obligation year/month explicitly; do not infer period from server timezone.

## Derived balances
received = confirmed payments − valid reversals. outstanding = expected − received. Status: UNPAID (zero), PARTIAL (between zero and expected), PAID (equal), OVERPAID (greater). Excess is unallocated credit until explicitly allocated.

## Lifecycle
Archive families with financial history. Reverse payments rather than deleting. Retention/anonymization must follow approved policy.
