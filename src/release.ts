// F-015 Release: tag the merged changes and publish their notes, without merging (REQ-126; ADR-029, design SCR-14).
// Live projects read everything from GitHub (merged pull requests since the last published release, open Compass pull
// requests, the draft release that holds the shared notes) and from the Firebase approval records (who merged, Self-reviewed),
// so every person and device sees the same page. The demo and local projects are simulated from this browser's data.
// Where it is enforced: with sign-in on, Firestore refuses a release record from someone without DM or PO (or the super
// admin). Tagging, publishing and the draft notes are GitHub calls with the shared work token, which Firestore never sees:
// the role checks for them are the portal's, and the audit line at the end of the notes is the trace, not a guarantee.
import { myRoles, recordApproval } from './approvals';
import { loadApprovalEvidence, projectKey } from './firebase';
import { github } from './github';
import { getP, nextVersion } from './harness';
import { canEditNotes, lastPublished, mergedLabel, notMergedYet, NOTHING_TO_RELEASE, prItem, releaseRows, type ReleaseRow } from './releaseList';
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
  const [releases, closed, openPRs, evidence] = await Promise.all([
    github.releases(t, repo), github.closedPRs(t, repo, repo.defaultBranch), github.listPRs(t, repo, 'open'),
    team ? loadApprovalEvidence(projectKey(repo)).catch(() => null) : Promise.resolve(undefined),
  ]);
  const last = lastPublished(releases);
  const tag = nextVersion(releases.filter((r) => !r.draft).map((r) => r.tag_name));
  const draft = releases.find((r) => r.draft && r.tag_name === tag);
  const mergedHere = p.runs.filter((r) => r.merged && r.prNumber).map((r) => r.prNumber!);
  return {
    live: true, tag, since: last?.at,
    rows: releaseRows(closed, evidence?.records || [], last?.at ?? null, repo.defaultBranch, mergedHere),
    open: notMergedYet(openPRs).map((n) => `#${n}`),
    ...(draft ? { draft: { id: draft.id, body: draft.body || '' } } : {}),
    ...(evidence === null ? { recordsFailed: true } : {}),
  };
}

/** REQ-126 AC3: saves the notes as the GitHub draft release of `tag` (DM, PO or Ops). Returns the draft's id.
 *  In the demo and local projects there is no GitHub: the notes stay on this page until the release. */
export async function saveNotes(p: Project, data: ReleaseData, body: string): Promise<{ id: number; body: string } | undefined> {
  const me = myRoles(p), ok = canEditNotes(me.source, me.roles, me.superAdmin);
  if (!ok.allowed) throw new Error(ok.hint);
  if (!data.live) return undefined;
  const t = needToken(p), repo = p.repo!;
  const rel = data.draft ? await github.updateRelease(t, repo, data.draft.id, { body }) : await github.createRelease(t, repo, data.tag, data.tag, body, true);
  return { id: rel.id, body };
}

/** REQ-126 AC4: records the release approval (DM or PO, or the super admin), then tags the version and publishes the
 *  notes. It never merges a pull request. Marks the released runs done and adds the release to this project. */
export async function publishRelease(pid: string, data: ReleaseData, notes: string, onStep: (s: string) => void): Promise<string> {
  const p = getP(pid);
  if (!data.rows.length) throw new Error(NOTHING_TO_RELEASE);
  const rec = await recordApproval(p, 'release', data.rows.filter((r) => r.number).map((r) => prItem(r.number)));
  const by = rec?.text;
  const prs = data.rows.map((r) => r.number).filter(Boolean);
  const body = withAudit(notes, gateAudit(by));
  let url = '', date = now();
  if (data.live) {
    const t = needToken(p), repo = p.repo!;
    onStep(`Tagging ${data.tag} on ${repo.defaultBranch} and publishing the release notes`);
    const rel = data.draft ? await github.updateRelease(t, repo, data.draft.id, { body, draft: false }) : await github.createRelease(t, repo, data.tag, data.tag, body, false);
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
