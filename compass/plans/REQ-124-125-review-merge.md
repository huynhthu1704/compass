# Plan: REQ-124, REQ-125 Code review and merge by a developer (build 2 of 4)

Feature: F-015 · Requirements: REQ-124, REQ-125 (and the REQ-129 Override badge on runs) · Test cases: TC-536, TC-537, TC-538, TC-542 (new)
Intent: compass/intent/2026-11-28-roles-permission-matrix.md · Design: compass/design/2026-12-06-roles-permission-matrix.md (SCR-12; ADR-029)
Issues: #169 (REQ-122 AC1/AC2 for the review and merge buttons), #171, #172

## Files
- CLAUDE.md — lesson carried over from #177: say "Part of #N" until the build that meets every acceptance criterion
- src/team.ts — pure helpers: `independentReview` (latest "## Independent review" comment → approve, changes, missing or stale for the PR head), `ciState`, `codeReviewButton`, `mergeButton` (hint order: role, review, CI), `selfReviewed`, `approvalPath` (record, none or refuse, used by recordApproval)
- src/approvals.ts — `recordApproval` uses `approvalPath`, so the no-record path is tested without reading source text
- src/types.ts — `Run.review` (who, email, head SHA, Self-reviewed) and `Run.merged` (who, when, simulated)
- src/github.ts — `issueComments` (the PR's comments, for the independent review)
- src/reviewMerge.ts — `reviewStatus` (PR head, merged, CI, review verdict; from the run's scorecard in the demo and local projects), `approveCodeReview`, `mergeRun` (portal checks review + head + CI, records the merge approval, squash-merges, marks the requirements Done, commits the spec with the REQ-042 line; simulated in the demo and local projects)
- src/components/RunView.tsx — "Code review & merge" card on an approved coding run: the review verdict and comment, "Approve code review", "Merge" with their hints, Self-reviewed and Override badges; Override badge next to the run's status
- src/pages/Release.tsx — Merged and Self-reviewed badges on the changes waiting for a release
- src/ui.tsx — `SelfReviewedBadge`; `OverrideBadge` names the approver in its title (review nit on #177)
- tests/team.test.mjs — TC-536 (Self-reviewed half), TC-542 (helpers: verdict, CI, button hints, approvalPath); TC-534/TC-536 checks without source regexes
- compass/spec.json — REQ-124, REQ-125 In build; TC statuses once green
- compass/plans/REQ-124-125-review-merge.md — this plan

## Steps
1. Commit this plan; REQ-124, REQ-125 In build.
2. Pure helpers in team.ts and approvals.ts; tests.
3. reviewMerge.ts and github.ts; types.
4. RunView card and badges; Release badges; ui badges.
5. `npm test`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npm run build`; screenshots in the demo (Dev and QA picked).

## Risks
- **Release still merges until build 3:** REQ-126 turns Release into tag and notes only. Until then Release keeps merging the pull requests it is given (DM or PO), skipping those already merged here.
- **What is guarded where:** with sign-in on, Firestore refuses a review or merge record from someone without Dev (TC-533). The GitHub merge is a call with the shared work token that Firestore never sees: the portal checks the approved review, the unchanged head and green CI, and the REQ-042 line is the trace, not a guarantee. With sign-in off the picked roles are self-chosen; in the demo nothing leaves the browser.
- **Rules deploy order:** the Firestore rules from #177 (review and merge gates) must be deployed before this build writes those records, or Firestore refuses them as "Not allowed for your roles".
- **Self-reviewed on other devices:** runs live in this browser; the badge is stored on the run and computed from the Firebase approval emails. Release reading every merge from GitHub and Firebase is build 3 (REQ-126).
- **No review comment yet:** "Approve code review" waits ("Waiting for the independent review"); an APPROVE for an older commit does not count (REVIEW.md: an APPROVE covers only the reviewed commit).

## Proof
- `npm test`: TC-536 (Self-reviewed half), TC-542, TC-534 and TC-536 rewritten without source regexes
- Manual in the demo: QA sees both buttons disabled with "Needs the Dev role"; Dev approves the code review, then merges (simulated); requirements Done
- `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`, `npm run build`
