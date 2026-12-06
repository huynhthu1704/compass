# Design: One roles and permission matrix (code review, merge, release, demo roles, actions)

Status: Approved (by the Product Owner, 2026-12-06, in chat: "approve the design")
Revised: 2026-12-06 after the independent review of #168 (GitHub Pages stays with super admins; Release reads from GitHub and Firebase), approved by the Product Owner in chat
Requirements: REQ-122, REQ-123, REQ-124, REQ-125, REQ-126, REQ-127, REQ-128, REQ-129
Intent: [compass/intent/2026-11-28-roles-permission-matrix.md](../intent/2026-11-28-roles-permission-matrix.md) · decision ADR-029
Design tool: [Figma · F-015 section](https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=98-704) (screens SCR-12 … SCR-15, below SCR-11)

## Approach
The new screens extend the approved F-015 design (SCR-4 "Gates follow my roles") and reuse its sidebar, gate cards,
"F-015 / Button" (Primary, Disabled), "F-015 / Role chip", the green "Approved" badge and the notice card, all bound to
the honey colour variables (Lexend headings, Be Vietnam Pro body). Every step a person may take is a gate card: a
title and status on the left, and on the right either an enabled honey button with "Your <role> role can …", or a grey
disabled button with the reason ("Needs the Dev role", "Needs an approved code review", "The independent review asks
for changes"). Two new badges sit next to "Approved"/"Merged": **Self-reviewed** (honey accent) and **Override** (info
blue). The same cards and hints are used on real projects and in the demo; only the role source changes.

## Screens
### SCR-12 · Desktop · Code review and merge — REQ-122, REQ-124, REQ-125, REQ-129
- Purpose: a Dev follows a feature from build to merge; the gate list now has Build → Code review → Merge → Release.
- Elements: "Signed in as dev@example.com · Dev"; gate cards Intent, Requirements, Design, Test cases (approved),
  Build ("Started by dev@example.com (Dev)"), Code review (independent review verdict and scorecard, button "Approve
  code review"), Merge (button "Merge"; "the merge goes live on GitHub Pages"), Release ("Release v1.3.0", DM or PO);
  "Override" badge on a design approved by a super admin without UX or PO; "Self-reviewed" badge next to "Merged".
- States: review says CHANGES NEEDED → "Approve code review" disabled with "The independent review asks for changes" ·
  review not approved → "Merge" disabled with "Needs an approved code review" · CI running or red → "Waiting for green
  CI" · no Dev role → "Needs the Dev role" · the Dev who started the build approves → hint says it will be marked
  Self-reviewed, badge shown after · demo or sign-in off → no Self-reviewed badge; merge simulated in the demo.
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=415-102

### SCR-13 · Desktop · Demo: gates follow the picked roles — REQ-123
- Purpose: in the demo (and with sign-in off) the picked roles decide the buttons, exactly as on a real team.
- Elements: honey demo banner with "Leave demo"; "Signed in as you@example.com · Demo roles: QA"; sidebar "Demo roles:
  QA ▾"; eight gate cards, only "Approve test cases" enabled ("Your QA demo role can approve test cases."), the others
  disabled with their "Needs the <role> role" hint; blue notice "Change your demo roles to see another role".
- States: a role ticked or unticked in the sidebar → the cards switch at once, no reload · nothing written to Firebase or
  GitHub · approvedBy keeps today's value; only the design approval names the picked role that owns it (REQ-121 AC4).
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=417-105

### SCR-14 · Desktop · Release: merged changes only — REQ-126, REQ-124, REQ-128
- Purpose: a DM or PO releases what is already merged: version tag and release notes, no merging.
- Elements: "Release" with "next v1.3.0"; one card per merged change (feature, REQ ids, "Merged PR #42 · live since …",
  "Merged by …" or "Merged on GitHub", Self-reviewed badge where it applies); "Release notes · draft" with "Edit notes"
  (DM, PO, Ops); "Release v1.3.0" ("Tags v1.3.0 on GitHub and publishes the release notes. Nothing is merged here.");
  "Live site": "Ask a super admin to switch on GitHub Pages" (only super admins get "Enable GitHub Pages", REQ-044 AC5);
  blue notice naming the open pull requests not merged yet.
- Data: merged pull requests since the last tag come from GitHub, the draft notes are a GitHub draft release, and
  "Merged by" / Self-reviewed come from the Firebase approval records, so every person and device sees the same page.
- States: Ops → can edit notes, release button "Needs the DM or PO role" · nothing merged since the last release →
  "Nothing to release yet — merge a reviewed pull request first", release disabled · merged directly on GitHub →
  "Merged on GitHub", no badge · demo or local project → simulated from this browser's data, as today.
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=420-102

### SCR-15 · Desktop · Feature and project actions follow roles — REQ-127, REQ-128
- Purpose: a person with BA and UX sees which feature and project actions their roles allow.
- Elements: action cards "+ New feature" (PO, BA), "Archive feature" (PO, DM), "Delete feature" (PO, Admin; the typed
  confirmation of REQ-016 stays), "Design files · Project settings" ("Save links", PO, UX, Admin, super admin); blue notice: these are limited in the portal, the commits carry "Made in Compass by …" (REQ-042).
- States: on the real pages the buttons sit where they are today (Feature board header, feature page header, Project
  settings card, Release page header) and show the same disabled hint · super admin → all enabled · design links for
  other roles → read-only.
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=420-333

## Notes
- **Phone (390 px):** gate and action cards stack the button under the text, full width, and the hint stays under the
  button; badges wrap onto their own line. Same pattern as the approved phone screens SCR-5 and SCR-6.
- **Accessibility:** a disabled button keeps its hint as `aria-describedby` (as in SCR-4), so a screen reader says why;
  badges are text, not colour only ("Self-reviewed", "Override").
- **Where the rule is enforced:** gate approval records (including the new code review and merge records) are refused by
  the Firestore rules; the GitHub merge itself and the feature actions are calls made with the shared work token, which
  Firestore never sees, so the portal checks the conditions and disables the buttons, and the REQ-042 line and the
  "Merged on GitHub" label are the trace, not a guarantee (ADR-029).
- The approved F-015 design (`compass/design/F-015.md`) is unchanged; these screens extend it.
