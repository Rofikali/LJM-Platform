# Financial period close and reconciliation SOP

**Status:** Proposed accounting operating procedure; not active.  
**Scope:** Cash and UPI contribution/expense records, reconciliation, period review and evidence.  
**Gate:** No live financial processing is authorized by this document.

## 1. Objectives

Establish a repeatable close process that detects incomplete postings, duplicate entries, unsupported expenses, unallocated receipts, approval failures and differences between the cash book, UPI evidence and ledger. The SOP does not determine statutory accounting treatment; a qualified Indian CA must review the final accounting policy and record categories.

## 2. Accounting invariants

- Family is the contribution unit; obligation is generated for the joining month onward under the approved contribution policy.
- Store money as integer paise. Never use binary floating-point for financial amounts.
- Cash and UPI only. Never collect PINs, OTPs, passwords or banking credentials.
- Do not treat a submitted UPI screenshot alone as conclusive settlement evidence where status is disputed.
- Posted payments and receipts are preserved; corrections use linked, separately approved append-only reversal/adjustment records.
- Unpaid balances carry forward under the approved policy; no interest or penalty by default.
- Contribution-rate changes are prospective and preserve historical policy snapshots.
- Expense approval follows the ratified tiered matrix, budget limits, anti-splitting and conflict-of-interest rules.
- Reconciliation does not itself authorize a payment, refund, waiver, write-off or expense.

## 3. Suggested close cadence

The Treasurer/records custodian prepares a monthly close package after the final day of the month. The Secretary or another explicitly designated independent reviewer checks the package. A Committee may set a different cadence through a recorded decision. The dates below are operational targets, not statutory deadlines.

1. **Freeze the period for review:** identify the date/time boundary and record any late-arriving evidence separately.
2. **Completeness:** compare sequential receipt/voucher references, cash handover records, UPI references, expense submissions and ledger entries. Explain gaps.
3. **Contributions:** reconcile each recorded receipt to family, obligation allocation, method, date, amount and confirmation status. Identify duplicate, unallocated, partial and overpaid amounts.
4. **Cash:** count physical cash with two authorized people where practicable; compare opening balance + receipts − disbursements to closing count. Record signed count evidence privately.
5. **UPI:** compare each recorded transaction to the organization-controlled statement/export or verified transaction record. Record unmatched, pending, reversed and duplicate references separately.
6. **Expenses:** verify category, total related commitment, annual budget, required approvers, countersign/verification, conflict declaration, bill/voucher and execution evidence.
7. **Adjustments:** ensure every correction references the original record, has a reason, evidence and separate authorized approval. No silent overwrite.
8. **Control totals:** compare sub-ledger totals, cash book, UPI totals, receipt sequence and general ledger/report totals. Document every variance.
9. **Review and sign-off:** reviewer records findings, exceptions, remediation owner and completion date. Unresolved material differences remain open; do not force-balance.
10. **Lock the close package:** preserve a read-only period snapshot and evidence index under the approved records policy. No retention expiry or deletion is authorized by this SOP.

## 4. Exception register

Each exception should contain:
- exception ID and period;
- affected record IDs (not private names in public reports);
- exception type: missing evidence, unmatched cash, unmatched UPI, duplicate, approval defect, allocation defect, arithmetic/control-total variance, suspected fraud or late posting;
- amount in integer paise where applicable;
- discovery date, preparer and reviewer;
- explanation and evidence reference;
- risk/severity and whether the period close is blocked;
- owner, due date, disposition and independent verification.

Never conceal an exception by changing the original transaction, backdating approval or creating a fabricated voucher.

## 5. Period close report

The restricted report should show opening/closing cash, cash receipts/disbursements, UPI receipts/disbursements, contribution obligations/collections/outstanding, expenses by approved category, reversals/refunds, unallocated credits, receipt/voucher gaps, exceptions and reviewer sign-off. Public reports must use approved aggregates only and must not disclose family-level status, donor lists or identifiable transaction details.

## 6. Roles and separation

Treasurer may prepare records, record contributions/expenses, reconcile and exercise only the ratified Category A approval authority. Other expense approvals follow the adopted matrix. The independent reviewer must not simply approve their own preparation. A person must not approve their own reversal. System Admin status does not confer financial authority.

## 7. Close acceptance checklist

- [ ] Period boundary and late-posting treatment documented.
- [ ] Receipt/voucher sequence gaps explained.
- [ ] Cash count and cash-book movement reconciled.
- [ ] UPI transactions matched to authoritative evidence.
- [ ] Contribution allocation and outstanding totals recalculated.
- [ ] Expense approval tiers, budget and conflicts checked.
- [ ] Reversals/refunds linked and separately approved.
- [ ] Control totals agree or variances remain explicitly open.
- [ ] Exceptions assigned and independently reviewed.
- [ ] Restricted close package preserved with evidence index.

## 8. Professional review and implementation gate

A qualified CA must review the accounting basis, financial-year treatment, ledger categories, supporting-document requirements, audit trail and retention schedule before operational adoption. The application must not mark a period closed until required reconciliations and approvals are satisfied. M0 remains OPEN; this document does not authorize production books, payment execution or statutory filing.
