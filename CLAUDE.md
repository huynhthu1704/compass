# CLAUDE.md

Follow **AGENTS.md** — it is the contract for every agent working in this repo. Every PR also gets an
independent review per **compass/REVIEW.md**. Key files: `compass/spec.json`, `compass/intent/`, `compass/handover.md`, `compass/guardrails.json`.

## Commands (each exits non-zero on failure)
- `npm test` — unit tests
- `node compass/check-spec.mjs` — traceability, approved intents, ADR log
- `node compass/check-guardrails.mjs main` — the CI guardrails check, run locally before pushing

## Lessons learned
When the same mistake (or review finding) happens twice, add one line here in the PR that fixes it — this is the
single place for lessons. Keep this file under one page.
- **Piped checks hide failures:** `npm test | grep …` exits with grep's status. Use `set -o pipefail` or run the check on its own.
- **The Compass portal writes `compass/spec.json` on main:** merge by requirement/test id, never take one side.
- **Branch every PR from fresh main.** Chained branches conflict after squash-merges.
- **Branch names follow the repo pattern from the first push** (`compass/f-xxx-req-xxx-short-name`, or `compass/f-xxx-short-name` while the requirements have no ids yet), never the session's suggested `claude/…` name.
- **Never trust an agent's own labels when its output is applied** (ids, "create" vs "update", which file): check them against the quotes, the change set and the repository. Three reviews of #69 found the same gap.
- **A security claim must name the write path it guards** (Firestore rules never see GitHub commits; dates and names in the repo are set by whoever commits). Two reviews of #74 found an overstated guarantee.
- **New F/REQ/TC ids must be free on main *and* every open branch** (`git fetch`, then grep each branch's spec.json; check-spec does not catch duplicate TC ids). Parallel sessions collided twice on F-013/REQ-020+ and on TC-101–103.
- **A conflict check compares with what the person saw, not what the page last loaded:** keep the base an edit started from across reloads. Two reviews of #182 found the same lost update.
- **"Closes #N" only in the build that meets every acceptance criterion of that issue;** earlier builds say "Part of #N" and name the build that closes it. Two reviews of #177 found it.
