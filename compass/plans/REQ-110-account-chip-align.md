# Plan: REQ-110 Centre the text in the account card's role chips

Feature: F-013 · Requirements: REQ-110 · Test cases: TC-510 (extended)
Intent: compass/intent/2026-11-28-sidebar-account-menu.md · Design: compass/design/2026-11-28-account-menu.md

## Files
- src/sidebar.ts — new `accountChipClass(chip)` returns `account-chip tone-<tone>`.
- src/components/Sidebar.tsx — chips use `accountChipClass` instead of the bare tone name.
- src/index.css — chip colours come from the shared `.tone-*` classes; the duplicate `.account-chip.<tone>` colour rules are gone (the demo chip keeps its border); chips centre their text with `inline-flex` + `align-items: center`, and the chip row centres its items.
- src/components/WhatsNew.tsx — the "Current" chip uses `tone-success` (it used the bare `success` class, whose chip rule this change removes; found by the #165 review after main gained What's new).
- tests/sidebar.test.mjs — TC-510 checks that every `account-chip` in `src/**/*.tsx` has a colour class, and that any CSS rule outside `.account-chip` (also inside `@media`) that matches a chip class sets only `background` / `color`.
- tests/releases.test.mjs — expects `tone-success` on the What's new "Current" chip.
- compass/spec.json — TC-510's Gherkin names the two new checks.

## Steps
1. Root cause: the "Super admin" chip carried class `brand`, which also matched the logo rules `.brand` (display: flex, 18px bold) and `.sidebar .brand` (extra top/bottom padding), so its text sat lower than the "Admin" chip's.
2. Use the shared `tone-*` colour classes, which set colours only.
3. Drop the default background/colour from `.account-chip`: it comes after `.tone-*` with the same specificity and would override the tone. Every chip has a tone (`tone-neutral` is the same grey).
4. Centre chip text explicitly so a chip's height change never shifts the label.

## Risks
- A future rule on `.tone-*` could add layout to the chips again — TC-510 now fails if any non-chip rule matching a chip class sets more than colour.
- A chip without a colour class renders transparent — TC-510 now fails for any `account-chip` in `src/` without a `tone-*` or `whats-new-tag` class.

## Proof
- `npm test` (TC-510 fails with the old bare tone class: `".brand" changes more than colour on the brand chip`), `node compass/check-spec.mjs`, `node compass/check-guardrails.mjs origin/main`.
- Headless Chromium render of the account card with Super admin, Admin, Google and Demo chips: correct colours, every label vertically centred.
