// F-015 Code review and merge by a developer (REQ-124, REQ-125; ADR-029, design SCR-12).
// After a coding run opened its pull request, a Dev approves the code review once the independent review (compass/REVIEW.md)
// says APPROVE for the PR head, then merges it once CI is green. The merge goes live through the deploy workflow.
// Where it is enforced: with sign-in on, Firestore refuses a review or merge record from someone without Dev (TC-533).
// The GitHub merge itself is a call with the shared work token, which Firestore never sees: the checks below are the
// portal's, and the REQ-042 audit line is the trace, not a guarantee. The merge record is written before the merge, so it
// records the attempt: a merge GitHub then refuses leaves a record behind (as Release does).
// The review verdict comes from GitHub issue comments: a review comment counts only when GitHub says its author has write
// access to the repository (admin, maintain or write); anyone else's, or one whose check fails, is ignored.
// A project on GitHub is never simulated: without a token it stops. Only the demo and local projects are simulated.
import { recordApproval } from './approvals';
import { specFiles } from './framework';
import { github } from './github';
import { blocked } from './guardrails';
import { getP, patchRun, step } from './harness';
import { getSession } from './firebase';
import { prItem, runItem } from './releaseList';
import { now, store } from './store';
import { canWriteRepo, ciState, CLOSED_HINT, ignoredReviews, independentReview, isReviewComment, recordItems, reviewCovers, selfReviewed, withAudit, type CiState, type ReviewVerdict } from './team';
import { gateAudit, missingToken, tokenFor } from './token';
import type { Project, Run } from './types';

export interface ReviewStatus { live: boolean; verdict: ReviewVerdict; body?: string; ci: CiState; headSha?: string; merged: boolean; closed?: boolean; ignored?: number }

/** A coding run that can be reviewed and merged here: its pull request on a GitHub project, or any approved coding run in
 *  the demo or a local project (simulated). A demo-mode change on a real repository has no pull request and never merges.
 *  A released run ("done") still shows the card, in its merged state. */
export function canReviewHere(p: Pick<Project, 'repo' | 'demo'>, r: Pick<Run, 'agent' | 'status' | 'prNumber'>): boolean {
  if (r.agent !== 'coder' || (r.status !== 'approved' && r.status !== 'done')) return false;
  return !p.repo || !!p.demo || !!r.prNumber;
}

/** The items of a review or merge record: the run's items and its pull request ("PR#<n>"), so Release can show who
 *  merged it and whether it was self-reviewed on every device (REQ-126 AC1). */
const prItems = (r: Run) => [...recordItems(r), runItem(r.id), ...(r.prNumber ? [prItem(r.prNumber)] : [])];

/** True for a pull request on GitHub: always checked live, never simulated (REQ-125 AC4). */
const onGitHub = (p: Project, r: Run) => !p.demo && !!p.repo && !!r.prNumber;

/** The pull request's state: head, merged, CI and the latest independent review. In the demo and for local projects the
 *  run's own scorecard stands in for the review (a blocking guardrail asks for changes) and CI counts as green. */
export async function reviewStatus(p: Project, r: Run): Promise<ReviewStatus> {
  if (!onGitHub(p, r)) return { live: false, verdict: blocked(r.guardrails) ? 'changes' : 'approve', ci: 'green', merged: !!r.merged || r.status === 'done' };
  const t = tokenFor(p);
  if (!t) throw new Error(missingToken(p) || 'Connect GitHub on Connections to review and merge this pull request.');
  const repo = p.repo!;
  const pr = await github.getPR(t, repo, r.prNumber!);
  const [comments, checks] = await Promise.all([github.issueComments(t, repo, r.prNumber!), github.checks(t, repo, pr.head.sha)]);
  const logins = [...new Set(comments.filter((c) => isReviewComment(c.body) && c.user?.login).map((c) => c.user!.login))];
  const perms = new Map(await Promise.all(logins.map(async (l) => [l, canWriteRepo(await github.collaboratorPermission(t, repo, l).catch(() => null))] as const)));
  const marked = comments.map((c) => ({ body: c.body, write: !!c.user && perms.get(c.user.login) === true }));
  const rev = independentReview(marked, pr.head.sha), ignored = ignoredReviews(marked);
  return { live: true, verdict: rev.verdict, body: rev.body, ci: ciState(checks), headSha: pr.head.sha, merged: pr.merged, ...(!pr.merged && pr.state === 'closed' ? { closed: true } : {}), ...(ignored ? { ignored } : {}) };
}

/** REQ-124: the Dev approves the code review. The review must say APPROVE for the current head; the approval is recorded
 *  first (Firestore refuses it without Dev); Self-reviewed when the same email started the build (AC3). */
export async function approveCodeReview(pid: string, rid: string): Promise<string> {
  const p = getP(pid), r = p.runs.find((x) => x.id === rid)!;
  if (!canReviewHere(p, r)) throw new Error('This run has no pull request to review.');
  const st = await reviewStatus(p, r);
  if (st.merged) throw new Error('Already merged.');
  if (st.closed) throw new Error(CLOSED_HINT);
  if (st.verdict !== 'approve') throw new Error(st.verdict === 'changes' ? 'The independent review asks for changes' : st.verdict === 'stale' ? 'The independent review is for an older commit' : 'Waiting for the independent review');
  const rec = await recordApproval(p, 'review', prItems(r));
  const email = rec ? getSession().email : undefined;
  const self = selfReviewed(r.approval?.email, email);
  patchRun(pid, rid, (x) => ({ ...x, review: { ...(rec ? { by: rec.text, email } : {}), at: now(), ...(st.headSha ? { sha: st.headSha } : {}), ...(self ? { self } : {}) } }));
  step(pid, rid, 'approval', `Code review approved${rec ? ` by ${rec.text}` : ''}${self ? ' · Self-reviewed' : ''}`, st.headSha ? `Covers ${st.headSha.slice(0, 7)}` : undefined, { ok: true });
  return self ? 'Code review approved — marked Self-reviewed.' : 'Code review approved.';
}

/** REQ-125: the Dev merges a pull request whose code review covers its head and whose CI is green. Records the merge
 *  approval, squash-merges, marks the requirements Done and commits the spec (the push deploys to GitHub Pages). */
export async function mergeRun(pid: string, rid: string): Promise<string> {
  const p = getP(pid), r = p.runs.find((x) => x.id === rid)!;
  if (!canReviewHere(p, r)) throw new Error('This run has no pull request to merge.');
  if (r.merged || r.status === 'done') throw new Error('Already merged.');
  const st = await reviewStatus(p, r);
  if (st.merged) throw new Error('Already merged.'); // merged on GitHub: the card shows it, Release names nobody (REQ-125 AC5)
  if (st.closed) throw new Error(CLOSED_HINT);
  if (!reviewCovers(r.review, st.headSha)) throw new Error('Needs an approved code review');
  if (st.verdict !== 'approve') throw new Error(st.verdict === 'changes' ? 'The independent review asks for changes' : st.verdict === 'stale' ? 'The independent review is for an older commit' : 'Waiting for the independent review');
  if (st.ci !== 'green') throw new Error('Waiting for green CI');
  const rec = await recordApproval(p, 'merge', prItems(r));
  const by = rec?.text;
  const reqIds = r.reqIds || [];
  const done = (x: Project): Project => ({
    ...x,
    runs: x.runs.map((y) => (y.id === rid ? { ...y, merged: { ...(by ? { by } : {}), at: now(), ...(st.live ? {} : { simulated: true }) } } : y)),
    spec: { ...x.spec, requirements: x.spec.requirements.map((q) => (reqIds.includes(q.id) ? { ...q, status: 'Done' } : q)) },
  });
  if (!st.live) {
    store.update(pid, done);
    step(pid, rid, 'github', `Merge ${r.prNumber ? `#${r.prNumber} ` : ''}(simulated)`, by ? `by ${by}` : undefined, { ok: true });
    return `Merged (simulated). ${reqIds.join(', ') || 'The change'} marked Done.`;
  }
  const t = tokenFor(p)!, repo = p.repo!;
  const audit = gateAudit(by);
  const pr = await github.getPR(t, repo, r.prNumber!);
  // Pinned to the reviewed head: GitHub refuses the merge if a commit was pushed after the checks above.
  await github.mergePR(t, repo, r.prNumber!, `${pr.title} (#${r.prNumber})`, audit || undefined, st.headSha);
  store.update(pid, done);
  step(pid, rid, 'github', `Squash-merged #${r.prNumber}`, by ? `by ${by}` : undefined, { ok: true });
  await github.commit(t, repo, repo.defaultBranch, withAudit(`docs(compass): merged #${r.prNumber} — ${reqIds.join(', ') || 'change'} done`, audit), specFiles(getP(pid)));
  store.update(pid, (x) => ({ ...x, dirty: false }));
  return `Merged #${r.prNumber}. The deploy workflow publishes it to GitHub Pages.`;
}
