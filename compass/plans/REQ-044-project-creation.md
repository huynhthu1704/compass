# Plan — F-015 phase 1, build 3b of 3: only super admins create or import projects

Requirement: REQ-044 (AC1–AC5). Intent: compass/intent/2026-11-27-project-creation-control.md · Design:
compass/design/F-015.md (SCR-10, SCR-11) · Decisions: ADR-012, ADR-016.

## Why
Since build 2a everyone works through the shared work token. With sign-in on, only super admins may add projects, and
only in the GitHub account for new projects. A new or imported repository first has to be added to the work token on
GitHub, so its setup waits ("Continue setup"). GitHub Pages needs Administration, so it is switched on with the super
admin's own creator token.

## Files (12)
- `src/team.ts` (pure, tested):
  - `canAddProjects(ctx)` — with sign-in configured (outside the demo), only super admins.
  - `newProjectOwnerProblem(account, owner)` — why a repository owner is refused: the account is not set on
    Connections, or it is another owner.
- `tests/team.test.mjs`: TC-083 and TC-085 (pure parts).
- `src/pages/Projects.tsx`:
  - Import and New project only when `canAddProjects`; others see "Ask a super admin to add a project" (AC1);
  - the header no longer says "Demo mode" for signed-in members.
- `src/github.ts`: `createRepo` creates in an organization when the account is not the creator's own login.
- `src/pages/NewProject.tsx`, signed in:
  - creates the repository with the creator token, only in the account for new projects (other owners refused before
    any GitHub call);
  - saves the first team with the super admin as Admin, together with the approval baseline;
  - marks the project "setup pending" and opens it (AC3). With sign-in off, as before.
- `src/pages/Import.tsx`, signed in:
  - lists repositories with the creator token and offers only those of the account;
  - saves the first team if there is none yet;
  - marks setup pending (AC4).
- `src/types.ts`: `Project.setupPending?: { starter: boolean }`.
- `src/pages/Overview.tsx`: a "Continue setup" card while setup is pending.
  - **Super admins:** it checks that the work token reaches the repository ("Add <owner>/<repo> to the work token on
    GitHub, then try again" if not), installs the framework (with the starter site for new repositories) with the work
    token when it is missing, switches Pages on with the creator token, then clears the flag.
  - **Members:** "Waiting for a super admin to finish the setup".
- `src/pages/Release.tsx`: "Enable GitHub Pages" only for super admins, with their creator token; members see "Ask a
  super admin to switch on GitHub Pages" (AC5).
- `src/pages/Team.tsx`: the removal notice no longer shows requirement ids (review nit of #157).
- `compass/spec.json`: TC-083 and TC-085 Pass.
- This plan.

## Steps
plan → helpers + tests → github, types → Projects, NewProject, Import → Overview "Continue setup" → Release, Team →
checks → browser run with the emulators and a stubbed GitHub → review → the Product Owner's yes → merge → release check.

## Risks
- **Organization accounts:** creating in an organization needs the creator token to have repository-creation rights
  there; otherwise GitHub refuses and nothing is saved.
- **"Setup pending" is kept on the device that created the project.** Another super admin opening the project elsewhere
  does not see the card; they can install the framework from Overview as before.
- **Projects already on a device stay visible** to whoever can see them (team rules unchanged); only adding new ones is
  limited.
- **Members' own device tokens are no longer used anywhere for team work.** Import and New project were the last places.
- **Review of #163:**
  - A public repository can be read by any token, so Continue setup also turns a refused framework write into the
    "Add <repo> to the work token" message.
  - Import lists the account's own or its organization's repositories (up to 500).
  - An imported repository gets the framework through a pull request; a new one gets a direct commit, since there is
    nothing to review yet.
  - The Ideation agent starts only after Continue setup.

## Proof
- `npm test`, `npx tsc --noEmit -p .`, `npm run build`, `oxlint`, `node compass/check-spec.mjs`,
  `node compass/check-guardrails.mjs origin/main`.
- Browser run with the emulators and a stubbed api.github.com:
  - a member sees no Import or New project, and the notice;
  - a super admin creates a repository in the account (another owner is refused before any GitHub call); the team is
    saved;
  - Continue setup says to add the repository to the work token while it gets a 404, then installs with the work token
    and switches Pages on with the creator token;
  - on Release, only the super admin sees "Enable GitHub Pages".
