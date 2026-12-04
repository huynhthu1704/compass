# Design: The Compass Figma plugin draws the design

Status: Draft
Requirements: REQ-114, REQ-115, REQ-116, REQ-117, REQ-118, REQ-119, REQ-120
Design tool: Figma section "F-003 / REQ-114–REQ-120 · Compass Figma plugin draws the design" — https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=360-1210 (new components on "🧩 Components": https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=347-112)

## Approach
Two places change:
- **The Compass plugin** (new, inside Figma): one narrow panel (360 px wide) with four steps: sign in, pick and draw,
  drawing, report. It uses the Honey design system: the Compass logo, the Button set (Brand, Secondary, Ghost),
  Account / Chip for roles and statuses, the text styles and the colour and size variables. One new
  component, "Plugin / Screen row" (screen name, meta line, status chip), lists the screens.
- **The portal** (existing): a "Connect Figma plugin" dialog to confirm the plugin's one-time code, opened from the
  account menu; and the Design page, which now shows the drawn section in its preview and each screen's link status.

The plugin never asks for a key. After sign-in it holds the project's shared Anthropic key and the shared work token
in memory for the run only (REQ-115, ADR-016, ADR-023).

## Screens
### SCR-1 · Plugin · Sign in — REQ-115
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=360-1213
- Purpose: sign the plugin in to Compass without typing anything into Figma.
- Elements: Compass logo; one-line explanation; "YOUR CODE" with the code (e.g. K7Q-4PM) in large mono text and
  "Valid for 9:41 more"; two numbered steps: open Compass → account menu → "Connect Figma plugin", enter the code and
  press Confirm; Brand "Open Compass ↗" and Secondary "New code".
- States: waiting ("Waiting for you to confirm…", the plugin checks every few seconds); code expired (older than 10
  minutes · press New code); confirmed by another account (sign in again with your own Compass account); signed in
  ("Signed in as <name>", PO on compass · keys kept in memory only).

### SCR-2 · Plugin · Pick and draw — REQ-114, REQ-115, REQ-116, REQ-119
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=360-1261
- Purpose: pick a feature whose design is saved and start drawing.
- Elements: header with the signed-in name, a role chip (PO) and "Sign out"; "Project" picker; "Feature" picker
  (only features with an approved-requirements design are listed); "SCREENS (n)" list of Screen rows, each with its
  REQ ids and whether its layout changed since the last draw, is not drawn yet, or is unchanged and will be skipped
  (REQ-119); a note naming the section it draws into on 📐 Feature designs and that new parts go to 🧩 Components;
  Brand button "Draw n screens".
- States: role is Dev, BA, QA or DM → the list is shown, the button is off, and the note says only UX, PO or the
  project Admin can draw.

### SCR-3 · Plugin · Drawing — REQ-116, REQ-117
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=360-1312
- Purpose: watch the run and stop it if needed.
- Elements: "Working" chip; "Drawing F-001 · screen 2 of 2"; one Screen row per screen: drawn (with its image-check
  result, e.g. "fixed 1 (clipped text) · passed"), in progress ("image check round 1 of 3"), or unchanged ("skipped,
  frame not touched"); a live log of tool steps (place_instance, set_text, bind_variable, export_image → checking…);
  "Claude turns · images checked · uses the project's shared Anthropic key"; Secondary "Stop".

### SCR-4 · Plugin · Report — REQ-116, REQ-117, REQ-118, REQ-119
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=360-1350
- Purpose: see what was drawn, what still needs a look, and that the links are saved in Compass.
- Elements: "Done · links saved to Compass" with a "Saved" chip; "n screens drawn, n skipped. The design stays a
  Draft until UX or PO approve it in Compass."; rows: "Frame and section links saved" (compass/spec.json · merged with
  the latest main, REQ-118); "Raw colour on SCR-2" (the file has no matching variable); "Open problem on SCR-2" (still
  found after 3 fix rounds, REQ-117); "SCR-4 is no longer in the design · Keep the frame, or remove it?" (REQ-119);
  Brand "Open in Compass ↗", Secondary "Draw again".
- States: failure ("Stopped: Claude did not answer" · SCR-2 not drawn · SCR-1 kept · design still a Draft).

### SCR-5 · Portal · Connect Figma plugin — REQ-115
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=365-1316
- Purpose: confirm the code shown in the plugin.
- Elements: dialog over the portal with the code field (K7Q-4PM); "Signing in as <name>" with the role chips per
  project (e.g. PO · compass, Dev · travel-map); a note that the plugin gets the shared Anthropic key and work token
  and keeps them in memory only; Brand "Confirm", Secondary "Cancel".
- States: connected; refused (expired, unknown or already used code); not signed in → sign in first; sign-in off for
  the project.

### SCR-6 · Portal · Design page with drawn section — REQ-114, REQ-118, REQ-120
- Frame: https://www.figma.com/design/79331aUkgSOKxR8y54x6fS?node-id=365-1490
- Purpose: review the drawn design and approve it.
- Elements: page head with "Approve design" and "Design files"; preview card showing the drawn section with the
  caption "Drawn by the Compass plugin · 2 min ago"; "Screens" card listing each screen with "Linked" or "Not drawn";
  "Draw in Figma" card with "Open Figma file ↗" and "Connect plugin"; the design's "Draft" chip.
- States: design saved before layouts → "Draw these screens by hand, or Redesign to draw them with the plugin"
  (REQ-114); design approved → "Design approved — the Test design agent has started" (REQ-120).

## Notes
- REQ-120 has no screen of its own: it reuses the portal's existing "agent started" message, shown in SCR-6.
- The plugin panel is fixed at 360 px wide (Figma plugin panel); the portal screens follow the existing 1280 px
  layout and the phone layout of the Design page is unchanged.
- Keyboard: every plugin button is reachable with Tab; the code is selectable text, not an image.
- Open question: whether private team plugins need Figma's Organization plan (intent risk). Until checked, each
  person loads the plugin once as a development plugin in the Figma desktop app.
