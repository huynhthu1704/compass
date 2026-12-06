# Plan: REQ-128 The PO and UX also set the design links (build 3a of 4)

Feature: F-015 · Requirements: REQ-128 (and REQ-080 AC2/AC4 as revised by ADR-029) · Test cases: TC-502, TC-540 (design-link half), TC-541 (design-link half)
Intent: compass/intent/2026-11-28-roles-permission-matrix.md · Design: compass/design/2026-12-06-roles-permission-matrix.md (SCR-15; ADR-029)
Issues: #175 (REQ-128)

Build 3 was split in two to stay within the 12-file limit: 3a (this plan) is REQ-128 and the superseded "only the
admin edits the design links" text; 3b is REQ-126 (Release from GitHub and Firebase, the Override badge on releases).

## Files
- src/designLinks.ts — `isDesignAdmin`: sign-in on → the project's Admin, PO or UX, or the super admin; sign-in off and
  the demo → PO or UX picked, or the super admin; `DESIGN_LINKS_HINT` = "Needs the PO, UX or Admin role"
- src/pages/ProjectSettings.tsx, src/components/DesignFilesPanel.tsx — the read-only hint becomes `DESIGN_LINKS_HINT`
- tests/designLinks.test.mjs — TC-502 follows REQ-080 AC2/AC4 as revised; TC-540 design-link half
- compass/design/2026-11-27-project-design-files.md — marked "Changed by ADR-029 (REQ-128)": who edits, and the new hint
- compass/spec.json — REQ-128 In build; ADR-015 "Changed by ADR-029"; TC-502 statuses once green
- compass/plans/REQ-128-design-links.md — this plan

## Steps
1. Commit this plan; REQ-128 In build.
2. designLinks.ts, the two screens, the tests.
3. The superseded text: the design file and ADR-015.
4. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npm run build`; screenshots (UX picked edits, BA read-only).

## Risks
- **Where it is enforced:** the design links live in compass/spec.json in the repository. The role check is the portal's only;
  anyone with GitHub write access can still change the file (ADR-015, unchanged). With sign-in off the picked roles are self-chosen.
- **REQ-128 AC2 (GitHub Pages stays with super admins)** is today's behaviour (REQ-044 AC5); nothing changes here, its check moves with Release in 3b.

## Proof
- `npm test`: TC-502 (revised), TC-540 design-link half
- Screens in the demo: UX picked → edit fields; BA picked → links read-only with "Needs the PO, UX or Admin role"
