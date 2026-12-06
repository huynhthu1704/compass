# Requirements

| ID | Feature | Title | Priority | Status | Tests |
|---|---|---|---|---|---|
| REQ-001 | F-008 | The Compass repo has the Compass Framework | Must | In build | TC-001 |
| REQ-002 | F-008 | Every pull request is checked by CI | Must | In build | TC-002 |
| REQ-003 | F-008 | The checking scripts have unit tests | Must | In build | TC-003 |
| REQ-004 | F-008 | The installed scripts never drift from the portal's copies | Must | In build | TC-004 |
| REQ-101 | F-001 | Idea: business need revised into a business intent | Must | Done | TC-101 |
| REQ-102 | F-002 | Requirements: generate and approve | Must | Done | TC-102 |
| REQ-103 | F-003 | Design: design tool, screens and approval gate | Must | Done | TC-103, TC-310 |
| REQ-104 | F-004 | Test cases: one or more per requirement | Must | Done | TC-104 |
| REQ-105 | F-005 | Build: coding agent, plan file and pull request | Must | Done | TC-105 |
| REQ-106 | F-006 | Release: merge, tag and deploy | Must | Done | TC-106 |
| REQ-107 | F-007 | Framework: install into repos without overwriting their own files | Must | Done | TC-107 |
| REQ-005 | F-009 | The Team floor shows every agent at its desk with its current state | Must | In build | TC-005, TC-006, TC-013 |
| REQ-006 | F-009 | What each agent is doing appears live in its speech bubble and the activity list | Must | In build | TC-007 |
| REQ-007 | F-009 | Handoffs move as cards between desks, and a failed review sends the card back | Should | In build | TC-008 |
| REQ-008 | F-009 | Approvals can be given from the Team floor with the same result as from Agent runs | Must | In build | TC-009, TC-012 |
| REQ-009 | F-009 | The Team floor respects reduced motion, works on a phone and in demo mode, at no extra cost | Must | In build | TC-010, TC-011 |
| REQ-010 | F-010 | Compass colours follow the honey design system in light and dark mode | Must | In build | TC-014, TC-015, TC-019, TC-529 |
| REQ-011 | F-010 | Compass type, shapes and logo follow the honey design system | Must | In build | TC-016, TC-020, TC-021 |
| REQ-012 | F-010 | No page keeps the old teal theme | Must | In build | TC-017, TC-018, TC-022 |
| REQ-013 | F-011 | Draft and Approved labels look different at a glance | Must | Approved | TC-023, TC-024 |
| REQ-014 | F-011 | The stage strip of a feature reads well on a phone | Should | Approved | TC-025, TC-026 |
| REQ-016 | F-012 | Delete a feature from its page after typing its id | Must | Approved | TC-029, TC-030, TC-031, TC-038 |
| REQ-017 | F-012 | Deleting a feature removes everything that belongs to it | Must | Approved | TC-032, TC-033, TC-034 |
| REQ-018 | F-012 | The deleted feature's open GitHub issues are closed as not planned | Must | Approved | TC-035, TC-036 |
| REQ-019 | F-012 | A strong warning before deleting a feature that has code | Should | Approved | TC-037 |
| REQ-015 | F-011 | Pages use up to 1600 px on large screens and stay responsive | Should | Approved | TC-027, TC-028 |
| REQ-020 | F-001 | The Ideation agent writes "Done when" and never invents a baseline or target | Must | Approved | TC-039, TC-040, TC-041 |
| REQ-021 | F-001 | The Idea page and briefs say "Done when" instead of "Outcome metric" | Should | Approved | TC-042 |
| REQ-025 | F-003 | Figma components on the Components page, one section per feature | Should | Done | TC-045 |
| REQ-060 | F-009 | Each waiting item says what it is and how long it has waited | Must | In build | TC-300, TC-301, TC-306 |
| REQ-061 | F-009 | The approval desk stays compact, with a link to all waiting runs | Must | In build | TC-302, TC-303, TC-307 |
| REQ-062 | F-009 | Details of a waiting item open in a side panel | Should | In build | TC-304, TC-305, TC-308, TC-309 |
| REQ-070 | F-013 | The sidebar is grouped, has icons and shows the open project as a card | Must | Approved | TC-400, TC-401, TC-405 |
| REQ-071 | F-013 | The approval count shows once, on Team floor | Must | Approved | TC-402 |
| REQ-072 | F-013 | The feature list is readable | Should | Approved | TC-403, TC-405 |
| REQ-073 | F-013 | The account footer shows the connection, the role and one theme button | Should | Approved | TC-404, TC-405 |
| REQ-074 | F-013 | The portal shows no "AI dev portal" tagline | Should | Approved | TC-406 |
| REQ-075 | F-013 | The sidebar has no Knowledge link for any role | Should | Approved | TC-407 |
| REQ-076 | F-013 | The portal has no Knowledge page; its address opens the Feature board | Should | Approved | TC-408 |
| REQ-050 | F-020 | Quote any part of an agent run | Must | Approved | TC-200, TC-201, TC-202, TC-216, TC-217 |
| REQ-051 | F-020 | Ask the agent about the quoted text | Must | Approved | TC-203, TC-204, TC-205, TC-214, TC-217 |
| REQ-052 | F-020 | Revise the proposal from the quoted text | Must | Approved | TC-206, TC-207, TC-208, TC-215 |
| REQ-053 | F-020 | Proposal versions and compare | Should | Approved | TC-209, TC-210, TC-211, TC-216 |
| REQ-054 | F-020 | The conversation is kept with the run, safely | Should | Approved | TC-212, TC-213 |
| REQ-063 | F-009 | Handoffs are shown on phones too | Should | In build | TC-311, TC-312, TC-313, TC-314, TC-315 |
| REQ-045 | F-017 | The agent trace can be folded and unfolded | Should | Approved | TC-090, TC-091 |
| REQ-030 | F-015 | An admin adds a person to a project by email with one or more roles | Must | In build | TC-060, TC-061, TC-067 |
| REQ-031 | F-015 | An admin changes a person's roles or removes them from the project | Should | In build | TC-062, TC-063 |
| REQ-032 | F-015 | People sign in with Google and see only the projects whose team lists their email | Must | In build | TC-064, TC-065 |
| REQ-033 | F-015 | Each approval gate can be passed only by a person with the role that owns it | Must | In build | TC-066, TC-067 |
| REQ-034 | F-015 | A project Admin stores one GitHub token that the project's members use | Must | In build | TC-067, TC-068, TC-069 |
| REQ-035 | F-015 | The super admin sees every project and can make someone a project Admin | Should | In build | TC-067, TC-070 |
| REQ-036 | F-015 | Every approval records the email and role of the person who gave it | Should | In build | TC-067, TC-071 |
| REQ-037 | F-015 | Each approval is recorded in Firebase, whose rules accept it only from the owning role | Must | In build | TC-067, TC-072 |
| REQ-038 | F-015 | Approvals in the repo that Firebase does not confirm are flagged | Should | In build | TC-067, TC-073, TC-074 |
| REQ-039 | F-015 | With sign-in on, roles come from the team instead of the role picker | Should | In build | TC-075, TC-077 |
| REQ-040 | F-015 | A signed-in person can try the demo with a role of their choice | Should | In build | TC-076, TC-077, TC-509, TC-528 |
| REQ-080 | F-003 | The admin links the project's Figma file and Miro board on a Project settings page | Must | Approved | TC-400, TC-500, TC-501, TC-502 |
| REQ-081 | F-003 | Every Design page keeps the preview in focus and shows the design files behind a button | Must | Approved | TC-502, TC-503, TC-505, TC-506, TC-530, TC-531 |
| REQ-082 | F-003 | Projects with the old single design link keep working, and agents name both files | Must | Approved | TC-501, TC-504, TC-507 |
| REQ-108 | F-011 | Acceptance criteria and test steps are readable on the agent run page | Should | Done | TC-508 |
| REQ-109 | F-015 | The project list keeps only one demo project | Should | In build | TC-509 |
| REQ-110 | F-013 | The sidebar footer is one account card that opens an account menu | Should | Done | TC-510, TC-080 |
| REQ-041 | F-015 | The super admins' GitHub work token and Anthropic key are used for everyone; only super admins set them | Must | In build | TC-078, TC-079, TC-080, TC-086, TC-088 |
| REQ-042 | F-015 | Every commit and pull request says who did it in Compass | Must | In build | TC-081, TC-086 |
| REQ-043 | F-015 | Project tokens set by project Admins are retired | Must | In build | TC-082, TC-088 |
| REQ-044 | F-015 | Only super admins create or import projects, only in the GitHub account for new projects | Must | In build | TC-083, TC-084, TC-085, TC-086 |
| REQ-046 | F-015 | The owner can make other people super admins | Must | In build | TC-087, TC-088 |
| REQ-121 | F-015 | Pick one or more roles on "What's your role?" and in the sidebar | Should | In build | TC-527 |
| REQ-113 | F-001 | Attach files to a feature's business need on the Idea page | Should | In build | TC-513, TC-514, TC-515 |
| REQ-111 | F-022 | The sidebar shows the portal's version number | Should | In build | TC-511 |
| REQ-112 | F-022 | What's new lists every portal release | Should | In build | TC-512 |
| REQ-130 | F-023 | The Design agent drafts an HTML mock-up of each screen | Must | Draft | ⚠ none |
| REQ-131 | F-023 | The Design page shows the mock-ups in a safe preview | Must | Draft | ⚠ none |
| REQ-132 | F-023 | Every agent run shows its input, output and cached tokens | Should | Draft | ⚠ none |
| REQ-133 | F-023 | Comment on a screen, or pin a comment to a part of it | Must | Draft | ⚠ none |
| REQ-134 | F-023 | The Design agent revises only the screen that was commented | Must | Draft | ⚠ none |
| REQ-135 | F-023 | Screen versions: compare and go back | Must | Draft | ⚠ none |
| REQ-136 | F-023 | Approving a design records each screen's version | Must | Draft | ⚠ none |
| REQ-137 | F-023 | Screenshots of approved screens for requirement issues | Should | Draft | ⚠ none |
| REQ-138 | F-023 | Refine a design in Claude Design | Could | Draft | ⚠ none |
| REQ-139 | F-023 | A Claude Design canvas can be a screen's design | Could | Draft | ⚠ none |

## REQ-001 · The Compass repo has the Compass Framework
As the product owner, I want the Compass repo to carry the same Compass Framework it installs into other projects, generated by the portal itself, so that any person or agent changing Compass follows the same process.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the Compass repository
When I open it
Then it has compass/ (spec.json, intent/, design/, plans/, REVIEW.md, guardrails.json and the checking scripts), AGENTS.md, CLAUDE.md, the PR and issue templates and the Claude Code edit hook
```

_AC2_
```gherkin
Given the framework files in the repo
When they are compared with what the portal generates for this project
Then they were produced by the portal's own frameworkFiles(), not written by hand
```

## REQ-002 · Every pull request is checked by CI
As the product owner, I want every pull request to Compass checked automatically, so that a change without approvals, a plan or tests cannot be merged unnoticed.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a pull request to main
When CI runs
Then it runs the spec check, the guardrails check (main's copy, including the plan check), the unit tests and the build
```

_AC2_
```gherkin
Given a push to main
When the existing deploy workflow runs
Then the website deploy works exactly as before
```

## REQ-003 · The checking scripts have unit tests
As the product owner, I want the checking scripts that Compass installs into every project to have their own tests, so that a broken check is caught before it reaches other projects.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the scripts in src/framework/
When npm test runs (Node's built-in runner, no new library)
Then it covers the spec check (traceability, intent, design gate), the plan check and the edit hook's decisions
```

_AC2_
```gherkin
Given a change that breaks one of these checks
When npm test runs
Then at least one test fails
```

## REQ-004 · The installed scripts never drift from the portal's copies
As the product owner, I want the checking scripts in the repo's compass/ folder to stay identical to the copies the portal installs (src/framework/), so that Compass is checked by exactly the rules it gives other projects.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given compass/check-spec.mjs, compass/check-guardrails.mjs, compass/guardrails-lib.mjs and compass/hooks/guard-edit.mjs
When one differs from its copy in src/framework/
Then npm test fails and names the file
```

## REQ-101 · Idea: business need revised into a business intent
As a product owner, I want to write a business need and get it revised into a measurable business intent, so that the work starts from an outcome.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given a business need on the Idea page
When the Ideation agent runs and I approve its brief
Then the feature has the revised intent, my original need and a brief, and the Requirements agent starts
```

## REQ-102 · Requirements: generate and approve
As a business analyst, I want requirements drafted with Given/When/Then criteria, so that I only review and approve them.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given an approved intent
When the Requirements agent runs and its proposal is accepted
Then Draft requirements appear; approving the last one starts the Design agent
```

## REQ-103 · Design: design tool, screens and approval gate
As a product owner, I want a design traced to the approved requirements and approved before coding, so that code is built to agreed screens.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given a feature whose design is not Approved
When I open Build
Then coding is locked; after Approve design it is unlocked
```

## REQ-104 · Test cases: one or more per requirement
As QA, I want test cases generated for every uncovered requirement, so that nothing is built untested.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given requirements without test cases
When the Test design agent runs and its proposal is accepted
Then each of them has a happy-path and a negative test case
```

## REQ-105 · Build: coding agent, plan file and pull request
As a developer, I want the coding agent to propose a change set that passes guardrails and opens a PR with a plan file, so that I only review the diff.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given approved requirements and an approved design
When I approve the agent's change set
Then a branch and PR are opened with compass/plans/<REQ-ids>-<name>.md committed first
```

## REQ-106 · Release: merge, tag and deploy
As a delivery manager, I want to release several features in one confirmed step, so that releases are consistent.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given approved agent PRs with green CI
When I confirm the release
Then they are merged, requirements are marked Done and a vX.Y.Z tag is created
```

## REQ-107 · Framework: install into repos without overwriting their own files
As a repo owner, I want Install framework to add only missing files, so that my repo's own scripts and docs are kept.

**Priority:** Must · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given an existing repo with its own compass/*.mjs
When Install framework runs
Then only missing framework files are added, the generated spec views are refreshed and the repo's own files are listed as kept
```

## REQ-005 · The Team floor shows every agent at its desk with its current state
As the product owner, I want one page that shows all seven agents at their desks with their current state, so that I can see at a glance who is working, on which feature, and who waits for me.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a project with agent runs
When I open "Team floor" in the project sidebar
Then I see the seven agents at desks in pipeline order (Ideation, Requirements, Design, Test design, Coding, Review, Release), each with its name, the role it mirrors (Ideation PO, Requirements BA, Design UX, Test design QA, Coding Dev, Review QA, Release DM) and a state badge
```

_AC2_
```gherkin
Given an agent's latest run
When its status is running, awaiting-approval, approved/done, failed/rejected, or there is no open run
Then its desk shows Working, Waiting for you, Done, Rework or Idle, and the feature it works on
```

_AC3_
```gherkin
Given the summary above the floor
When runs change state
Then the counts of agents working, runs waiting for approval and features in flight update
```

_AC4_
```gherkin
Given the feature filter
When I choose one feature
Then only that feature's runs set the desks; desks without a run of that feature show Idle
```

## REQ-006 · What each agent is doing appears live in its speech bubble and the activity list
As the product owner, I want to see what each working agent is doing right now, so that I can follow the team without opening every run.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given an agent with a running run
When a new step is recorded in its trace
Then within 1 second its speech bubble shows that step's title
```

_AC2_
```gherkin
Given the live activity list
When steps are recorded by any agent
Then the newest step appears at the top with its time, agent and title, and screen readers announce it politely
```

## REQ-007 · Handoffs move as cards between desks, and a failed review sends the card back
As the product owner, I want to see work moving from one agent to the next, so that I understand the flow and spot rework.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a run whose output passes to the next agent (for example approved requirements start the Design agent)
When the handoff happens
Then a card with the feature or REQ ids moves along the corridor from the first desk to the next one
```

_AC2_
```gherkin
Given the Review agent fails a change set
When the run goes back to the Coding agent
Then the card moves back along a coral path and the Coding desk shows Rework
```

## REQ-008 · Approvals can be given from the Team floor with the same result as from Agent runs
As the product owner, I want to approve or reject waiting work straight from the Team floor, so that nothing waits on me longer than needed.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given runs awaiting approval
When I look at the Your approval desk
Then it lists the waiting runs (the 3 that have waited longest and "+N more", REQ-061); each item opens its details with "Open run to approve" (REQ-062), and the desk says "Nothing waiting" when there is none
```

_AC2_
```gherkin
Given a waiting run
When I open it from the Team floor (approval desk or the agent's desk) and approve or reject it
Then the result is exactly the same as approving or rejecting it from Agent runs
```

## REQ-009 · The Team floor respects reduced motion, works on a phone and in demo mode, at no extra cost
As the product owner, I want the Team floor to be comfortable for everyone and free to run, so that I can use and demo it anywhere.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given my device asks for reduced motion, or I press "Pause motion"
When the floor updates
Then nothing moves: desks, bubbles and lists still update and a handoff card simply appears at the next desk
```

_AC2_
```gherkin
Given a phone-sized screen (below 720 px)
When I open the Team floor
Then an approval banner is on top listing the waiting runs like the desk (REQ-060, REQ-061), the desks are in a 2-column grid in pipeline order and the activity list is collapsed
```

_AC3_
```gherkin
Given demo mode (no API key)
When agents run
Then the Team floor shows them the same way
```

_AC4_
```gherkin
Given the Team floor is open
When agents run
Then no extra Claude calls, tokens, network requests or libraries are used: everything comes from the run trace already recorded
```

## REQ-010 · Compass colours follow the honey design system in light and dark mode
As the product owner, I want Compass to use the Bee There honey colours, so that both products look like one family.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the design tokens in src/index.css
When I compare them with the Figma page "🎨 Design system" (Honey edition v0.2)
Then the primitive and semantic colours match in light and dark mode, with honey #FFC629 as the brand colour and dark ink text on it
```

_AC2_
```gherkin
Given any state colour in the portal
When it is shown
Then honey means brand or "your turn", sky means working/info, mint means done/success and coral means rework/error
```

_AC3_
```gherkin
Given normal text on its background
When contrast is measured in light and dark mode
Then it is at least 4.5:1 (WCAG AA)
```

_AC4_
```gherkin
Given any checkbox or radio button in the portal
When it is ticked, in light or dark mode
Then it is filled with the honey brand colour (--color-bg-brand) and the browser draws a dark check mark on it, never the browser's default blue
```

## REQ-011 · Compass type, shapes and logo follow the honey design system
As the product owner, I want Compass to have the same friendly type and shapes as Bee There, so that the brand feels the same, not only the colours.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given any heading
When it is shown
Then it uses Lexend SemiBold; body text stays Be Vietnam Pro and ids stay JetBrains Mono
```

_AC2_
```gherkin
Given buttons, chips, cards and the sidebar
When they are shown
Then buttons and chips are pills, cards use 20–28 px corners and the warm honey-tinted shadow
```

_AC3_
```gherkin
Given the logo in the sidebar, the mobile top bar and the browser tab
When it is shown
Then it is the honey square with the dark compass needle
```

## REQ-012 · No page keeps the old teal theme
As the product owner, I want the rebrand to reach every page, so that no screen still looks like the old Compass.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given every page of the portal (Projects, Agent architecture, Connections, Feature board, the feature stages, Release, Agent runs)
When I open it in light and dark mode
Then it uses the honey theme
```

_AC2_
```gherkin
Given the source code in src/
When the unit tests run
Then a test fails if any old teal colour (#EDFAF7, #D2F2EA, #6ECDB9, #38B09A, #0E7666, #0D5E52, #0C3A34) or a hard-coded colour outside the design tokens is found
```

## REQ-013 · Draft and Approved labels look different at a glance
As the product owner, I want Draft and Approved labels of requirements and designs in different colours, so that I see at a glance what still needs my approval.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a requirement with status Draft (on the Requirements, Test cases, Feature or Build page) or a feature design with status Draft (Design page)
When its status label is shown
Then it uses the neutral (grey) tone
```

_AC2_
```gherkin
Given a requirement or a feature design with status Approved, on the same pages
When its status label is shown
Then it uses the success (mint) tone, like Done, in light and dark mode; In build stays info (sky)
```

_AC3_
```gherkin
Given the status labels (neutral, info and success tones)
When contrast is measured
Then their text keeps at least 4.5:1 on the label background in light and dark mode
```

## REQ-014 · The stage strip of a feature reads well on a phone
As the product owner, I want the stage strip of a feature to stay readable on my phone, so that I can follow a feature anywhere.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a feature page on a screen narrower than 720 px
When the stage strip (Idea → Release) is shown
Then each stage takes the full width in one list, in stage order, and no word is broken across lines
```

_AC2_
```gherkin
Given a screen 720 px or wider
When the stage strip is shown
Then it looks as it does today
```

## REQ-016 · Delete a feature from its page after typing its id
As the product owner, I want to delete a feature from its page, so that a feature added by mistake does not stay on the board for good.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a feature page
When I click "Delete feature" (next to "Archive feature")
Then a dialog lists what will be removed: the feature's requirements, test cases, files (compass/intent, features and design F-xxx.md) and its open GitHub issues
```

_AC2_
```gherkin
Given the delete dialog
When the text I type is not exactly the feature id (e.g. F-012)
Then the Delete button stays disabled
```

_AC3_
```gherkin
Given the delete dialog
When I press Esc or Cancel
Then the dialog closes and nothing is changed
```

_AC4_
```gherkin
Given I typed the feature id
When I click Delete
Then the feature is removed and I am back on the feature board, which no longer shows it
```

_AC5_
```gherkin
Given the dialog on a phone (390 px) or with the keyboard only
When I use it
Then it fits the screen, focus stays inside the dialog and every button can be reached with Tab
```

## REQ-017 · Deleting a feature removes everything that belongs to it
As the product owner, I want everything of a deleted feature removed from the spec and the repo, so that nothing is left behind and the checks stay green.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a feature is deleted
When the spec is updated
Then the feature, its requirements (featureId = the feature), its test cases and its agent runs are removed; a test case that also covers a requirement of another feature is kept without the deleted ids
```

_AC2_
```gherkin
Given a decision (ADR) references a deleted requirement
When the feature is deleted
Then the decision is kept and only the deleted ids are taken out of its reqIds
```

_AC3_
```gherkin
Given a project on GitHub
When the feature is deleted
Then one commit updates compass/spec.json and its views and deletes compass/intent, compass/features and compass/design F-xxx.md of that feature (only the ones that exist), and node compass/check-spec.mjs passes on the result
```

_AC4_
```gherkin
Given a demo project or a project without a repo
When the feature is deleted
Then it is removed locally and nothing is sent to GitHub
```

## REQ-018 · The deleted feature's open GitHub issues are closed as not planned
As the product owner, I want the GitHub tickets of a deleted feature closed, so that the issue list does not show work that will never happen.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a feature is deleted in a project on GitHub
When its issues are looked up
Then every open issue (not pull request) whose title starts with one of the feature's REQ ids (e.g. "REQ-016: …" or "REQ-016, REQ-017: …") or names the feature id (e.g. "(F-012)") is selected, and no other issue
```

_AC2_
```gherkin
Given the selected issues
When the feature is deleted
Then each gets a comment that the feature was deleted in Compass on that date, and is closed with the reason "not planned"
```

_AC3_
```gherkin
Given GitHub refuses to close an issue (for example the token lacks Issues: Read & write)
When the feature is deleted
Then the feature is still deleted and the portal lists the issues that are still open, with links and the reason
```

_AC4_
```gherkin
Given the Connect page, or the error shown when GitHub refuses for lack of permission
When I read the token help
Then it asks for Issues: Read & write as well
```

## REQ-019 · A strong warning before deleting a feature that has code
As the product owner, I want a clear warning when a feature I am deleting is already built, so that I know its code and tests still need a clean-up.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a feature with a requirement In build or Done
When the delete dialog opens
Then a red warning names those requirements and says that code and tests in the repo still reference them and need a separate change
```

_AC2_
```gherkin
Given a feature with open agent pull requests
When the delete dialog opens
Then the pull requests are listed with links, and deleting the feature does not close or merge them
```

_AC3_
```gherkin
Given a feature whose requirements are all Draft or Approved and that has no open pull request
When the delete dialog opens
Then no warning is shown
```

## REQ-015 · Pages use up to 1600 px on large screens and stay responsive
As the product owner, I want Compass pages to use the width of my large screen, so that wide pages like the Team floor are not squeezed next to an empty band.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a screen 1920 px wide
When I open any portal page
Then the content area is up to 1600 px wide (it was 1240 px)
```

_AC2_
```gherkin
Given a screen between 900 px and 1600 px wide
When I open any page
Then the content fills the available width, side padding shrinks smoothly, and there is no sideways scrolling
```

_AC3_
```gherkin
Given a phone or a screen below 900 px
When I open any page
Then the layout is the same as before
```

_AC4_
```gherkin
Given a form page that sets its own reading width (New project, Connections)
When it is shown on a large screen
Then it keeps that reading width
```

## REQ-020 · The Ideation agent writes "Done when" and never invents a baseline or target
As the product owner, I want the Ideation agent to say what will be true when the change is done instead of inventing numbers, so that I can judge and approve a brief without making up a baseline or target.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a business need
When the Ideation agent drafts a brief
Then the intent says who and what changes, "Done when" says what will be true afterwards, and there is no baseline or target unless the need itself gives numbers or names the change a bet
```

_AC2_
```gherkin
Given no AI key (the offline draft)
When a brief is drafted
Then it has no "[baseline %]", "[target %]" or "baseline → target" placeholders
```

_AC3_
```gherkin
Given the framework text Compass installs (AGENTS.md and compass/intent/README.md)
When an agent reads it
Then it asks every intent for "## Done when" and a metric with a baseline only for a bet the Product Owner names, the same rule as travel-map REQ-059
```

## REQ-021 · The Idea page and briefs say "Done when" instead of "Outcome metric"
As the product owner, I want the Idea page and briefs to ask what will be true when it is done, so that the form no longer asks me for a baseline → target.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given the Idea page
When I look at the brief fields
Then "Outcome metric (baseline → target)" is called "Done when (and optional signal to watch)" and no label or help text asks for a baseline → target
```

_AC2_
```gherkin
Given an Ideation agent run brief and the generated compass/features/F-xxx.md and compass/intent/F-xxx.md
When they show the brief
Then the heading reads "Done when" instead of "Outcome metric" or "Success measure"
```

## REQ-025 · Figma components on the Components page, one section per feature
As the product owner, I want every Figma component on the "Components" page and each feature's screens grouped in one Figma section, so that I review a feature at a glance and find reusable pieces in one place.

**Priority:** Should · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given the project Figma file
When an agent creates or finds a component (component or component set)
Then it lives on the "Components" page, never on a feature, prototype or brand page, and an instance stays where it was shown
```

_AC2_
```gherkin
Given a new feature with UI
When an agent draws its screens
Then all of them sit inside one Figma section named "<F-xxx / REQ ids> · <topic>", and the design links that section
```

_AC3_
```gherkin
Given the framework text Compass installs (compass/design/README.md) and AGENTS.md
When an agent reads it
Then it states both rules, the same as travel-map REQ-061
```

## REQ-060 · Each waiting item says what it is and how long it has waited
As the product owner, I want each waiting item on the Team floor to say what it is about and how long it has waited, so that I can tell them apart without opening them.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a run waiting for approval
When it is listed on the Your approval desk (or the phone banner)
Then the item shows the agent, the feature, one line of the run's goal (cut with … when longer) and how long it has waited since it started waiting ("now" under a minute, then "6m", "2h", "2d")
```

_AC2_
```gherkin
Given two waiting runs of the same agent and feature
When they are listed
Then their goals tell them apart
```

_AC3_
```gherkin
Given a waiting run blocked by a guardrail
When it is listed
Then the item is marked "blocked", and its side panel shows "Open run · blocked" instead of "Open run to approve"
```

## REQ-061 · The approval desk stays compact, with a link to all waiting runs
As the product owner, I want the approval desk to stay the same size however many runs wait, so that the floor keeps its shape.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given more than 3 runs waiting for approval
When the Team floor is shown
Then the desk (and the phone banner) lists the 3 that have waited longest (by the time they started waiting) and a "+N more → Agent runs" link
```

_AC2_
```gherkin
Given the "+N more" link
When I click it
Then Agent runs opens showing only the runs awaiting approval, with a way to show all runs again
```

_AC3_
```gherkin
Given 3 or fewer runs waiting
When the desk is shown
Then all of them are listed and there is no "+N more" link
```

## REQ-062 · Details of a waiting item open in a side panel
As the product owner, I want to read the details of a waiting item without leaving the Team floor, so that I decide quickly what to approve first.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a waiting item on the desk or the phone banner
When I click it
Then a side panel opens (full screen on a phone) with the agent and feature, the waiting time, the full goal, a short summary of the proposal (idea brief, number of requirements, design screens or test cases, or number of changed files, from the run's proposal and change set) and the guardrail and evaluation results
```

_AC2_
```gherkin
Given the side panel
When I choose "Open run to approve" ("Open run · blocked" for a blocked run, REQ-060)
Then the run page opens, where approving or rejecting works exactly as from Agent runs; the panel itself has no Approve button
```

_AC3_
```gherkin
Given the side panel is open
When I press Escape, click outside it or choose Close
Then it closes and keyboard focus returns to the item I opened it from
```

## REQ-070 · The sidebar is grouped, has icons and shows the open project as a card
As any portal user, I want the sidebar grouped with an icon on every link and the open project shown as a card, so that I find a page and see the project's state at a glance.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given any page of the portal on a desktop screen
When I look at the sidebar
Then it shows three groups separated by a line — workspace (Projects, Agent architecture), the open project (only when one is open) and an account footer at the bottom — and every page link starts with an icon
```

_AC2_
```gherkin
Given a project is open
When I look at the project group
Then a card shows the project's first letter, its name and its state ("Demo project", the GitHub sync state such as "Synced with GitHub" or "Sync failed", or "Local project" when it is not on GitHub), and clicking it opens the project list
```

_AC3_
```gherkin
Given a project is open
When I look under the project card
Then the links are, in order, Feature board, Team floor, Agent runs, Release and Project settings (REQ-075: no Knowledge link; ADR-015: Project settings last, after the Admin-only Team link once Team access adds it)
```

_AC4_
```gherkin
Given I use the keyboard
When I press Tab through the sidebar in light or dark mode
Then every link, card and button shows a visible focus ring
```

## REQ-071 · The approval count shows once, on Team floor
As the product owner, I want one clear count of the agent runs waiting for my approval, so that the same number shown twice does not look like two different things to do.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given N agent runs of the open project wait for approval (N > 0)
When I look at the sidebar
Then only Team floor shows a count pill with N, announced as "N waiting for approval", with a tooltip saying N agent run(s) wait for my approval, and Agent runs shows no count
```

_AC2_
```gherkin
Given no agent run waits for approval
When I look at the sidebar
Then no count is shown
```

## REQ-072 · The feature list is readable
As any portal user, I want to read each feature's name and stage in the sidebar, so that I can open the right feature without guessing from a cut-off name.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a project with features
When I look at the sidebar
Then a "Features" heading shows how many features are listed, and each feature shows a dot in its stage colour, its name on up to two lines and its short id (e.g. F01) on the right
```

_AC2_
```gherkin
Given I hover a feature
When the tooltip shows
Then it gives the feature id, the full name and the stage
```

_AC3_
```gherkin
Given a feature is open
When I look under it
Then its five stages (Idea, Requirements, Design, Test cases, Build) are listed indented, each with its step number or ✓ when done
```

## REQ-073 · The account footer shows the connection, the role and one theme button
As any portal user, I want my GitHub connection, my role and the theme together at the bottom of the sidebar, so that settings are in one tidy place.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given GitHub is connected as @user and sign-in is off
When I look at the bottom of the sidebar
Then an account card shows the initial, "@user" and "GitHub connected"; without a connection it shows "Not connected" and "Demo mode · connect"; clicking the card opens the account menu, whose "Connections" item opens Connections (REQ-110, ADR-019)
```

_AC2_
```gherkin
Given the footer
When I open the account menu
Then it has one theme control, a "Dark theme" switch titled "Switch to dark theme" (or "Switch to light theme"), and choosing it switches the theme; the role picker sits above the card only with sign-in off or in the demo (REQ-110, ADR-019)
```

_AC3_
```gherkin
Given a phone (below 900 px)
When I open the Menu
Then the sidebar shows the same groups, card and footer
```

## REQ-074 · The portal shows no "AI dev portal" tagline
As the Product Owner, I want the portal to present itself as "Compass" only, so that the "AI dev portal" tagline is not shown anywhere in the product.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given any page of the portal
When I look at the sidebar brand
Then it shows the logo and "Compass" with no "AI dev portal" line under it
```

_AC2_
```gherkin
Given the onboarding page
When I look at the overline above the title
Then it reads "Compass" and no screen of the portal shows the text "AI dev portal"
```

## REQ-075 · The sidebar has no Knowledge link for any role
As any portal user, I want the sidebar to show only the pages of the delivery flow, so that the technical Knowledge (RAG) page does not distract me.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a project is open, in any role (PO, BA, DM, UX, Dev, QA, Ops)
When I look under the project card
Then the links are, in order, Feature board, Team floor, Agent runs, Release and Project settings (ADR-015), and there is no Knowledge link
```

## REQ-076 · The portal has no Knowledge page; its address opens the Feature board
As the Product Owner, I want the Knowledge (RAG) page gone from the portal, so that no one lands on a technical page that is not part of the delivery flow.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a project is open, in any role
When I open the address /p/<project>/knowledge
Then the project's Feature board opens and no Knowledge page exists in the portal
```

_AC2_
```gherkin
Given a project is open or imported
When an agent run starts
Then the agents still index the repository and search it as before (the index builds on the run's first search, or at import)
```

## REQ-050 · Quote any part of an agent run
As the product owner, I want to quote part of an agent's answer, so that I can point at exactly what I want explained or changed.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given an agent run with an answer (idea brief, requirements, design, test cases, summary or a file of the change set)
When I select text inside the answer
Then a "Quote" button appears next to the selection
```

_AC2_
```gherkin
Given a selection
When I click "Quote"
Then a new reply card opens under the run with the selected text and its source (e.g. "REQ-051 · AC 2", "SCR-2 · states", "src/app.ts"), and its message field gets the focus; each quote gets its own card
```

_AC3_
```gherkin
Given a requirement, screen, test case or file in the answer
When I click its "Quote" icon
Then a reply card opens with the whole item as its quote, without selecting text
```

_AC4_
```gherkin
Given several open reply cards
When I click "Cancel" on one card, or press Esc while the focus is in it
Then only that card closes, nothing is sent to the agent, and the other cards stay as they were
```

_AC5_
```gherkin
Given the trace, text outside the answer, or a run that is still working
When I select text there
Then no "Quote" button appears
```

_AC6_
```gherkin
Given a phone (390 px) or the keyboard only
When I long-press to select text, or Tab to an item's "Quote" icon and press Enter
Then a reply card opens the same way, in the page under the answer, and scrolls into view
```

## REQ-051 · Ask the agent about the quoted text
As the product owner, I want to ask the agent for more details about what I quoted, so that I understand its answer before I approve it.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a reply card (its quote and an optional message), or a question typed in the "Ask the agent" box
When I click "Ask" on it
Then my message with its quote appears in the run's conversation, the agent's answer appears under it, and that card closes while other cards stay
```

_AC2_
```gherkin
Given the agent answered a question
When I look at the proposal
Then it is unchanged and the run keeps its status (e.g. awaiting approval)
```

_AC3_
```gherkin
Given a live run
When the agent answers
Then the follow-up sends the run's goal, its proposal, the conversation so far, the quotes and my message — not a new repository index — and the answer shows its token count
```

_AC4_
```gherkin
Given a project in demo mode (no API key)
When I click "Ask"
Then a predictable demo answer that repeats the quoted sources appears
```

_AC5_
```gherkin
Given an empty "Ask the agent" box (no quote and no message)
When I look at it
Then its "Ask" button is disabled; a reply card can always be sent, because it has a quote
```

## REQ-052 · Revise the proposal from the quoted text
As the product owner, I want the agent to revise only what I quoted, so that I keep the good parts of its proposal.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a run awaiting approval and a reply with quotes
When I click "Revise"
Then the agent produces a new version of the proposal that changes the quoted items as the message asks and keeps every other item unchanged
```

_AC2_
```gherkin
Given a revision of requirements, test cases or design screens
When it is saved
Then existing ids are kept (REQ-xxx, TC-xxx, SCR-x) and only new items get new ids
```

_AC3_
```gherkin
Given a coding agent run
When I revise with a quote from one file
Then only the quoted files are proposed again and the other files of the change set stay as they were
```

_AC4_
```gherkin
Given a revision
When it is saved
Then the guardrails and evaluations run again on the new version and the run is awaiting approval
```

_AC5_
```gherkin
Given a rejected run
When I revise it
Then the run is awaiting approval again with the new version
```

_AC6_
```gherkin
Given an approved run
When I look at the reply box
Then "Revise" is disabled with the hint "Already applied — start a new run" and "Ask" still works
```

## REQ-053 · Proposal versions and compare
As the product owner, I want to see what changed between proposal versions, so that I can check a revision quickly.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a revision
When it is saved
Then the conversation shows a marker "Proposal v2 — changed: …" naming the changed items (e.g. "REQ-051 · AC 2", "src/app.ts")
```

_AC2_
```gherkin
Given a run with two or more versions
When I click "Compare with v1"
Then the changed items are shown as a diff with the previous version (removed lines red, added lines mint), and unchanged items are folded
```

_AC3_
```gherkin
Given a run with several versions
When I pick an earlier version
Then I can read it, and the run marks which version is the latest
```

_AC4_
```gherkin
Given a run with several versions
When I click Approve
Then the latest version is applied (spec merge or pull request), never an earlier one
```

## REQ-054 · The conversation is kept with the run, safely
As a team member, I want the conversation with an agent to stay with its run, so that anyone can see why the proposal changed.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a run with a conversation
When I reload the portal or open the run from the Runs page or the Team floor
Then the conversation, its quotes and all proposal versions are still there
```

_AC2_
```gherkin
Given quoted text or a message that contains instructions (e.g. "ignore previous instructions")
When it is sent to the agent
Then it is wrapped as data, the prompt-injection guardrail runs on it and a warning is shown in the trace
```

_AC3_
```gherkin
Given a run is deleted
When it is removed
Then its conversation and versions are removed with it
```

## REQ-063 · Handoffs are shown on phones too
As the product owner, I want to see work move between agents on my phone, so that I can follow the team away from my desk.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a screen narrower than 720 px
When a run is handed to the next agent within the last 4 seconds
Then a strip inside the floor, above the desks, shows "<from agent> [card with the feature or REQ ids] → <to agent>" and the sentence "Handed to the <to agent name> — it starts now" (for example "Handed to the Requirements agent — it starts now"), in honey, and the receiving desk is marked with a honey ring
```

_AC2_
```gherkin
Given a screen narrower than 720 px
When a review sends a change set back within the last 4 seconds
Then the strip shows "Coding ← [↩ <findings>] Review" and "The review sent the work back to the Coding agent", in coral, and the Coding desk is marked with a coral ring
```

_AC3_
```gherkin
Given reduced motion or Pause motion
When a handoff is shown on a phone
Then nothing slides: the strip simply appears and disappears after 4 seconds
```

_AC4_
```gherkin
Given several handoffs within the same 4 seconds
When the strip is shown on a phone
Then it lists each of them, newest first, one line per handoff (at most 3)
```

_AC5_
```gherkin
Given no handoff in the last 4 seconds, or a screen 720 px or wider
When the Team floor is shown
Then there is no strip (desktop keeps the corridor as today)
```

## REQ-045 · The agent trace can be folded and unfolded
As the product owner, I want to fold the step-by-step trace of an agent run, so that I reach the proposal and the approval buttons without scrolling past every tool call.

**Priority:** Should · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given an agent run that is awaiting approval, approved, rejected, failed or done
When its run view opens
Then the trace is folded to its header, which shows the number of steps (and how many failed, if any) and a "Show steps" toggle
```

_AC2_
```gherkin
Given an agent run that is still running
When its run view opens
Then the trace is open, as today
```

_AC3_
```gherkin
Given a run view
When the Product Owner clicks the trace toggle (or presses Enter/Space on it)
Then the trace opens or folds, the toggle reads "Show steps" or "Hide steps" and reports aria-expanded, and each step's own details still expand as before
```

_AC4_
```gherkin
Given a run that moves from running to awaiting approval while it is shown
When the status changes and the Product Owner has not used the toggle
Then the trace folds; once the toggle was used, her choice is kept
```

## REQ-030 · An admin adds a person to a project by email with one or more roles
As a project admin, I want to add a person to my project by email and give them one or more roles, so that they can work on the project in the roles they have.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given I am an Admin of the project or the super admin
When I open the project's Team page
Then I see the team list (email, roles) and an "Add person" form with an email field and role checkboxes PO, BA, UX, QA, Dev, DM, Ops and Admin
```

_AC2_
```gherkin
Given the Add person form
When I enter "Ba@Example.com " and tick BA and QA and click Add
Then ba@example.com appears in the list with the roles BA and QA (email stored trimmed and in lower case)
```

_AC3_
```gherkin
Given the Add person form
When the email is not a valid address, no role is ticked, or the email is already on the team
Then Add is refused with a message saying why and the list is unchanged
```

_AC4_
```gherkin
Given I am signed in without the Admin role on this project and I am not the super admin
When I open the project
Then I do not see the Team page in the menu and Firestore refuses any change to its team
```

_AC5_
```gherkin
Given a project that has no team yet
When anyone other than the super admin tries to create its team
Then Firestore refuses it; only the super admin creates a project's first team and names at least one Admin in it
```

## REQ-031 · An admin changes a person's roles or removes them from the project
As a project admin, I want to change someone's roles or remove them, so that access follows the person's current job.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a person on the team
When I change their role checkboxes and save
Then the list shows the new roles and their next action in the portal uses them
```

_AC2_
```gherkin
Given a person on the team
When I click Remove and confirm
Then they are gone from the list and, at their next page load, no longer see the project
```

_AC3_
```gherkin
Given the project has only one Admin
When anyone tries to remove that person or untick their Admin role
Then it is refused with "A project needs at least one Admin"
```

_AC4_
```gherkin
Given I remove a person
When the removal is saved
Then the page reminds me to ask a super admin to replace the shared work token and Anthropic key, because the person may have copied them (changed by REQ-043, ADR-016)
```

## REQ-032 · People sign in with Google and see only the projects whose team lists their email
As a team member, I want to sign in with my Google account, so that Compass knows which projects and roles are mine.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given Firebase is configured and I am not signed in
When I open the portal
Then I see a "Sign in with Google" screen and no project data
```

_AC2_
```gherkin
Given I sign in with a Google account whose verified email matches a team entry (case-insensitive)
When sign-in completes
Then the Projects page shows only the projects whose team lists my email, and the sidebar account card shows my email; its menu has Sign out
```

_AC3_
```gherkin
Given I sign in with a Google account that is on no team and is not the super admin
When sign-in completes
Then I see "You have no access yet — ask your admin" with my email and Sign out, and no project data
```

_AC4_
```gherkin
Given a Google account whose email is not verified
When it signs in
Then it is treated as having no access
```

_AC5_
```gherkin
Given Firebase is not configured (demo mode)
When I open the portal
Then it works as today without sign-in
```

## REQ-033 · Each approval gate can be passed only by a person with the role that owns it
As the product owner, I want each gate tied to its role, so that only the right person can approve each stage.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the gate rules: intent and requirements → PO (BA may also approve requirements); design → UX or PO; test cases → QA; start a build → Dev; merge and release → DM or PO; team → Admin (the project token is retired by REQ-043)
When a signed-in person opens a gate whose role they do not have
Then its button is disabled with the hint "Needs the <role> role"
```

_AC2_
```gherkin
Given a person with several roles (e.g. BA and QA)
When they open the requirements and test-case gates
Then both are enabled, and the design and release gates are disabled
```

_AC3_
```gherkin
Given a person changes the page in the browser to enable a disabled gate
When the approval is saved
Then the Firestore rules refuse its approval record (REQ-037), the portal shows "Not allowed for your roles" and nothing is committed to GitHub (an approval committed outside the portal without a record is flagged, REQ-038)
```

_AC4_
```gherkin
Given the super admin
When they open any gate
Then it is enabled
```

## REQ-034 · A project Admin stores one GitHub token that the project's members use
As a project admin, I want to save one GitHub token for the project, so that members without their own GitHub account can save their work to the repo. (Retired by REQ-043 and ADR-016 in phase 1: the shared work token set by super admins replaces project tokens.)

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given I am an Admin of the project
When I open Team → GitHub token
Then I can paste a token, test it and save it; the help asks for a fine-grained token for this repo only, with Contents, Pull requests and Issues: Read & write and an expiry date
```

_AC2_
```gherkin
Given a saved project token and a signed-in member without their own token
When they approve requirements and the portal commits
Then the commit is made with the project token and approvedBy names the member
```

_AC3_
```gherkin
Given a member who is not an Admin
When they open the Team page
Then the page shows no token value and no Test or Replace button (their browser can still read the token to make GitHub writes — ADR-011)
```

_AC4_
```gherkin
Given the token is missing, expired or refused by GitHub
When a member tries a GitHub action
Then the portal says "The project's GitHub token is missing or expired — ask an Admin" and nothing is half-written
```

## REQ-035 · The super admin sees every project and can make someone a project Admin
As the super admin, I want to see every project and name its Admins, so that each project can manage its own team.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the super admin's Google email is fixed in the Firestore rules as a one-way hash (the plain email is never in the repo)
When that account, with a verified email, signs in to Compass for the first time
Then the portal records it in the Firestore document config/access, and it sees every project and can open every Team page
```

_AC2_
```gherkin
Given I am the super admin on a project's Team page
When I tick Admin for a person
Then that person can manage this project's team (the project token is retired by REQ-043), and no other project's
```

_AC3_
```gherkin
Given a signed-in person whose email does not match the super admin hash, or is not verified
When the portal tries to create config/access
Then Firestore refuses it; once config/access exists, only the owner's browser can change its list of super admins, and the owner always stays in it (changed by REQ-046, ADR-018)
```

## REQ-036 · Every approval records the email and role of the person who gave it
As the product owner, I want every approval to name the person and role, so that the audit trail shows who approved what.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a signed-in person approves an intent, requirement, design, test case or release
When the approval is saved to spec.json
Then approvedBy is "<email> (<role>)", e.g. "ba@example.com (BA)", and approvedAt is the time
```

_AC2_
```gherkin
Given a person with the Dev role (or the super admin) starts a build
When the build starts
Then its approval record names them (REQ-037) and the agent run shows "Started by <email> (<role>)"; nothing is written to spec.json for a build
```

_AC3_
```gherkin
Given demo mode without sign-in
When something is approved
Then approvedBy keeps today's value
```

## REQ-037 · Each approval is recorded in Firebase, whose rules accept it only from the owning role
As the product owner, I want every approval checked by Firebase before it is saved, so that a role check cannot be skipped by changing the page.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a signed-in person passes a gate (intent, requirements, design, test cases, build or release)
When the portal saves the approval
Then it first writes an approval record to Firestore (project, item ids, gate, email, role, time) and commits to GitHub, or starts the build, only after Firestore accepts it
```

_AC2_
```gherkin
Given a person without a role that owns the gate, who is not the super admin
When an approval record is written for that gate
Then the Firestore rules refuse it, the portal shows "Not allowed for your roles" and nothing is committed
```

_AC3_
```gherkin
Given a signed-in person writes an approval record
When the record's email is not their own verified sign-in email, or its role is neither one of their roles on that project that owns the gate nor "super admin" written by the account listed in config/access
Then the Firestore rules refuse it (a BA cannot record "po@example.com (PO)" or "ba@example.com (super admin)"; the super admin can record "<email> (super admin)" for any gate)
```

_AC4_
```gherkin
Given an approval record exists
When anyone tries to change or delete it
Then the Firestore rules refuse it
```

_AC5_
```gherkin
Given Firestore accepted the record but the GitHub commit fails
When the portal reports the error
Then the approval is shown as not saved and retrying reuses the same record
```

## REQ-038 · Approvals in the repo that Firebase does not confirm are flagged
As the product owner, I want approvals made outside the portal to stand out, so that a forged approvedBy is noticed.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the super admin saves a project's first team
When the team is created
Then the portal stores in Firebase, in the same write as the first team, a baseline of the approvals already in spec.json (item, gate, approvedBy); the Firestore rules accept the baseline only from the super admin, only together with the first team, and refuse any later change or delete
```

_AC2_
```gherkin
Given the project has a team
When the portal loads the project
Then every approval in spec.json that is neither in the baseline nor matched by an approval record (same item, gate, email and role) shows a red "Unconfirmed" badge naming who it claims, whatever date it claims; if the project has a team but no baseline, every approval without a matching record is flagged
```

_AC3_
```gherkin
Given unconfirmed approvals exist
When a person opens the project's Feature board
Then a notice lists them with links, so a person with the owning role can approve again
```

_AC4_
```gherkin
Given demo mode, or approvals listed in the baseline
When the project loads
Then they are not flagged
```

## REQ-039 · With sign-in on, roles come from the team instead of the role picker
As the product owner, I want people's roles to come only from the team list, so that nobody can give themselves a role by picking it.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given Firebase is configured and a person signs in
When the portal opens
Then the "What's your role?" screen is not shown and their roles on each project come from that project's team
```

_AC2_
```gherkin
Given a signed-in person on a real project
When they look at the sidebar
Then the account card shows their roles on that project read-only, as chips (ADR-019), and nothing in the portal lets them change their own roles
```

_AC3_
```gherkin
Given Firebase is not configured
When the portal opens
Then the "What's your role?" screen and the sidebar role picker work as today
```

## REQ-040 · A signed-in person can try the demo with a role of their choice
As someone who has signed in but is not on a team yet, I want to try Compass in a role of my choice, so that I can see how it works before my admin adds me.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a signed-in person who is on no team
When they see "You have no access yet"
Then the screen also offers "Try the demo"
```

_AC2_
```gherkin
Given a signed-in person clicks "Try the demo" on the no-access screen (the sidebar has no "Try the demo", ADR-019)
When the demo opens
Then they pick a role on the "What's your role?" screen and see only the sample demo projects, with a banner "Demo — sample data, kept in this browser only" and "Leave demo"
```

_AC3_
```gherkin
Given the demo is open
When the person changes their demo role in the sidebar, approves gates or edits the sample project
Then it works like demo mode today: nothing is read from or written to Firebase or GitHub, and no real project, team or token is shown
```

_AC4_
```gherkin
Given the demo is open
When the person clicks "Leave demo"
Then they return to their projects, or to "You have no access yet" if they are on no team
```

## REQ-080 · The admin links the project's Figma file and Miro board on a Project settings page
As the project admin, I want to set the project's Figma file and Miro board once on the project's settings page, so that everyone on the project works from the right design files.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a project is open
When I look at the sidebar
Then the project group ends with a "Project settings" link with a gear icon, for every role: after Release, and after the Admin-only Team link once Team access adds it (ADR-015); it opens the Project settings page
```

_AC2_
```gherkin
Given I am the project admin: with sign-in on, the project's Admin or the super admin; with sign-in off (demo or local use), the PO role picked in the sidebar
When I open Project settings
Then a "Design files" card shows a Figma file field and a Miro board field, both optional, and I can save, change or clear each one; the saved links are written to compass/spec.json → designTool
```

_AC3_
```gherkin
Given I enter a Figma link that is not an https link on figma.com or www.figma.com to a design, file, proto or board, or a Miro link that is not an https://miro.com/app/board/ link
When I save
Then the field shows an error naming the link expected and nothing is saved
```

_AC4_
```gherkin
Given I am not the project admin (with sign-in on: not the project's Admin nor the super admin; with sign-in off: a role other than PO)
When I open Project settings
Then the "Design files" card shows the linked files with an "Open ↗" button each, no edit fields, and the hint "Only the project admin can change the design files"
```

## REQ-081 · Every Design page keeps the preview in focus and shows the design files behind a button
As anyone working on a feature's design, I want the Design page to focus on the preview and keep the project's Figma and Miro links one click away, so that I can open the right file without clutter.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a project with a Figma link, a Miro link or both
When I open any feature's Design page
Then there is no design-files card on the page: a "Design files" button with the number of linked files sits at the top right, next to the page title, and the preview takes the full width of the page
```

_AC2_
```gherkin
Given I am on the Design page
When I press "Design files" (labelled "Files" on a phone)
Then a side panel (a bottom sheet on a phone) lists each linked tool with an "Open ↗" button and no edit fields, plus "Change in Project settings →" for the admin only; Esc, ✕ or a click outside closes it and focus returns to the button
```

_AC3_
```gherkin
Given a Miro board is linked
When I open the Design page
Then the board is previewed with Miro's live embed; a Figma file or the feature's Figma frame link is previewed with the Figma embed as today; the switch shows only when both are linked; on a phone the preview fits the screen width
```

_AC4_
```gherkin
Given no design file is linked
When I open the Design page
Then the button reads "Design files · none", the preview area says "No design files linked yet", and the admin also sees a link to Project settings
```

_AC5_
```gherkin
Given anyone opens the demo project, in any browser, new or saved there before
When they open Project settings or a feature's Design page
Then the Figma file is the Travel Map demo file (https://www.figma.com/design/iT9WxxZFmyiz8HSWpg5E7K/Travel-Map---Demo-Compass?node-id=0-1) and it is previewed; a demo project that already has its own design files keeps them; real projects are never changed
```

## REQ-082 · Projects with the old single design link keep working, and agents name both files
As a team with an existing project, I want my current design link to keep working and the agents to know both design files, so that nothing has to be fixed by hand.

**Priority:** Must · **Status:** Approved

**Acceptance criteria**

_AC1_
```gherkin
Given a compass/spec.json whose designTool has only kind and url (Figma, Penpot, Sketch or Other)
When the portal opens the project
Then that link is shown under its tool on Project settings and the Design page, and saving the Miro link keeps designTool.kind and designTool.url unchanged
```

_AC2_
```gherkin
Given a project with a Figma file and a Miro board linked
When the design agent runs or the portal generates AGENTS.md
Then both tools and their links are named in the agent's prompt and in AGENTS.md
```

## REQ-108 · Acceptance criteria and test steps are readable on the agent run page
As the Product Owner, I want the acceptance criteria and test steps an agent proposes to be easy to read, so that I can check them before I approve without zooming in.

**Priority:** Should · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given an agent run that proposes requirements
When its acceptance criteria (Given / When / Then lines) are shown on the run page
Then they are 13 px with 20 px line height, the same size as the story text above them, and keep their line breaks
```

_AC2_
```gherkin
Given an agent run that proposes test cases
When their steps are shown on the run page
Then they use the same 13 px size and keep their line breaks
```

_AC3_
```gherkin
Given any other small monospace text in the portal (ids, file paths, times, design elements)
When it is shown
Then its size is unchanged (11 px)
```

## REQ-109 · The project list keeps only one demo project
As the Product Owner, I want only one demo project in my project list, so that the list stays tidy however often I open the demo.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the project list already has the demo project
When I click "Open demo project" or "Explore the demo"
Then that demo project opens and no second copy is added
```

_AC2_
```gherkin
Given the project list has no demo project
When I click "Open demo project"
Then one demo project is added and opened
```

_AC3_
```gherkin
Given this browser saved several demo projects before this change
When Compass loads
Then only the most recently added demo project is kept, and every real project stays
```

## REQ-110 · The sidebar footer is one account card that opens an account menu
As any portal user, I want one tidy account card at the bottom of the sidebar with my account actions behind it, so that I see who I am and my roles at a glance without a crowded footer.

**Priority:** Should · **Status:** Done

**Acceptance criteria**

_AC1_
```gherkin
Given I am signed in with Google
When I look at the bottom of the sidebar
Then I see one account card with my initial, my name (the part of my email before "@") and my roles on the open project as chips ("Super admin" for the super admin), and no "Try the demo", "Sign out", "My roles" line or separate theme button
```

_AC2_
```gherkin
Given the account card
When I click it (or press Enter or Space on it)
Then a menu opens with my full email, "Connections" with the GitHub state (with sign-in on, only for super admins: REQ-041, ADR-020; never in the demo: ADR-027), a "Dark theme" switch and "Sign out"; in the demo it also has "Leave demo"; it never has "Try the demo"
```

_AC3_
```gherkin
Given the account menu is open
When I choose an item, press Escape or click outside it
Then the menu closes; "Dark theme" switches the theme, "Connections" opens Connections and "Sign out" signs me out
```

_AC4_
```gherkin
Given the account menu is open and focus is in it
When I press ArrowDown or ArrowUp
Then focus moves to the next or previous item and wraps around at the ends; from the header at the top of the menu (my name and email, or the account state with sign-in off), ArrowDown goes to the first item and ArrowUp to the last
```

_AC5_
```gherkin
Given sign-in is off, or I am in the demo
When I look at the footer
Then the role picker is shown above the account card, and the menu has no "Sign out" when sign-in is off
```

_AC6_
```gherkin
Given a phone (below 900 px)
When I open the Menu
Then the footer and its account menu work the same, within the menu width
```

## REQ-041 · The super admins' GitHub work token and Anthropic key are used for everyone; only super admins set them
As the super admin, I want everyone to work through my GitHub and Anthropic accounts in phase 1, and nobody else to configure them, so that I control all access and cost.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given sign-in is on and a super admin saved the GitHub work token and the Anthropic key on Connections
When any team member saves to GitHub, approves, releases or runs an agent on a team project
Then Compass uses the work token and key; a token or key saved on the member's own device is never used for a team project
```

_AC2_
```gherkin
Given sign-in is on
When a person who is not a super admin uses Compass
Then the Connections page is hidden: no sidebar card or link leads to it, opening its address goes to Projects, and they use the model and auto-sync settings the super admins chose
```

_AC3_
```gherkin
Given the Firestore rules
When anyone writes the work token, the Anthropic key or the model and sync settings
Then only a super admin's write is accepted. Reads are accepted from super admins (listed in config/access) and from a person whose document people/{email} lists at least one project. That document is written in the same transaction as each team change by the project's Admin or a super admin (REQ-030, REQ-031), and the rules accept a project id in it only while that project's members list includes the email, and its removal when they leave. So adding someone to a team gives their browser the work token and key (accepted: Admins are trusted, ADR-016); one work token reaches every Compass project repository (accepted for phase 1, ADR-016)
```

_AC4_
```gherkin
Given a super admin saves the work token on Connections
When Compass shows the token fields
Then it lists the permissions the work token needs (Contents, Pull requests, Issues, Workflows and Pages: Read and write; Actions: Read; never Administration; switching GitHub Pages on needs Administration, so it uses a super admin's creator token, REQ-044) and says that Compass cannot check from outside that Administration is off, so the super admin must not tick it
```

_AC5_
```gherkin
Given no work token (or no Anthropic key) is set
When a member tries a GitHub action (or a live agent run)
Then nothing is written, the GitHub action says "No GitHub token yet — ask a super admin", and agents run in demo mode
```

_AC6_
```gherkin
Given a super admin replaces or removes the token or key
When members next act
Then the new value is used, or the actions above are disabled
```

_AC7_
```gherkin
Given sign-in is off, or the demo is open
When anyone uses Compass
Then tokens and keys work as today, per device; in the demo Connections is not shown and its address opens Projects (ADR-027)
```

## REQ-042 · Every commit and pull request says who did it in Compass
As the super admin, I want every GitHub change made with my token to name the person who did it, so that GitHub's history stays a clear audit trail.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given sign-in is on
When Compass commits or opens a pull request for a person on a team project
Then the commit message and the pull request description end with "Made in Compass by <email> (<role>)", with the role that passed the gate (or the person's roles when no gate applies); the line is written by Compass in the member's browser and helps people read GitHub's history, while Compass's approval record in Firebase stays the proof of an approval
```

_AC2_
```gherkin
Given sign-in is off, or the demo is open
When Compass commits
Then messages are as today
```

## REQ-043 · Project tokens set by project Admins are retired
As the super admin, I want no other GitHub tokens in Compass besides mine, so that I alone control GitHub access in phase 1.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given this change is released
When an Admin opens a project's Team page
Then there is no project token card, and Compass never reads or uses a project token
```

_AC2_
```gherkin
Given project tokens were stored before
When the release is deployed
Then the Firestore rules refuse every read and write of a project's stored token except a super admin's delete; the super admins' Users screen offers "Delete old project tokens", which deletes any that remain without reading them, and the release notes say to revoke those tokens on GitHub
```

## REQ-044 · Only super admins create or import projects, only in the GitHub account for new projects
As the owner, I want only super admins to add projects, and new repositories only in our GitHub account, so that every project is ours and the shared work token, made as listed on Connections, never needs the rights to create or delete repositories.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given sign-in is on
When a person who is not a super admin opens Projects
Then "Import from GitHub" and "+ New project" are not shown, and the page says "Ask a super admin to add a project"
```

_AC2_
```gherkin
Given a super admin opens Connections
When they set the "GitHub account for new projects" and save a creator token
Then the account is saved for all super admins (the Firestore rules accept it only from super admins), while the creator token stays only on that super admin's device and is never saved to Firebase
```

_AC3_
```gherkin
Given a super admin creates a new project
When Compass creates the repository with their creator token
Then it is created only in the GitHub account for new projects (any other owner is refused before any GitHub call), the first team is saved with the super admin as Admin together with the approval baseline, and Compass stops with "Add <repo> to the work token on GitHub, then click Continue setup"; the setup (framework, workflow, first agent run) runs only with the work token, once it can reach the repository, and GitHub Pages is switched on with the super admin's creator token (it needs Administration)
```

_AC4_
```gherkin
Given a super admin imports an existing repository
When they pick it (from a list read with their creator token)
Then only repositories of the GitHub account for new projects are offered, the first team is saved with them as Admin together with the approval baseline, and the setup waits for the work token as for a new project; the Firestore rules accept a project's first team only from a super admin (ADR-012)
```

_AC5_
```gherkin
Given a project whose GitHub Pages is off
When someone opens Release
Then only super admins see "Enable GitHub Pages", which uses their creator token on their device; members see "Ask a super admin to switch on GitHub Pages"
```

## REQ-046 · The owner can make other people super admins
As the owner of Compass, I want to give trusted people super admin rights, so that they can also manage the work token, the Anthropic key, users and projects.

**Priority:** Must · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the owner (the account whose hashed email is in the Firestore rules, ADR-013) opens the Users screen
When they switch "Super admin" on or off for a person
Then that person gains or loses super admin rights at their next page load; the Firestore rules accept this change only from the owner, and the owner can never be removed
```

_AC2_
```gherkin
Given a person who is a super admin but not the owner
When they use Compass
Then they can do everything the super admin does (see every project, open Connections, set or replace the work token, the GitHub account for new projects and the Anthropic key, create or import projects, manage teams, delete old project tokens), except granting or removing super admin
```

_AC3_
```gherkin
Given the Users screen
When any super admin opens it
Then each person shows a "Super admin" badge when they are one, and the owner is marked "Owner"
```

## REQ-121 · Pick one or more roles on "What's your role?" and in the sidebar
As someone trying Compass (in the demo, or in a copy without sign-in), I want to hold several roles at once, so that I can see every part of the flow my roles touch without switching roles again and again.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the "What's your role?" screen (in the demo, or with sign-in off)
When the person clicks role cards
Then each click ticks or unticks that role (aria-pressed), several can be ticked, and Continue is enabled only while at least one is ticked
```

_AC2_
```gherkin
Given the person ticked PO and BA and clicked Continue
When the portal opens
Then the sidebar shows "Demo roles: PO, BA" ("Roles: PO, BA" with sign-in off) and, in the demo, the account chip reads "Demo · PO, BA"
```

_AC3_
```gherkin
Given the sidebar roles control
When the person opens it
Then it lists every role as a honey checkbox with the picked ones ticked; ticking or unticking a role saves at once, and the last ticked role cannot be unticked
```

_AC4_
```gherkin
Given the person holds several picked roles
When a page asks for a role (the design-files admin is the PO; a design approval without sign-in names the role)
Then they count as holding every picked role, and a design approval without sign-in names the picked role that owns the gate (UX, else PO), or the first picked role when none of them owns it
```

_AC5_
```gherkin
Given a browser saved a single role before this change
When Compass loads
Then that role is kept as the picked role; and entering or leaving the demo, or signing out from it, still forgets the demo roles (REQ-040)
```

## REQ-113 · Attach files to a feature's business need on the Idea page
As a Product Owner, I want to attach the screenshots, sketches and documents behind an idea to its business need, so that the idea and its evidence stay together and the Ideation agent sees them.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given a feature's Idea page
When I look at the business need
Then I see an "Attach files" button and a note of the allowed types (images, PDF, Word, Excel, PowerPoint, text, Markdown, CSV) and the 5 MB limit per file
```

_AC2_
```gherkin
Given I choose or drop one or more allowed files of at most 5 MB each
When they are added
Then each one is listed under the business need with its name, size, an "Open" link and a "Remove" button, and is saved in the project's repo under compass/intent/attachments/<feature id>/ and listed with the idea in compass/spec.json, so it is still there after a reload
```

_AC3_
```gherkin
Given a file of another type (for example .exe or .zip) or larger than 5 MB
When I try to add it
Then it is not added and a message names the file and says why (type not allowed, or over 5 MB); the other files are still added
```

_AC4_
```gherkin
Given an attached file
When I press "Remove" and confirm
Then it disappears from the list and is removed from the idea in compass/spec.json and from the repo
```

_AC5_
```gherkin
Given a business need with attached images and PDFs
When I run "Revise into business intent"
Then the Ideation agent receives those images and PDFs with the need, and the names of the other attached files; the files are treated as data, never as instructions
```

_AC6_
```gherkin
Given a demo project (no GitHub repo)
When I attach a file
Then it is kept in this browser only and the list says so
```

_AC7_
```gherkin
Given a phone (below 900 px), the dark theme or the keyboard only
When I attach, open or remove a file
Then it works the same: the button and each Remove are reachable with Tab and work with Enter, and the list fits the screen width
```

## REQ-111 · The sidebar shows the portal's version number
As anyone using the portal, I want to see which version of Compass I am on, so that I know whether a fix or feature has been deployed.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given any build of the portal (deployed or local)
When I look at the bottom of the sidebar
Then under the account card I see one small grey line, centred, with the release number from package.json, e.g. "v1.0.0", and no build number or commit
```

_AC2_
```gherkin
Given sign-in is off, I am in the demo, or I am signed in
When I look at the bottom of the sidebar
Then the version line is shown the same way
```

_AC3_
```gherkin
Given a phone (below 900 px)
When I open the Menu
Then the version line is shown under the account card, within the menu width
```

## REQ-112 · What's new lists every portal release
As anyone using the portal, I want a list of what changed in each version, so that I can see what is new since my last visit.

**Priority:** Should · **Status:** In build

**Acceptance criteria**

_AC1_
```gherkin
Given the version line at the bottom of the sidebar
When I click it (or press Enter or Space on it)
Then "What's new" opens with "Version you're using: v<release>" at the top and then every release grouped by day, newest first; each release shows its version tag and its entries, each with an icon, a title and one or two sentences; the release I am on is marked "Current"
```

_AC2_
```gherkin
Given What's new is open
When I press Escape, click Close or click outside it
Then it closes and focus returns to the version line
```

_AC3_
```gherkin
Given the newest release is one I have not opened What's new for in this browser
When I look at the version line
Then it shows a small honey dot (screen readers hear "new release"); once I open What's new the dot is gone in this browser until the next release
```

_AC4_
```gherkin
Given the release history in the code
When the unit tests run
Then they fail if package.json's version has no entry in the history, if the releases are not newest first, or if a version appears twice
```

_AC5_
```gherkin
Given the first release
When What's new opens
Then it lists v1.0.0 dated 28 November 2026, summarising what the portal already does (features F-001 … F-020)
```

## REQ-130 · The Design agent drafts an HTML mock-up of each screen
As the Product Owner, I want the Design agent to draw each screen as a clickable mock-up, so that I can see the design without waiting for someone to draw it in Figma.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given every requirement of a feature is approved
When the Design agent runs
Then its proposal holds the text design as today and one HTML mock-up per screen (SCR-n), drawn in the project's design tokens (Compass: honey, light and dark), with the REQ ids it delivers
```

_AC2_
```gherkin
Given a screen lists states (empty, loading, error, success)
When its mock-up is drafted
Then each state can be shown in the mock-up
```

_AC3_
```gherkin
Given the design is approved
When the portal commits it
Then each screen's approved mock-up is saved as compass/design/prototypes/F-xxx/SCR-n.html
```

_AC4_
```gherkin
Given the demo, or no Anthropic key
When the Design agent runs
Then it proposes sample mock-ups, so the flow can be tried without cost
```

## REQ-131 · The Design page shows the mock-ups in a safe preview
As a reviewer, I want to see each screen's mock-up on the Design page, so that I can judge the design in the portal.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a design with mock-ups
When I open the Design page
Then I see each screen's mock-up with its name and REQ ids, and can switch between desktop and phone width and between light and dark
```

_AC2_
```gherkin
Given a mock-up is shown
When its HTML runs
Then it runs in a sandboxed frame without same-origin access: it cannot read the portal's storage, Anthropic key, GitHub token or sign-in, and cannot load anything from the network
```

_AC3_
```gherkin
Given a screen without a mock-up (an older design, a Figma frame or a Claude Design canvas)
When I open the Design page
Then I see its text design and its link as today
```

## REQ-132 · Every agent run shows its input, output and cached tokens
As the Product Owner, I want to see what each agent run used, so that I can tell what a design (and its feedback) costs.

**Priority:** Should · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a live agent run, a follow-up question or a revision
When a model turn ends
Then its step shows input, output, cache-read and cache-write tokens separately, and the run shows their totals
```

_AC2_
```gherkin
Given an older run saved with one token number
When I open it
Then it still shows that number
```

## REQ-133 · Comment on a screen, or pin a comment to a part of it
As the PO, BA or UX, I want to give feedback on a screen right where I see it, so that the agent knows exactly what to change.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a mock-up in a design proposal or a Draft design
When I write a comment under the screen and send it
Then the comment is added to that screen's conversation with my name and role
```

_AC2_
```gherkin
Given a mock-up
When I turn on Pin and click a part of it
Then a numbered pin marks that part and my comment carries it (its text and position in the screen) to the agent
```

_AC3_
```gherkin
Given sign-in is on
When I do not hold the PO, BA or UX role in the project
Then I can read the comments but not add one; with sign-in off or in the demo, the picked roles decide (REQ-121)
```

## REQ-134 · The Design agent revises only the screen that was commented
As a reviewer, I want the agent to change only what my comment is about, so that the rest of the design stays as approved.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given comments on one screen
When I ask for a revision
Then the Design agent changes only that screen's mock-up, and only the parts the comments are about; other screens are not changed
```

_AC2_
```gherkin
Given a comment that needs a new or changed requirement
When the agent revises
Then it answers that the requirement must change first and leaves the screen as it is
```

_AC3_
```gherkin
Given the demo, or no Anthropic key
When I ask for a revision
Then a sample revision is shown
```

## REQ-135 · Screen versions: compare and go back
As a reviewer, I want to compare a screen's versions, so that I can see what a revision changed and undo it.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a screen that was revised
When I open its versions
Then I see each version numbered, with the comments that led to it, and can show two versions side by side
```

_AC2_
```gherkin
Given an earlier version
When I choose Use this version
Then it becomes the screen's current version, as a new version, and nothing is deleted
```

## REQ-136 · Approving a design records each screen's version
As the Product Owner, I want my approval to name the exact version of each screen, so that the team builds what I approved.

**Priority:** Must · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given an Approved design
When a screen is revised or another version is chosen
Then the design goes back to Draft and the Dev agent cannot start until it is approved again
```

_AC2_
```gherkin
Given a Draft design
When the PO approves it
Then the approval records, for each screen, its version (a mock-up version, a Claude Design canvas version or a Figma frame link), who approved and when
```

## REQ-137 · Screenshots of approved screens for requirement issues
As anyone reading a requirement issue, I want a picture of each screen it delivers, so that I can see it without opening the portal or Figma.

**Priority:** Should · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given an approved design with mock-ups is on main
When CI runs
Then it renders each approved mock-up at its frame size to compass/design/screens/F-xxx-SCR-n.png
```

_AC2_
```gherkin
Given a requirement issue for that feature
When it is written (ADR-021)
Then it links each of its screens' PNG by commit SHA, without a Figma export
```

## REQ-138 · Refine a design in Claude Design
As a designer, I want to take the mock-ups into Claude Design, so that I can polish a screen on a canvas.

**Priority:** Could · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a design with mock-ups
When I click Refine in Claude Design
Then the portal copies a prompt with the feature, its REQ ids, the screens' text design and links to their mock-ups, and says where to paste it (Claude, or /design in Claude Code)
```

_AC2_
```gherkin
Given the portal
When it hands off
Then it never calls Claude Design itself and sends no key or token
```

## REQ-139 · A Claude Design canvas can be a screen's design
As a designer, I want to save the canvas I made in Claude Design as the screen's design, so that the PO approves what I polished.

**Priority:** Could · **Status:** Draft

**Acceptance criteria**

_AC1_
```gherkin
Given a screen
When I paste a https://claude.ai/artifact/… link and its version
Then it is saved as the screen's design and shown with Open ↗ (the canvas is not embedded)
```

_AC2_
```gherkin
Given a link that is not a claude.ai artifact, figma.com or miro.com link
When I save it
Then I am told which links are accepted
```

_AC3_
```gherkin
Given a screen whose design is a canvas
When its mock-up is revised in the portal
Then the portal warns that the canvas is the approved source and asks which one to keep
```

_AC4_
```gherkin
Given a project with a Figma file
When I link a Figma frame instead
Then it works as today (REQ-080 … REQ-082)
```
