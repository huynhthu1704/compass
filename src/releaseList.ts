// F-015 Release from GitHub and Firebase (REQ-126, REQ-124 AC3, REQ-125 AC5; ADR-029, design SCR-14). Pure helpers.
// "Ready to release" is the pull requests merged into the default branch since the last published release, read from
// GitHub, so every person and device sees the same list. Who merged and whether the code review was a self-review come
// from the Firebase approval records: review and merge records name their pull request as the item "PR#<n>".
import { normalizeEmail, type GateSource, type TeamRole } from './team.ts';

/** The approval-record item that names a pull request (REQ-124, REQ-125 records). */
export const prItem = (n: number) => `PR#${n}`;
/** The approval-record item that names one coding run: on its build, review and merge records, so a self-review is
 *  matched to the same run, not to another run of the same requirement (REQ-124 AC3). */
export const runItem = (id: string) => `RUN#${id}`;

/** Feature and requirement ids from a Compass branch name ("compass/f-001-req-002-req-003-share" → F-001 · REQ-002, REQ-003). */
export function branchIds(ref: string): string {
  if (!ref.startsWith('compass/')) return '';
  const f = ref.match(/\/f-(\d{3})/i)?.[1];
  const reqs = [...ref.matchAll(/req-(\d{3})/gi)].map((m) => `REQ-${m[1]}`);
  return [f ? `F-${f}` : '', reqs.join(', ')].filter(Boolean).join(' · ');
}

/** The release notes without any "Made in Compass by …" line, so the publisher's own audit line is always the one added
 *  (anyone who edits the shared draft could end it with another person's name). */
export const stripAudit = (notes: string) => notes.split('\n').filter((l) => !l.startsWith('Made in Compass by ')).join('\n').trimEnd();

export interface PullLite { number: number; title: string; html_url: string; merged_at: string | null; merge_commit_sha?: string | null; head: { ref: string }; base?: { ref: string } }
export interface RecordLite { items: string[]; gate: string; email: string; role: string }
export interface ReleaseRow { number: number; title: string; url: string; mergedAt: string; by?: string; inCompass: boolean; self: boolean; ids?: string }

/** The latest published release (drafts do not count): the list starts after it. */
export function lastPublished(releases: { draft?: boolean; published_at: string | null; tag_name: string }[]): { tag: string; at: string } | null {
  const pub = releases.filter((r) => !r.draft && r.published_at).sort((a, b) => b.published_at!.localeCompare(a.published_at!))[0];
  return pub ? { tag: pub.tag_name, at: pub.published_at! } : null;
}

/** Who merged pull request #n through Compass, and whether its code review was a self-review (REQ-124 AC3): the review
 *  record's email equals the email on the build record of the same run ("RUN#<id>"). Records written before runs were
 *  named fall back to a build record for the same items. No records (sign-in off) → nothing known. */
export function mergeInfo(n: number, records: RecordLite[]): { by?: string; self: boolean } {
  const item = prItem(n);
  const merge = records.filter((r) => r.gate === 'merge' && r.items.includes(item)).pop();
  const reviews = records.filter((r) => r.gate === 'review' && r.items.includes(item));
  const same = (a: string, b: string) => normalizeEmail(a) === normalizeEmail(b);
  const self = reviews.some((rev) => {
    const run = rev.items.find((x) => x.startsWith('RUN#'));
    // A build record that names the run decides. A run build-approved before runs were named has none: the items rule.
    if (run && records.some((b) => b.gate === 'build' && b.items.includes(run))) return records.some((b) => b.gate === 'build' && b.items.includes(run) && same(b.email, rev.email));
    const items = rev.items.filter((x) => x !== item && x !== run);
    return records.some((b) => b.gate === 'build' && !b.items.some((x) => x.startsWith('RUN#')) && same(b.email, rev.email) && b.items.length > 0 && b.items.every((x) => items.includes(x)));
  });
  return { ...(merge ? { by: `${merge.email} (${merge.role})` } : {}), self };
}

/** Which merges a release holds, by commit, never by time: a pull request merged after the page was read is in neither
 *  this tag nor this list, and is listed next time. `in`: the commits from the last release's tag to the head that is
 *  tagged. `out`: the commits after that head (the first release, which has no tag to start from). */
export interface ReleaseRange { in?: string[]; out?: string[] }

/** REQ-126 AC1: the pull requests merged into `base` in `range`, newest first, each with "Merged by <email> (<role>)"
 *  from a merge record, else "Merged in Compass" when this browser merged it (sign-in off: no records), else "Merged on
 *  GitHub" (REQ-125 AC5). */
export function releaseRows(prs: PullLite[], records: RecordLite[], range: ReleaseRange, base: string, mergedHere: number[] = []): ReleaseRow[] {
  const inside = (sha?: string | null) => (range.in ? !!sha && range.in.includes(sha) : !(sha && range.out?.includes(sha)));
  return prs
    .filter((p) => p.merged_at && (!p.base || p.base.ref === base) && inside(p.merge_commit_sha))
    .sort((a, b) => b.merged_at!.localeCompare(a.merged_at!))
    .map((p) => {
      const m = mergeInfo(p.number, records), ids = branchIds(p.head.ref);
      return { number: p.number, title: p.title, url: p.html_url, mergedAt: p.merged_at!, ...(m.by ? { by: m.by } : {}), inCompass: !!m.by || mergedHere.includes(p.number), self: m.self, ...(ids ? { ids } : {}) };
    });
}

/** The label of a row: who merged it, or where. */
export const mergedLabel = (r: Pick<ReleaseRow, 'by' | 'inCompass'>) => (r.by ? `Merged by ${r.by}` : r.inCompass ? 'Merged in Compass' : 'Merged on GitHub');

/** REQ-126 AC2: open pull requests of Compass coding runs (branches compass/…) are not released; a notice names them. */
export const notMergedYet = (open: { number: number; head: { ref: string } }[]) => open.filter((p) => p.head.ref.startsWith('compass/')).map((p) => p.number);
export const NOT_MERGED_NOTICE = 'Not merged yet: a Dev merges it after the code review (REQ-125)';
export const NOTHING_TO_RELEASE = 'Nothing to release yet — merge a reviewed pull request first';

/** REQ-126 AC3: who may edit the release notes — DM, PO or Ops (team roles, or picked in the demo and with sign-in off),
 *  the super admin, or anyone where no roles apply (a local project while signed in). A portal check: the draft is a
 *  GitHub draft release, written with the shared work token. */
export const NOTES_ROLES: TeamRole[] = ['DM', 'PO', 'Ops'];
export function canEditNotes(source: GateSource, roles: TeamRole[], superAdmin = false): { allowed: boolean; hint?: string } {
  if (source === 'open' || (source === 'team' && superAdmin) || roles.some((r) => NOTES_ROLES.includes(r))) return { allowed: true };
  return { allowed: false, hint: 'Needs the DM, PO or Ops role' };
}

/** The first draft of the notes for a version: one line per merged pull request. */
export const draftNotes = (tag: string, rows: Pick<ReleaseRow, 'number' | 'title'>[]) =>
  `## ${tag}\n\n${rows.map((r) => `- ${r.title} (#${r.number})`).join('\n') || '- (nothing merged yet)'}\n\nReleased with Compass.`;
