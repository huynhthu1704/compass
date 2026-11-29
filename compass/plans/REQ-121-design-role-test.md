# Plan: REQ-121 A behaviour test for the design-approval role

Feature: F-015 · Requirements: REQ-121 (AC4) · Test cases: TC-527
Intent: compass/intent/2026-11-28-several-roles.md · Design: compass/design/F-015.md (no screen change)

## Files
- src/team.ts — `designRole(roles)` moves here from src/pages/Design.tsx, next to `approvalBy`, so node:test can run it (team.ts is pure)
- src/pages/Design.tsx — imports `designRole` from team.ts; no behaviour change
- tests/designLinks.test.mjs — TC-527 checks what `designRole` returns instead of matching its source text (review nit on #142)
- compass/spec.json — TC-527 lists the cases

## Steps
1. Move the function unchanged; update the import.
2. Replace the source regex with assertions: BA+UX → UX, PO+QA → PO, PO+UX → UX, BA+QA → BA, none → PO.
3. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npx tsc -b`, `npm run build`.

## Risks
- Changing who the approval names by accident → the function body is moved as is, and the new assertions pin today's results; the page still calls it with `pickedRoles(settings)` (TC-527 keeps that check).

## Proof
- `npm test` TC-527 (five result cases)
