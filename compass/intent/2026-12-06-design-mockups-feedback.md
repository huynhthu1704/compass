# Intent: Design mock-ups made by the portal, with feedback in the portal

Status: Approved (by the Product Owner, 2026-12-06, in chat: "approve, draft the requirements and ADR-030")
Requested: 2026-12-06 by the Product Owner, in chat

## Business need
"assess the alternative option for connecting figma into compass as it is now by using Claude design to generate
design directly from the requirement approved by PO/BA in the portal" — then: "can the portal make the mock up itself
in HTML and handoff to claude design after it" — and: "I want the user to be able to provide feedback directly in the
portal to edit the screen".

## What we want
Once the PO/BA approve a feature's requirements, the portal draws the screens itself as clickable HTML mock-ups in
the project's own look. The people reviewing the design (PO, BA, UX) comment on a screen in the portal, and the
Design agent revises that screen. The PO approves the design in the portal without anyone having to draw it in Figma
first. When a feature needs more visual polish, the mock-ups can be handed to Claude Design, and the canvas made there
becomes the design.

Proposed feature: **F-023 Design mock-ups and feedback**.

## Done when
- **Mock-ups:** when every requirement of a feature is approved, the Design agent drafts the text design as today and
  also one HTML mock-up per screen, in the project's design tokens (Compass: honey, light and dark). Each screen
  shows its REQ ids and its states (empty, loading, error, success where they apply).
- The mock-ups are saved in the repository as `compass/design/prototypes/F-xxx/SCR-n.html` and shown on the
  Design page, screen by screen, at desktop and phone width.
- **Safe preview:** a mock-up is shown in a locked-down frame. It cannot read the portal's data, keys or sign-in,
  and cannot load anything from the internet.
- **Feedback:** a reviewer can write a comment on a screen, or click a part of the mock-up to pin a comment to it.
  The Design agent revises only that screen, and only what the comment is about. A comment that needs a new or
  changed requirement is answered with that, and the screen is not changed.
- **Versions:** every revision is a new version of the screen. The reviewer sees the old and new versions side by
  side and can go back to an earlier one (as quote and ask does for proposals, REQ-053).
- **Approval:** any change sets the design back to Draft. The PO approves the design, and the approval records which
  version of each screen was approved. No code starts before that, as today.
- **Claude Design handoff (optional):** "Refine in Claude Design" copies a prompt with the feature, its REQ ids and
  the links to its mock-ups, to paste into Claude or Claude Code (`/design`). The canvas link
  (`https://claude.ai/artifact/…`) and its version can then be saved as the screen's design; from then on, that canvas
  is the design that is approved.
- **Figma stays optional:** a project can still link its Figma file and frames, as today (REQ-080 … REQ-082).
- Requirement issues get a screenshot of each approved screen without exporting from Figma (ADR-021).
- In the demo, and without an Anthropic key, the Design page shows sample mock-ups and sample revisions.
- Every agent run shows its input, output and cached tokens separately, so the cost of a design can be read from
  the run.

## Why
Today the Design agent writes the screens as text and a person draws them in Figma before the PO can see them, so
the design step waits for a designer and a Figma seat. Claude Design has no API the portal can call (assessment and
pilot in chat, 2026-12-06), but the portal can draw HTML mock-ups with the Claude API it already uses: about
$1–3 per typical feature for the first draft on Claude Opus 5.5, and about $0.10–0.30 per round of feedback
(estimates, to be checked with the token counts above).

## Constraints
- The portal stays a browser-only app (no server); the Anthropic key stays in the browser and must never be
  reachable from a mock-up.
- No new libraries unless the design says why. Honey tokens only, light and dark mode; phone and keyboard keep
  working.
- Who may comment and approve follows Team access (F-015): PO, BA and UX comment; the design gate stays with the
  roles that own it today.
- A generated screenshot needs a CI job, and `.github/workflows/` is a protected path: that part needs the
  `human-approved` label.
- Small pull requests (≤ 12 files): mock-ups, feedback and the Claude Design handoff ship as separate builds.
- Changes the rule that the design is drawn in Figma (AGENTS.md step 1b, `compass/design/README.md`, ADR-004,
  ADR-007, ADR-021): decided in ADR-030.

## Signal to watch
How many feedback rounds a feature's design takes before it is approved, and its cost in tokens. No target.

## Out of scope
- Editing a mock-up by dragging, resizing or typing on it (Claude Design's canvas does this).
- Starting Claude Design from the portal without a person (Claude Design has no API); a scheduled task on a Claude
  account that does it is a separate decision.
- Pushing mock-ups into Figma (possible later through the Figma MCP server).
- Removing Figma support, or redrawing the designs of features already approved.
- Turning a mock-up into the app's code; the Dev agent keeps building from the approved design.

## Requirements
Drafts, waiting for the Product Owner's approval (issues are opened once approved):
- REQ-130 — The Design agent drafts an HTML mock-up of each screen
- REQ-131 — The Design page shows the mock-ups in a safe preview
- REQ-132 — Every agent run shows its input, output and cached tokens
- REQ-133 — Comment on a screen, or pin a comment to a part of it
- REQ-134 — The Design agent revises only the screen that was commented
- REQ-135 — Screen versions: compare and go back
- REQ-136 — Approving a design records each screen's version
- REQ-137 — Screenshots of approved screens for requirement issues
- REQ-138 — Refine a design in Claude Design
- REQ-139 — A Claude Design canvas can be a screen's design
