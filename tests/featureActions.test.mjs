// F-015 Feature and project actions follow the roles (REQ-127, REQ-044 AC5; ADR-029, design SCR-15) — TC-540.
// The check is pure (src/team.ts); the pages are read as text to show each button uses it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FEATURE_ACTION_ROLES, featureActionCheck, featureActionHint } from '../src/team.ts';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const ALL = ['PO', 'BA', 'DM', 'UX', 'Dev', 'QA', 'Ops', 'Admin'];
const RULES = { new: ['PO', 'BA'], archive: ['PO', 'DM'], delete: ['PO', 'Admin'] };
const HINTS = { new: 'Needs the PO or BA role', archive: 'Needs the PO or DM role', delete: 'Needs the PO or Admin role' };

test('TC-540 (REQ-127 AC1–AC3): add, archive and delete a feature follow the roles, with sign-in on and with picked roles', () => {
  assert.deepEqual(FEATURE_ACTION_ROLES, RULES);
  for (const [a, ok] of Object.entries(RULES)) {
    assert.equal(featureActionHint(a), HINTS[a]);
    for (const r of ALL) {
      const want = ok.includes(r) ? { allowed: true } : { allowed: false, hint: HINTS[a] };
      assert.deepEqual(featureActionCheck(a, 'team', [r]), want, `${a}: ${r} on the team`);
      if (r !== 'Admin') assert.deepEqual(featureActionCheck(a, 'picked', [r]), want, `${a}: ${r} picked`);
    }
    assert.deepEqual(featureActionCheck(a, 'team', [], true), { allowed: true }, `${a}: the super admin`);
    assert.equal(featureActionCheck(a, 'picked', [], true).allowed, false, `${a}: the super admin bypass needs the team source`);
    assert.deepEqual(featureActionCheck(a, 'open', []), { allowed: true }, `${a}: a local project while signed in has no role source`);
    assert.equal(featureActionCheck(a, 'team', []).allowed, false, `${a}: no roles on the team`);
  }
  assert.equal(featureActionCheck('new', 'picked', ['QA', 'BA']).allowed, true, 'BA among several picked roles');
  assert.equal(featureActionCheck('delete', 'team', ['DM', 'BA']).allowed, false, 'the DM archives but does not delete');
});

test('TC-540 (REQ-127, REQ-044 AC5): each page disables its button with the hint, and the action checks again', () => {
  const overview = read('src/pages/Overview.tsx');
  assert.match(overview, /useFeatureAction\(p, 'new'\)/);
  assert.match(overview, /disabled=\{!add\.allowed\} aria-describedby=\{add\.allowed \? undefined : 'new-feature-hint'\}[\s\S]*?>\+ New feature</);
  assert.match(overview, /if \(!featureActionState\(p, 'new'\)\.allowed\) throw new Error\(NOT_ALLOWED\)/, 'createFeature refuses too');
  assert.match(overview, /onClick=\{\(\) => run\(async \(\) => \{ const id = createFeature\(/, 'the refusal is shown, not lost in the console');
  assert.match(overview, /className="action-card recommended" disabled=\{!add\.allowed\} aria-describedby=\{add\.allowed \? undefined : 'first-feature-hint'\}/, 'the empty board\'s "Add your first feature" too');
  assert.equal([...overview.matchAll(/setAdding\(true\)/g)].length, 2, 'no other way to open the form');
  const feature = read('src/pages/Feature.tsx');
  assert.match(feature, /useFeatureAction\(p, 'archive'\), del = useFeatureAction\(p, 'delete'\)/);
  assert.match(feature, /disabled=\{!archive\.allowed\}[\s\S]*?featureActionState\(p, 'archive'\)\.allowed && setF/);
  assert.match(feature, /disabled=\{!del\.allowed\} aria-describedby=\{del\.allowed \? undefined : 'delete-hint'\}[\s\S]*?>Delete feature</);
  assert.match(feature, /id="archive-hint"/); assert.match(feature, /id="delete-hint"/);
  const dialog = read('src/components/DeleteFeatureDialog.tsx');
  assert.match(dialog, /aria-describedby=\{allowed\.allowed \? undefined : 'delete-role-hint'\}/);
  assert.match(dialog, /canConfirmDelete\(typed, fid\) && !busy && !needsGitHub && allowed\.allowed/, 'the typed confirmation stays (REQ-016) and the roles are checked again');
  // REQ-044 AC5: with sign-in on, only a super admin (with their creator token) switches on GitHub Pages.
  const release = read('src/pages/Release.tsx');
  assert.match(release, /const pagesToken = sharedMode \? \(session\.superAdmin \? store\.raw\(\)\.settings\.githubToken : undefined\) : token;/);
  assert.match(release, /'Ask a super admin to switch on GitHub Pages'/);
});
