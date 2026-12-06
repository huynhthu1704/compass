# Plan: REQ-126 Release tags the merged changes and writes their notes, without merging (build 3b of 4)

Feature: F-015 · Requirements: REQ-126 (and REQ-124 AC3, REQ-125 AC5 on every device; REQ-129 on releases) · Test cases: TC-539 (manual), TC-543 (new, automated)
Intent: compass/intent/2026-11-28-roles-permission-matrix.md · Design: compass/design/2026-12-06-roles-permission-matrix.md (SCR-14; ADR-029)
Issues: #173 (REQ-126), #171 (REQ-124), #172 (REQ-125), #176 (REQ-129)

## Files
- src/releaseList.ts (new, pure) — `lastPublished`, `mergeInfo` (who merged, Self-reviewed from the Firebase records via the item "PR#<n>"), `releaseRows`, `mergedLabel`, `notMergedYet`, `canEditNotes` (DM, PO, Ops), `draftNotes`
- src/release.ts (new) — `loadRelease` (GitHub: merged since the last published release, open Compass PRs, the draft release; Firebase: approval records), `saveNotes` (GitHub draft release), `publishRelease` (release record, then tag and publish; never merges); demo and local projects simulated from this browser
- src/harness.ts — the old `release()` that squash-merged is removed (`nextVersion` stays)
- src/github.ts — releases with drafts, `createRelease` (draft), `updateRelease`, `closedPRs`
- src/reviewMerge.ts — review and merge records also name "PR#<n>"
- src/approvals.ts — `myRoles` / `useMyRoles` (team or picked roles, for the notes)
- src/pages/Release.tsx — the page of SCR-14: merged rows with Merged by / Merged in Compass / Merged on GitHub, Override and Self-reviewed; the "Not merged yet" notice; shared notes; "Release vX.Y.Z"; nothing to release; Pages unchanged (REQ-044 AC5)
- src/pages/Import.tsx — drafts are not imported as releases
- tests/release.test.mjs — TC-543
- compass/spec.json — REQ-126 In build; TC-543 added
- compass/plans/REQ-126-release.md — this plan

## Steps
1. Pure helpers and tests; github.ts; release.ts; reviewMerge items.
2. Release page; remove the old release(); Import drafts.
3. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npm run build`; demo screenshots.

## Risks
- **What is guarded where:** with sign-in on, Firestore refuses a release record without DM or PO (or the super admin). Tagging, publishing and the draft notes are GitHub calls with the shared work token, which Firestore never sees: the role checks are the portal's, the audit line at the end of the notes is the trace. With sign-in off the picked roles are self-chosen.
- **Sign-in off on a GitHub project:** the list is read from GitHub as with sign-in on; there are no Firebase records, so a row reads "Merged in Compass" when this browser merged it, else "Merged on GitHub", and no Self-reviewed badge.
- **Records before this build** (review and merge records from #178) name no "PR#<n>": those merges read "Merged on GitHub" (or "Merged in Compass" on the device that merged them).
- **A tag covers everything merged into the default branch:** the page lists all merged changes since the last release; there is no per-change selection, because a tag cannot leave one out.
- **Draft releases are visible only to people with push access on GitHub;** the shared work token has it.

## Proof
- `npm test`: TC-543 (both parts)
- Demo: QA can neither edit notes nor release; DM edits the notes and releases a change merged in build 2's flow; nothing to release afterwards
- Not possible here: a live project with Firebase (TC-539, manual)
