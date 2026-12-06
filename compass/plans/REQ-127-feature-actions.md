# Plan: REQ-127 Creating, archiving and deleting a feature follow the roles (build 4a of 4)

Feature: F-015 · Requirements: REQ-127 (and REQ-044 AC5, unchanged) · Test cases: TC-540, TC-541 (manual)
Intent: compass/intent/2026-11-28-roles-permission-matrix.md · Design: compass/design/2026-12-06-roles-permission-matrix.md (SCR-15; ADR-029)
Issues: REQ-127's issue

Build 4 is split in two to stay within the 12-file limit: 4a (this plan) is REQ-127 and the three nits left from build 3a
(#179); 4b is the follow-ups from the reviews of builds 2 and 3b (#178, #180) and the release history read from GitHub.

## Files
- src/team.ts — `FEATURE_ACTION_ROLES` (new: PO, BA · archive: PO, DM · delete: PO, Admin), `featureActionHint`,
  `featureActionCheck` (team roles and the super admin with sign-in on, picked roles in the demo and with sign-in off,
  open on a local project while signed in, as the gates)
- src/approvals.ts — `featureActionState`, `useFeatureAction`
- src/pages/Overview.tsx — "+ New feature" disabled with "Needs the PO or BA role"; `createFeature` refuses too
- src/pages/Feature.tsx — "Archive feature" / "Unarchive" ("Needs the PO or DM role") and "Delete feature" ("Needs the PO or Admin role")
- src/components/DeleteFeatureDialog.tsx — the typed confirmation stays; Delete also needs the role
- tests/featureActions.test.mjs — TC-540
- Build 3a nits: tests/designLinks.test.mjs (two test titles), src/pages/Design.tsx (a comment)
- compass/spec.json — REQ-127 In build; TC-540 Pass
- compass/plans/REQ-127-feature-actions.md — this plan

## Steps
1. The pure check and its test (TC-540).
2. The three buttons and the delete dialog.
3. The 3a nits.
4. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npm run build`; demo
   screenshots (BA: add only; DM: archive only; PO: all).

## Risks
- **Where it is enforced:** these actions are commits to compass/spec.json made with the shared work token (ADR-016),
  which the Firestore rules never see. The portal disables the buttons and the commit keeps the REQ-042 line
  "Made in Compass by <email> (<role>)" (github.ts adds it to every commit); that line is the trace, not a guarantee.
  Anyone with GitHub write access can still edit the file. With sign-in off the picked roles are self-chosen.
- **Admin** is a team role: it cannot be picked, so in the demo only the PO deletes.
- **Super admin** passes with sign-in on (team source), as for the gates; picked roles never carry it.

## Proof
- `npm test`: TC-540 (the rule table for every role, team and picked; the super admin; local projects; the pages use it)
- Demo: BA picked → "+ New feature" on, archive and delete off with their hints; DM → archive on; PO → all on
