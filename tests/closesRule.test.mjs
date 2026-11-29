// ADR-028 — TC-004: a follow-up with no issue writes "Closes: none — <who asked, where>", the same in every copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const RULE = 'write `Closes #<issue>` — or, for a follow-up the Product Owner asked for in chat or a review with no issue, `Closes: none — <who asked, where>` (ADR-028);';
const HINT = '<!-- No issue? Only for a follow-up the Product Owner asked for in chat or a review: Closes: none — <who asked, where> (ADR-028) -->';

test('TC-004 (ADR-028): AGENTS.md, the PR template and REVIEW.md allow "Closes: none" only for a requested follow-up', () => {
  assert.ok(read('AGENTS.md').includes(RULE), "the repo's AGENTS.md step 5");
  const fw = read('src/framework.ts').replace(/\\`/g, '`');
  assert.ok(fw.includes(RULE), 'the AGENTS.md the portal installs says the same');
  assert.ok(read('.github/pull_request_template.md').includes(`Closes #\n${HINT}\n`), "the repo's PR template");
  assert.ok(fw.includes(`Closes #\n${HINT}\n`), 'the PR template the portal installs');
  assert.match(read('compass/REVIEW.md'), /`Closes #N` in the PR body \(or `Closes: none — <who asked, where>` for a follow-up the Product Owner asked for\n\s+with no issue, ADR-028\)/, 'the reviewer accepts it');
});
