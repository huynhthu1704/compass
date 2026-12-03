// ADR-028 — TC-004: "Closes: none — <who asked, where>" only for a requested follow-up with no new requirement or bug
// fix; every copy of the rule says the same.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\s+/g, ' '); // re-wrapping a paragraph does not change the rule
const LIMIT = 'a follow-up the Product Owner asked for (in chat or in a review) that adds no requirement and fixes no bug (a refactor, a review nit, a docs or process change)';
const RULE = `write \`Closes #<issue>\`; only ${LIMIT} may write \`Closes: none — <who asked, where>\` instead (ADR-028), and a new requirement or a bug always has its issue;`;
const HINT = `<!-- No issue? Only ${LIMIT}: Closes: none — <who asked, where> (ADR-028). A new requirement or a bug always has its issue. -->`;
const step5 = (s) => s.split('\n').find((l) => l.startsWith('5. **Pull request:**'));

test('TC-004 (ADR-028): AGENTS.md, the PR templates and REVIEW.md allow "Closes: none" only for a requested follow-up', () => {
  const repo = read('AGENTS.md');
  const fw = read('src/framework.ts').replace(/\\`/g, '`');
  assert.ok(step5(repo).includes(RULE), "the repo's AGENTS.md step 5 states the rule and its limit");
  assert.equal(step5(fw), step5(repo), 'the AGENTS.md the portal installs has the same step 5, word for word');
  assert.ok(read('.github/pull_request_template.md').includes(`Closes #\n${HINT}\n`), "the repo's PR template");
  assert.ok(fw.includes(`Closes #\n${HINT}\n`), 'the PR template the portal installs');
  assert.ok(flat(read('compass/REVIEW.md')).includes('`Closes #N` in the PR body (or `Closes: none — <who asked, where>` only for a follow-up the Product Owner asked for (in chat or in a review) that adds no requirement and fixes no bug, ADR-028; a new requirement or a bug without its issue is important)'), 'the reviewer accepts it only within the limit');
});
