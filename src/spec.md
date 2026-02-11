# Specification

## Summary
**Goal:** Add a required loan disbursement date to Interest Income loans, show an interest-based collection reminder schedule, and introduce a new CASHFLOW module that summarizes realized per-bookie pay/collect totals from finalized matches.

**Planned changes:**
- Update the Interest Income loan form to include a required “Loan Disbursement Date *” field; persist, display, and allow editing of the saved date per loan.
- On the Interest Income page, compute and display a “Reminders / Collection Schedule” per loan using principal, interest rate, tenure, tenure unit, and disbursement date; format amounts in INR (₹) and dates in readable English format, and prompt if disbursement date is missing for older data.
- Extend WaveData schema and import/export to include the loan disbursement date and a new top-level collection for CASHFLOW records; add backwards-compatible loading/migration for existing localStorage data.
- Add a new Module 4 navigation item and route/page labeled “CASHFLOW” that lists match-level realized summaries for matches with a declared winner and marks matches without a winner as not finalized.
- In CASHFLOW, compute and display per-bookie realized pay/collect totals per finalized match and an “Overall by Bookie” aggregate across all finalized matches, updating when match winners are set/cleared/changed.

**User-visible outcome:** Users can record a loan disbursement date, see an on-screen interest collection schedule with due dates and amounts, and use a new CASHFLOW page to review realized per-bookie pay/collect amounts per finalized match and overall totals across finalized matches.
