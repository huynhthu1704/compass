// F-015 Release from GitHub and Firebase (REQ-126, REQ-124 AC3, REQ-125 AC5, REQ-129) — TC-543.
// src/releaseList.ts is pure (it imports only the pure src/team.ts), so Node 22 runs it directly.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { branchIds, canEditNotes, draftNotes, EMPTY_NOTES, lastPublished, NOTES_CHANGED, notesToPublish, releaseAction, releaseHistory, mergedLabel, mergeInfo, notMergedYet, NOT_MERGED_NOTICE, NOTHING_TO_RELEASE, prItem, releaseRows, runItem, stripAudit } from '../src/releaseList.ts';
import { isOverride } from '../src/team.ts';

const pr = (number, merged_at, ref = `compass/f-001-req-00${number}`, base = 'main') => ({ number, title: `Change ${number}`, html_url: `https://github.com/o/r/pull/${number}`, merged_at, merge_commit_sha: merged_at && `sha${number}`, head: { ref }, base: { ref: base } });
const rec = (gate, email, role, items) => ({ gate, email, role, items });

test('TC-543 (REQ-126 AC1, REQ-124 AC3, REQ-125 AC5): merged since the last release, with who merged and Self-reviewed', () => {
  assert.equal(prItem(42), 'PR#42');
  const releases = [
    { tag_name: 'v0.3.0', draft: true, published_at: null },
    { tag_name: 'v0.2.0', draft: false, published_at: '2026-12-01T10:00:00Z' },
    { tag_name: 'v0.1.0', draft: false, published_at: '2026-11-01T10:00:00Z' },
  ];
  assert.deepEqual(lastPublished(releases), { tag: 'v0.2.0', at: '2026-12-01T10:00:00Z' }, 'drafts do not count');
  assert.equal(lastPublished([{ tag_name: 'v0.1.0', draft: true, published_at: null }]), null);

  const records = [
    rec('build', 'dev@example.com', 'Dev', ['REQ-001']),
    rec('review', 'Dev@Example.com', 'Dev', ['REQ-001', 'PR#1']),
    rec('merge', 'dev@example.com', 'Dev', ['REQ-001', 'PR#1']),
    rec('build', 'dev@example.com', 'Dev', ['REQ-002']),
    rec('review', 'dev2@example.com', 'Dev', ['REQ-002', 'PR#2']),
    rec('merge', 'boss@example.com', 'super admin', ['REQ-002', 'PR#2']),
  ];
  assert.deepEqual(mergeInfo(1, records), { by: 'dev@example.com (Dev)', self: true }, 'the Dev who built it reviewed it');
  assert.deepEqual(mergeInfo(2, records), { by: 'boss@example.com (super admin)', self: false }, 'another Dev reviewed it');
  assert.ok(isOverride(mergeInfo(2, records).by), 'a super admin merge is an override (REQ-129)');
  assert.deepEqual(mergeInfo(3, records), { self: false }, 'no records: merged on GitHub');
  assert.deepEqual(mergeInfo(1, []), { self: false }, 'sign-in off: no records');
  assert.equal(mergeInfo(12, [rec('merge', 'x@example.com', 'Dev', ['PR#1'])]).by, undefined, 'PR#1 is not PR#12');

  const prs = [pr(1, '2026-12-03T10:00:00Z'), pr(2, '2026-12-04T10:00:00Z'), pr(3, '2026-12-05T10:00:00Z', 'feature/x'),
    pr(4, null), pr(5, '2026-11-20T10:00:00Z'), pr(6, '2026-12-05T11:00:00Z', 'compass/x', 'develop'), pr(7, '2026-12-02T10:00:00Z')];
  const rows = releaseRows(prs, records, { in: ['sha1', 'sha2', 'sha3', 'sha6', 'sha7'] }, 'main', [7]);
  assert.deepEqual(rows.map((r) => r.number), [3, 2, 1, 7], 'merged into main since the last release, newest first; closed unmerged and older ones left out');
  assert.deepEqual(rows.map(mergedLabel), ['Merged on GitHub', 'Merged by boss@example.com (super admin)', 'Merged by dev@example.com (Dev)', 'Merged in Compass']);
  assert.deepEqual(rows.map((r) => r.self), [false, false, true, false]);
  assert.equal(releaseRows(prs, [], {}, 'main').length, 5, 'no release yet: everything merged into main');
  assert.equal(releaseRows([], records, {}, 'main').length, 0);
});

test('TC-543 (REQ-126 AC2, AC3, AC5): open Compass pull requests, who edits the notes, nothing to release', () => {
  assert.deepEqual(notMergedYet([{ number: 8, head: { ref: 'compass/f-001-req-008-x' } }, { number: 9, head: { ref: 'dependabot/npm' } }]), [8]);
  assert.equal(NOT_MERGED_NOTICE, 'Not merged yet: a Dev merges it after the code review (REQ-125)');
  assert.equal(NOTHING_TO_RELEASE, 'Nothing to release yet — merge a reviewed pull request first');
  for (const r of ['DM', 'PO', 'Ops']) {
    assert.deepEqual(canEditNotes('team', [r]), { allowed: true }, `${r} on the team`);
    assert.deepEqual(canEditNotes('picked', [r]), { allowed: true }, `${r} picked`);
  }
  for (const r of ['BA', 'UX', 'Dev', 'QA', 'Admin']) assert.deepEqual(canEditNotes('team', [r]), { allowed: false, hint: 'Needs the DM, PO or Ops role' }, r);
  assert.equal(canEditNotes('team', [], true).allowed, true, 'the super admin');
  assert.equal(canEditNotes('picked', [], true).allowed, false, 'the super admin bypass needs the team source');
  assert.equal(canEditNotes('open', []).allowed, true, 'a local project while signed in');
  const notes = draftNotes('v0.3.0', [{ number: 2, title: 'Share a trip' }, { number: 1, title: 'Sign in' }]);
  assert.match(notes, /^## v0\.3\.0\n\n- Share a trip \(#2\)\n- Sign in \(#1\)\n/);
});

test('TC-543 (REQ-124 AC3, REQ-125 AC5, REQ-126 AC1/AC4): self-review per run, GitHub merges, ids and the audit line', () => {
  assert.equal(runItem('r1'), 'RUN#r1');
  // Two runs of the same requirement: Ann built run a, Bob built run b and reviewed run a — not a self-review.
  const records = [
    rec('build', 'ann@example.com', 'Dev', ['REQ-001', 'RUN#a']),
    rec('build', 'bob@example.com', 'Dev', ['REQ-001', 'RUN#b']),
    rec('review', 'bob@example.com', 'Dev', ['REQ-001', 'RUN#a', 'PR#1']),
    rec('review', 'bob@example.com', 'Dev', ['REQ-001', 'RUN#b', 'PR#2']),
  ];
  assert.equal(mergeInfo(1, records).self, false, 'Bob reviewed Ann\'s run of the same requirement');
  assert.equal(mergeInfo(2, records).self, true, 'Bob reviewed his own run');
  // Records written before runs were named: the old rule, against build records without a run only.
  const legacy = [rec('build', 'bob@example.com', 'Dev', ['REQ-001', 'RUN#b']), rec('review', 'bob@example.com', 'Dev', ['REQ-001', 'PR#3'])];
  assert.equal(mergeInfo(3, legacy).self, false, 'a named build record is never matched by items alone');
  assert.equal(mergeInfo(3, [rec('build', 'bob@example.com', 'Dev', ['REQ-001']), legacy[1]]).self, true, 'legacy records still match');
  // A run build-approved before runs were named, reviewed after: no build record names RUN#c, so the items rule decides.
  const inFlight = [rec('build', 'bob@example.com', 'Dev', ['REQ-001']), rec('review', 'bob@example.com', 'Dev', ['REQ-001', 'RUN#c', 'PR#5'])];
  assert.equal(mergeInfo(5, inFlight).self, true, 'a pull request open when runs got named is still Self-reviewed');
  assert.equal(mergeInfo(5, [rec('build', 'ann@example.com', 'Dev', ['REQ-001']), inFlight[1]]).self, false);

  // A pull request merged on GitHub is never "Merged in Compass", even when the run exists here (REQ-125 AC5).
  const rows = releaseRows([pr(4, '2026-12-05T10:00:00Z', 'compass/f-002-req-004-req-005-share')], [], {}, 'main', []);
  assert.equal(mergedLabel(rows[0]), 'Merged on GitHub');
  assert.equal(rows[0].ids, 'F-002 · REQ-004, REQ-005');
  assert.equal(branchIds('feature/x'), '');
  assert.equal(branchIds('compass/f-015-share'), 'F-015');

  // The publisher's audit line replaces any typed into the shared draft.
  assert.equal(stripAudit('## v1\n\n- A (#1)\nMade in Compass by eve@example.com (PO)\n'), '## v1\n\n- A (#1)');
});

test('TC-543 (REQ-126 AC1, AC4): a release holds commits, not times — a merge after the page was read is listed next time', () => {
  // The DM reads the page at head H1 (#1, #2 merged). #7 is merged before the DM clicks Release: the tag goes at H1.
  const prs = [pr(1, '2026-12-05T09:00:00Z'), pr(2, '2026-12-05T09:30:00Z'), pr(7, '2026-12-05T10:05:00Z')];
  const first = releaseRows(prs, [], { out: ['sha7'] }, 'main');
  assert.deepEqual(first.map((r) => r.number), [2, 1], 'first release: commits pushed after the head are left out');
  // The next release compares the v0.1.0 tag (H1) with the new head: #7 is listed, though merged before v0.1.0 was published.
  const next = releaseRows(prs, [], { in: ['sha7'] }, 'main');
  assert.deepEqual(next.map((r) => r.number), [7]);
  assert.deepEqual(releaseRows([{ ...pr(8, '2026-12-05T11:00:00Z'), merge_commit_sha: null }], [], { in: ['sha8'] }, 'main'), [], 'no merge commit: not in the range');
});

test('TC-543 (REQ-126 AC1, AC3, AC4, REQ-129): the last release by version, a fresh look before saving or publishing, history from GitHub', () => {
  const rel = (tag_name, published_at, draft = false, extra = {}) => ({ id: tag_name.length * 10 + (draft ? 1 : 0), tag_name, published_at, draft, html_url: `https://github.com/o/r/releases/tag/${tag_name}`, ...extra });
  // A v0.1.1 hotfix published after v0.2.0 is not where the next list starts: the highest version is.
  assert.deepEqual(lastPublished([rel('v0.2.0', '2026-12-01T10:00:00Z'), rel('v0.1.1', '2026-12-02T10:00:00Z')]), { tag: 'v0.2.0', at: '2026-12-01T10:00:00Z' });
  assert.deepEqual(lastPublished([rel('nightly', '2026-12-02T10:00:00Z'), rel('v0.1.0', '2026-11-01T10:00:00Z')]).tag, 'v0.1.0', 'a version tag first');
  assert.equal(lastPublished([rel('nightly', '2026-12-02T10:00:00Z')]).tag, 'nightly', 'no version tag at all: the latest');

  // Saving and publishing read the releases again: a version released meanwhile is refused; a draft saved meanwhile is updated.
  assert.deepEqual(releaseAction([rel('v0.2.0', '2026-12-05T10:00:00Z')], 'v0.2.0', null), { refuse: 'v0.2.0 was already released — refresh the page' });
  assert.deepEqual(releaseAction([rel('v0.2.0', null, true, { id: 7, body: 'Ops notes' })], 'v0.2.0', 'Ops notes'), { update: 7, body: 'Ops notes' }, 'the draft this page showed');
  assert.deepEqual(releaseAction([rel('v0.2.0', null, true, { id: 7, body: 'Ops notes\r\n' })], 'v0.2.0', 'Ops notes').update, 7, 'line endings do not count as a change');
  assert.deepEqual(releaseAction([rel('v0.2.0', null, true, { id: 7, body: 'Ops notes v2' })], 'v0.2.0', 'Ops notes'), { refuse: NOTES_CHANGED }, 'saved again on another device: never overwritten');
  assert.deepEqual(releaseAction([rel('v0.2.0', null, true, { id: 7, body: 'Ops notes' })], 'v0.2.0', null), { refuse: NOTES_CHANGED }, 'a first draft saved elsewhere is shown before anything is published');
  assert.deepEqual(releaseAction([rel('v0.1.0', '2026-11-01T10:00:00Z')], 'v0.2.0', null), { create: true });
  // The notes published: the publisher's edit, else the draft as it is now, else the first draft from the list.
  const rows = [{ number: 2, title: 'Share a trip' }];
  assert.equal(notesToPublish('Mine', { body: 'Ops notes' }, rows, 'v0.2.0'), 'Mine');
  assert.equal(notesToPublish(null, { body: 'Ops notes' }, rows, 'v0.2.0'), 'Ops notes', 'the draft the page showed');
  assert.match(notesToPublish(null, null, rows, 'v0.2.0'), /^## v0\.2\.0\n\n- Share a trip \(#2\)/);
  assert.equal(notesToPublish(null, { body: '' }, rows, 'v0.2.0'), '', 'an emptied draft stays empty, as the page shows it');
  assert.equal(EMPTY_NOTES, 'The release notes are empty — write what is in this release first');

  // An edit keeps the draft it started from, across a Refresh: the DM edits D1, Ops saves D2, the DM is refused, refreshes
  // (the page now loads D2) and saves again — still refused, because the edit was based on D1.
  const d2 = [rel('v0.2.0', null, true, { id: 7, body: 'D2' })];
  const base = 'D1'; // stored when "Edit notes" was clicked
  assert.deepEqual(releaseAction(d2, 'v0.2.0', base), { refuse: NOTES_CHANGED }, 'before the refresh');
  assert.deepEqual(releaseAction(d2, 'v0.2.0', base), { refuse: NOTES_CHANGED }, 'after the refresh: the base is the edit\'s, not the reloaded draft');
  assert.deepEqual(releaseAction(d2, 'v0.2.0', 'D2').update, 7, 'after Cancel and a new edit of D2');
  const page = readFileSync(new URL('../src/pages/Release.tsx', import.meta.url), 'utf8');
  assert.match(page, /onClick=\{\(\) => \{ setBase\(data\.draft \? data\.draft\.body : null\); setNotes\(text\); \}\}>Edit notes</, 'the base is taken when the edit starts');
  assert.match(page, /saveNotes\(p, data!, text, baseNow\(\)\)/);
  assert.match(page, /publishRelease\(p\.id, data!, notes \?\? kept, \(s\) => setLog\(\(l\) => \[\.\.\.l, s\]\), baseNow\(\)\)/);

  // The history is read from GitHub: every device shows the same, with the Override badge from the audit line.
  const hist = releaseHistory([
    rel('v0.3.0', null, true, { body: 'draft' }),
    rel('v0.1.0', '2026-11-01T10:00:00Z', false, { body: '- A (#1)\n\nMade in Compass by dm@example.com (DM)' }),
    rel('v0.2.0', '2026-12-01T10:00:00Z', false, { body: '- B (#2)\n- C (#3)\n- B again (#2)\n\nMade in Compass by boss@example.com (super admin)' }),
    rel('v0.0.1', '2026-10-01T10:00:00Z', false, { body: null }),
  ]);
  assert.deepEqual(hist.map((h) => [h.tag, h.prs, h.by]), [['v0.2.0', [2, 3], 'boss@example.com (super admin)'], ['v0.1.0', [1], 'dm@example.com (DM)'], ['v0.0.1', [], undefined]]);
  assert.ok(isOverride(hist[0].by) && !isOverride(hist[1].by), 'REQ-129 on releases from every device');

  // Several merge records for one pull request (an attempt GitHub refused, then a second one): the latest by server time.
  const recs = [rec('merge', 'b@example.com', 'Dev', ['PR#9']), rec('merge', 'a@example.com', 'Dev', ['PR#9'])];
  recs[0].at = '2026-12-05T11:00:00.000Z'; recs[1].at = '2026-12-05T10:00:00.000Z';
  assert.equal(mergeInfo(9, recs).by, 'b@example.com (Dev)', 'the order Firestore returns them in does not matter');
});
