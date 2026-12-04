# Plan: REQ-111, REQ-112 Version number and What's new

Feature: F-022 · Requirements: REQ-111, REQ-112 · Test cases: TC-511, TC-512
Intent: compass/intent/2026-11-28-version-history.md · Design: compass/design/2026-11-28-version-history.md (Figma section 309-1134)

## Files
- package.json, package-lock.json — `version` 0.0.0 → 1.0.0 (the first release; no dependency change)
- vite.config.ts — `define: { __APP_VERSION__ }` from package.json's version (as Bee There does)
- src/releases.ts — the release history (newest first, v1.0.0 dated 2026-11-28) and pure helpers: `versionLabel`,
  `releaseDays` (group by day, newest first), `isCurrent`, `hasUnseenRelease` / `markReleaseSeen` (browser storage,
  every access in try/catch); types-only imports so Node runs it in tests
- src/components/WhatsNew.tsx — the What's new dialog (SCR-2): "Version you're using", days, version tag chip,
  "Current" chip, entries; focus on Close, Escape / Close / click on the backdrop closes, focus trap like the
  Delete feature dialog
- src/components/Sidebar.tsx — the version line (SCR-1, SCR-3) under the account card: a button "v1.0.0" + honey dot
  while unseen; opens What's new and returns focus to the line when it closes
- src/index.css — `.version-line` (centred, Body/Small, text-tertiary, dot), `.whats-new*` styles reusing `.dialog`,
  `.dialog-backdrop` and the honey tokens; phone rule keeps the dialog within the screen
- tests/releases.test.mjs — TC-511, TC-512
- compass/spec.json, compass/requirements.md, compass/tests.md — REQ-111/112 In build, TC-511/512 Pass

## Steps
1. Commit this plan.
2. Add `src/releases.ts` and its tests (TC-511, TC-512) — history checks against package.json.
3. Bump the version, wire `__APP_VERSION__` in vite.config.ts.
4. Add the version line to the sidebar footer and the What's new dialog; styles from the approved design.
5. `npm test`, `npm run build`, `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`;
   screenshots of the sidebar (light, dark, phone) and the dialog with Playwright against `vite preview`.
6. Set REQ-111/112 In build and TC-511/512 Pass, regenerate the views.

## Risks
- Browser storage blocked (private window) → the helpers catch every error: no dot and no crash.
- Release notes forgotten on the next version bump → TC-512 fails when package.json's version has no entry.
- The sidebar footer gets taller on short phone screens → one 24 px line, inside the existing scrolling menu.
- `__APP_VERSION__` missing in a test or tool that does not run Vite → the sidebar reads it through `typeof` with a
  fallback to the newest release.

## Proof
- `npm test`: TC-511 (label "v1.0.0", no build number; rendered centred in the footer in every sign-in state; phone
  CSS rule), TC-512 (history order, package.json entry, first release, grouping by day, Current, seen dot incl. blocked
  storage, dialog close paths and focus return in the source).
- `npm run build` passes (TypeScript + Vite).
- Screenshots of SCR-1 (light/dark), SCR-2 and SCR-3 compared with the approved Figma frames, attached to the PR.
