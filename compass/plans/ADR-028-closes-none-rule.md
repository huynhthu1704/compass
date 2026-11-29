# Plan: ADR-028 a follow-up with no issue writes "Closes: none — <who asked, where>"

Feature: none (framework process) · Requirements: none · Test cases: TC-004 (no drift, extended)
Intent: Product Owner in chat on 2026-11-29 (quoted in ADR-028) · Design: none: docs and templates, no UI

## Why
Every PR must write `Closes #<issue>` (AGENTS.md step 5, REVIEW.md pass 4), but follow-ups the Product Owner asks for
in chat or in a review have no issue. huynhthu1704/compass#76 and huynhthu1704/compass#147 merged without one, and each
reviewer had to decide again whether that was allowed.

## Files
- AGENTS.md — step 5 allows `Closes: none — <who asked, where>` for such a follow-up
- src/framework.ts — the same step 5 in the installed AGENTS.md, and a hint under `Closes #` in the installed PR template
- .github/pull_request_template.md — the same hint
- compass/REVIEW.md, src/framework/REVIEW.md — pass 4 accepts the `Closes: none` line (TC-004 keeps the copies identical)
- compass/spec.json — ADR-028; TC-004 gherkin extended (a process rule has no requirement, so no new TC, as in ADR-021)
- tests/closesRule.test.mjs — the TC-004 check for the rule

## Steps
1. Commit this plan.
2. Change the rule in every copy, add ADR-028 and extend TC-004.
3. Run `npm test`, `npm run build`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`.

## Risks
- The exception could be used to skip issues for real work. Every copy states the limit (no new requirement, no bug
  fix) and REVIEW.md makes a missing issue for those an important finding; the line names who asked and where.
- The repo's AGENTS.md and the one the portal installs could drift; the TC-004 check in tests/closesRule.test.mjs fails if they differ.

## Proof
- `npm test` incl. TC-004 (tests/noDrift.test.mjs and tests/closesRule.test.mjs).
