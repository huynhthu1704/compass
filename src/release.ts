// F-015 Release: tag the merged changes and publish their notes, without merging (REQ-126; ADR-029, design SCR-14).
// Live projects read everything from GitHub (merged pull requests since the last published release, open Compass pull
// requests, the draft release that holds the shared notes) and from the Firebase approval records (who merged, Self-reviewed),
// so every person and device sees the same page. The demo and local projects are simulated from this browser's data.
// Where it is enforced: with sign-in on, Firestore refuses a release record from someone without DM or PO (or the super
// admin). Tagging, publishing and the draft notes are GitHub calls with the shared work token, which Firestore never sees:
// the role checks for them are the portal's, and the audit line at the end of the notes is the trace, not a guarantee.
import { myRoles, recordApproval } from './approvals';
import { loadApprovalEvidence, projectKey } from './firebase';
import { github, GitHubError } from './github';
import { getP, nextVersion } from './harness';
import { canEditNotes, EMPTY_NOTES, lastPublished, notesToPublish, mergedLabel, notMergedYet, NOTHING_TO_RELEASE, prItem, releaseAction, releaseHistory, releaseRows, stripAudit, type HistoryRow, type ReleaseRow } from './releaseList';
import { now, store } from './store';
import { withAudit } from './team';
import { gateAudit, missingToken, tokenFor } from './token';
import type { Project } from './types';

export interface ReleaseData {
  live: boolean;
  tag: string;                       // the next version
  rows: ReleaseRow[];                // merged since the last release (REQ-126 AC1)
  open: string[];                    // "#12" — Compass pull requests not merged yet (AC2)
  draft?: { id: number; body: string }; // the shared draft notes for `tag` (AC3)
  since?: string;                    // the last published release
  recordsFailed?: boolean;           // the Firebase records could not be read: "Merged by" unknown
  head?: string;                     // the default branch's commit when the list was read: the tag goes there
  cut?: boolean;                     // more than 1000 closed pull requests or commits: the list may be incomplete
  history?: HistoryRow[];            // the published releases, from GitHub: the same on every device
  tagMissing?: string;               // the last release's tag is gone: everything merged is listed
}

const needToken = (p: Project) => { const t = tokenFor(p); if (!t) throw new Error(missingToken(p) || 'Connect GitHub on Connections to release this project.'); return t; };

/** Everything Release shows. A GitHub project is never simulated: without a token it stops. */
export async function loadRelease(p: Project): Promise<ReleaseData> {
  if (p.demo || !p.repo) {
    const coder = p.runs.filter((r) => r.agent === 'coder' && r.status === 'approved');
    return {
      live: false, tag: nextVersion(p.releases.map((r) => r.tag)),
      rows: coder.filter((r) => r.merged).map((r) => ({ number: r.prNumber || 0, title: r.goal, url: r.prUrl || '', mergedAt: r.merged!.at, ...(r.merged!.by ? { by: r.merged!.by } : {}), inCompass: true, self: !!r.review?.self })),
      open: coder.filter((r) => !r.merged).map((r) => (r.prNumber ? `#${r.prNumber}` : r.goal)),
    };
  }
  const t = needToken(p), repo = p.repo;
  const team = myRoles(p).source === 'team';
  // The release is the commits from the last release's tag up to the head read here: the tag goes exactly at that head,
  // and the list holds exactly the pull requests merged in those commits. One merged later is listed next time.
  const head = await github.branchHead(t, repo, repo.defaultBranch);
  const releases = await github.releases(t, repo);
  const last = lastPublished(releases);
  // A deleted tag (404): list everything merged, as for the first release, and say so.
  const range = last ? await github.compare(t, repo, last.tag, head).catch((e) => { if (e instanceof GitHubError && e.status === 404) return null; throw e; }) : null;
  const [closed, openPRs, evidence] = await Promise.all([
    github.closedPRs(t, repo, repo.defaultBranch, range?.baseDate), github.listPRs(t, repo, 'open'),
    team ? loadApprovalEvidence(projectKey(repo)).catch(() => null) : Promise.resolve(undefined),
  ]);
  // The first release has no tag to start from: everything merged, except commits pushed after `head` (read after the list).
  const later = range ? null : await github.compare(t, repo, head, repo.defaultBranch);
  const tag = nextVersion(releases.filter((r) => !r.draft).map((r) => r.tag_name));
  const draft = releases.find((r) => r.draft && r.tag_name === tag);
  // Merged in Compass on this browser (sign-in off: no records): mergeRun logs "Squash-merged #n". Older runs could hold a
  // `merged` noticed on GitHub, without that step (before REQ-126); they read "Merged on GitHub".
  const mergedHere = evidence ? [] : p.runs.filter((r) => r.merged && r.prNumber && r.steps.some((s) => s.title.startsWith('Squash-merged #'))).map((r) => r.prNumber!);
  return {
    live: true, tag, since: last?.at, head, history: releaseHistory(releases), ...(last && !range ? { tagMissing: last.tag } : {}), ...(closed.cut || range?.cut ? { cut: true } : {}),
    rows: releaseRows(closed.prs, evidence?.records || [], range ? { in: range.shas } : { out: later!.shas }, repo.defaultBranch, mergedHere),
    open: notMergedYet(openPRs).map((n) => `#${n}`),
    ...(draft ? { draft: { id: draft.id, body: draft.body || '' } } : {}),
    ...(evidence === null ? { recordsFailed: true } : {}),
  };
}

/** REQ-126 AC3: saves the notes as the GitHub draft release of `tag` (DM, PO or Ops). Returns the draft's id.
 *  In the demo and local projects there is no GitHub: the notes stay on this page until the release. */
/** `base`: the draft body the person's edit started from (null: there was no draft). A save is refused when the draft on
 *  GitHub is no longer that base, even after the page reloaded, so an edit never overwrites notes its author has not seen. */
export async function saveNotes(p: Project, data: ReleaseData, body: string, base: string | null = data.draft ? data.draft.body : null): Promise<{ id: number; body: string } | undefined> {
  const me = myRoles(p), ok = canEditNotes(me.source, me.roles, me.superAdmin);
  if (!ok.allowed) throw new Error(ok.hint);
  if (!data.live) return undefined;
  const t = needToken(p), repo = p.repo!;
  // Read again: someone may have saved the first draft, or released this version, since this page loaded.
  const act = releaseAction(await github.releases(t, repo), data.tag, base);
  if ('refuse' in act) throw new Error(act.refuse);
  const rel = 'update' in act ? await github.updateRelease(t, repo, act.update, { body }) : await github.createRelease(t, repo, data.tag, data.tag, body, true, data.head);
  return { id: rel.id, body };
}

/** REQ-126 AC4: records the release approval (DM or PO, or the super admin), then tags the version and publishes the
 *  notes. It never merges a pull request. Marks the released runs done and adds the release to this project. */
export async function publishRelease(pid: string, data: ReleaseData, edited: string | null, onStep: (s: string) => void, base: string | null = data.draft ? data.draft.body : null): Promise<string> {
  const p = getP(pid);
  if (!data.rows.length) throw new Error(NOTHING_TO_RELEASE);
  // Read again before anything is recorded: a second click (another tab or person) must not overwrite a published
  // release, and a draft saved since this page loaded is the one published, not left behind.
  const act = data.live ? releaseAction(await github.releases(needToken(p), p.repo!), data.tag, base) : null;
  if (act && 'refuse' in act) throw new Error(act.refuse);
  if (!notesToPublish(edited, act && 'update' in act ? act : data.draft || null, data.rows, data.tag).trim()) throw new Error(EMPTY_NOTES);
  const rec = await recordApproval(p, 'release', data.rows.filter((r) => r.number).map((r) => prItem(r.number)));
  const by = rec?.text;
  const prs = data.rows.map((r) => r.number).filter(Boolean);
  const notes = notesToPublish(edited, act && 'update' in act ? act : data.draft || null, data.rows, data.tag);
  const body = withAudit(stripAudit(notes), gateAudit(by)); // the publisher's own line, never one typed into the draft
  let url = '', date = now();
  if (data.live) {
    const t = needToken(p), repo = p.repo!;
    onStep(`Tagging ${data.tag} on ${repo.defaultBranch} and publishing the release notes`);
    // Tagged at the commit the list was read at: a pull request merged since then waits for the next release.
    const at = data.head || repo.defaultBranch;
    const rel = act && 'update' in act ? await github.updateRelease(t, repo, act.update, { body, draft: false, target_commitish: at }) : await github.createRelease(t, repo, data.tag, data.tag, body, false, at);
    url = rel.html_url; date = rel.published_at || date;
  } else {
    for (const r of data.rows) onStep(`${r.number ? `#${r.number}` : r.title}: ${mergedLabel(r)}`);
    onStep(`Tag ${data.tag} and publish the notes (simulated)`);
  }
  const ids = new Set(p.runs.filter((r) => r.agent === 'coder' && (data.live ? r.prNumber && prs.includes(r.prNumber) : r.merged && r.status === 'approved')).map((r) => r.id));
  store.update(pid, (x) => ({
    ...x,
    runs: x.runs.map((r) => (ids.has(r.id) ? { ...r, status: 'done' } : r)),
    releases: [{ tag: data.tag, name: data.tag, url, date, prs, featureIds: [...new Set(x.runs.filter((r) => ids.has(r.id)).map((r) => r.featureId || ''))].filter(Boolean), ...(by ? { approvedBy: by } : {}) }, ...x.releases],
  }));
  return data.tag;
}
