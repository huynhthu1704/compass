# Plan: REQ-110 Centre the text in the account card's role chips

Feature: F-013 · Requirements: REQ-110 · Test cases: none new (visual fix; `tests/sidebar.test.mjs` covers the chip labels)
Intent: compass/intent/ (F-013) · Design: compass/design/F-013.md

## Files
- src/components/Sidebar.tsx — chip tone class becomes `tone-${tone}` instead of the bare tone name.
- src/index.css — `.account-chip.tone-*` selectors; chips use `inline-flex` + `align-items: center`, and the chip row centres its items.

## Steps
1. Root cause: the "Super admin" chip carried class `brand`, which also matched the logo rules `.brand` (display: flex, 18px bold) and `.sidebar .brand` (extra top/bottom padding), so its text sat lower than the "Admin" chip's.
2. Prefix tone classes with `tone-` so they cannot collide with layout classes.
3. Centre chip text explicitly so a chip's height change never shifts the label.

## Risks
- Another place could style `.account-chip.brand` etc. — grep shows only `src/index.css` lines 385–389 use them, all renamed.
- The demo chip (`tone-warning`) keeps its 1px border; centring keeps its text in the middle too.

## Proof
- `npm test` and `node compass/check-spec.mjs` pass.
- Headless Chromium render of the account card with "Super admin" + "Admin" chips: both labels vertically centred, both chips 16px tall with `display: flex` computed the same.
