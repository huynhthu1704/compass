# Plan: follow-ups from the reviews of builds 2 and 3b (F-015, build 4b of 4)

Feature: F-015 · Requirements: REQ-124, REQ-125, REQ-126, REQ-129 (no new requirement) · Test cases: TC-542, TC-543
Intent: compass/intent/2026-11-28-roles-permission-matrix.md · Design: compass/design/2026-12-06-roles-permission-matrix.md (SCR-12, SCR-14; ADR-029)

The nits the independent reviews of #178 (build 2) and #180 (build 3b) left open, and the release history read from
GitHub, moved here because build 3b was at the 12-file limit.

## Files
- src/team.ts — `ignoredReviews`, `ignoredText`, `CLOSED_HINT`; the two buttons take `closed`; records carry `at`
- src/reviewMerge.ts — `ReviewStatus.closed` and `.ignored`; approve and merge refuse a closed pull request
- src/components/RunView.tsx — a closed pull request shows "Closed" and no buttons; "N review comments ignored"; a
  released run does not call GitHub and shows "Merged · released in vX.Y.Z"
- src/firebase.ts — approval records keep their server time (`at`)
- src/releaseList.ts — `lastPublished` by the highest version; `releaseAction`; `notesToPublish`; `releaseHistory`;
  "Merged by" from the latest merge record
- src/release.ts — saving and publishing read the releases again; a deleted tag lists everything with a notice; history
- CLAUDE.md — the lesson from the repeated lost-update finding (src/github.ts's comment fix and 100 releases per page were
  dropped to stay within the 12-file limit)
- src/pages/Release.tsx — the history from GitHub with the Override badge; the deleted-tag notice; "not edited" is passed as null
- tests/team.test.mjs (TC-542), tests/release.test.mjs (TC-543)
- compass/spec.json — the TC-542 and TC-543 scenarios
- compass/plans/F-015-review-release-followups.md — this plan

## Steps
1. Code review and merge: the closed state and the ignored count in team.ts and reviewMerge.ts, then the run card.
2. Release: the record time, `lastPublished` by version, `releaseAction`, `notesToPublish`, `releaseHistory`; then
   release.ts and the page.
3. TC-542 and TC-543 tests and scenarios.
4. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, tsc, `npm run build`; the demo.

## Risks
- **"Merged by"** is the latest merge record. A record is written before the merge, so a refused attempt followed by a
  merge on GitHub still names the person whose attempt failed. That limit is stated in the code.
- **The history's "who released"** is the audit line at the end of the notes, written by the publisher's browser with
  the shared work token: a trace, not a guarantee (as REQ-042). Release reads the 20 most recent releases; older ones are not in the history.

## Proof
- `npm test` (TC-542, TC-543), check-spec, guardrails, tsc, build; the demo flow on Release and the run card
