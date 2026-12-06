import { useEffect, useState } from 'react';
import { github } from '../github';
import { firebaseEnabled, useSession } from '../firebase';
import { loadRelease, publishRelease, saveNotes, type ReleaseData } from '../release';
import { canEditNotes, draftNotes, mergedLabel, NOT_MERGED_NOTICE, NOTHING_TO_RELEASE } from '../releaseList';
import { store, useStore } from '../store';
import { tokenFor } from '../token';
import { useGate, useMyRoles } from '../approvals';
import type { Project } from '../types';
import { ago, Badge, Button, OverrideBadge, PageHead, SelfReviewedBadge, useAction } from '../ui';

type WF = Awaited<ReturnType<typeof github.workflowRuns>>;

export function ReleasePage({ p }: { p: Project }) {
  useStore(); // re-render on store changes
  const [data, setData] = useState<ReleaseData | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [notes, setNotes] = useState<string | null>(null); // null: not being edited
  const [kept, setKept] = useState<string | null>(null);   // demo and local projects: the saved notes stay on this page
  // The draft an open edit started from (undefined: not editing). Kept across reloads, so the edit is compared with what
  // its author saw, never with a draft loaded later (a Refresh while editing).
  const [base, setBase] = useState<string | null | undefined>(undefined);
  const baseNow = () => (base !== undefined ? base : data?.draft ? data.draft.body : null);
  const [tick, setTick] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [wf, setWf] = useState<WF | null>(null);
  const { busy, run } = useAction();
  const token = tokenFor(p); // F-015 REQ-034: the project token for signed-in members
  const live = !!token && !!p.repo && !p.demo;
  const session = useSession();
  const sharedMode = firebaseEnabled && !session.demo;
  const pagesToken = sharedMode ? (session.superAdmin ? store.raw().settings.githubToken : undefined) : token;
  const releaseGate = useGate(p, 'release'); // F-015 REQ-122: DM or PO release
  const me = useMyRoles(p);
  const notesGate = canEditNotes(me.source, me.roles, me.superAdmin); // REQ-126 AC3: DM, PO or Ops edit the notes
  const localRuns = p.runs.filter((r) => r.agent === 'coder').map((r) => `${r.id}:${r.status}:${r.merged?.at || ''}`).join(',');

  useEffect(() => { if (live) github.workflowRuns(token!, p.repo!).then(setWf).catch(() => setWf([])); }, [live, p.releases.length, token, p.repo]);
  useEffect(() => {
    let on = true;
    setErr(null); setData(null);
    loadRelease(p).then((d) => on && setData(d)).catch((e) => on && setErr((e as Error).message));
    return () => { on = false; };
  }, [p.id, token, session.status, p.releases.length, localRuns, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  const text = notes ?? kept ?? data?.draft?.body ?? (data ? draftNotes(data.tag, data.rows) : '');
  const ship = () => run(async () => {
    setLog([]);
    const t = await publishRelease(p.id, data!, notes ?? kept, (s) => setLog((l) => [...l, s]), baseNow()); // null: not edited here
    setLog((l) => [...l, `✓ Released ${t}`]); setNotes(null); setBase(undefined); setKept(null); setTick((n) => n + 1);
    return `Released ${t}`;
  });
  const save = () => run(async () => {
    const d = await saveNotes(p, data!, text, baseNow());
    if (d) setData((x) => x && { ...x, draft: d });
    setKept(d ? null : text); setNotes(null); setBase(undefined);
    return data!.live ? `Draft notes saved on GitHub for ${data!.tag}` : 'Notes kept for this release (demo)';
  });
  const nothing = !!data && !data.rows.length;

  return (
    <div className="stack gap-xl">
      <PageHead over="Stage 6 · Release · owner: Delivery Manager / PO" title="Release" sub="Tag the changes merged since the last release and publish their release notes. Nothing is merged here: a Dev merges each pull request after its code review, and the merge goes live on GitHub Pages."
        right={<>
          {p.repo?.pagesUrl && <a className="btn secondary sm" href={p.repo.pagesUrl} target="_blank" rel="noreferrer">Live site ↗</a>}
          {/* REQ-044 AC5: switching Pages on needs Administration, so with sign-in on only super admins do it, with their creator token. */}
          {live && !p.repo?.pagesUrl && (pagesToken
            ? <Button size="sm" variant="secondary" disabled={busy} onClick={() => run(async () => { const pg = await github.enablePages(pagesToken, p.repo!); store.update(p.id, (x) => ({ ...x, repo: x.repo && { ...x.repo, pagesUrl: pg.html_url } })); return 'GitHub Pages enabled'; })}>Enable GitHub Pages</Button>
            : <span className="body-sm t-secondary">{session.superAdmin ? 'Add your creator token on Connections to switch on GitHub Pages' : 'Ask a super admin to switch on GitHub Pages'}</span>)}
        </>} />

      <section className="card pad-xl stack gap-md" aria-label="Ready to release">
        <div className="row between wrap gap-sm"><h2 className="h3">Ready to release</h2>{data && <Badge tone="brand">next: {data.tag}</Badge>}<Button variant="ghost" size="sm" disabled={busy} onClick={() => setTick((n) => n + 1)}>Refresh</Button></div>
        {err && <div className="body-sm t-danger">{err}</div>}
        {!data && !err && <div className="body-sm t-tertiary">Loading the merged pull requests…</div>}
        {data && !data.live && <div className="body-sm t-secondary">{p.demo ? 'Demo' : 'Local project'} — the list, the notes and the release are simulated from this browser's data.</div>}
        {data?.recordsFailed && <div className="body-sm t-danger">The approval records could not be read: who merged each change is not shown.</div>}
        {data?.tagMissing && <div className="body-sm t-danger">The tag of {data.tagMissing} is gone from GitHub: everything merged is listed. Check that nothing was released already.</div>}
        {data?.cut && <div className="body-sm t-danger">More than 1000 pull requests or commits since the last release: the list may be incomplete.</div>}
        {nothing && <div className="body-sm t-tertiary">{NOTHING_TO_RELEASE}</div>}
        {data?.rows.map((r) => (
          <div key={r.number + r.title} className="option row gap-sm wrap" style={{ padding: 10 }}>
            {r.number ? (r.url ? <a className="mono t-brand" href={r.url} target="_blank" rel="noreferrer">#{r.number}</a> : <span className="mono t-brand">#{r.number}</span>) : null}
            <span className="grow">{r.title}{r.ids && <span className="mono-sm t-tertiary"> · {r.ids}</span>}</span>
            <Badge tone="success">{mergedLabel(r)}</Badge><OverrideBadge by={r.by} /><SelfReviewedBadge self={r.self} />
            <span className="mono-sm t-tertiary">{ago(r.mergedAt)}</span>
          </div>
        ))}
        {!!data?.open.length && <div className="panel body-sm" role="note">{NOT_MERGED_NOTICE}: {data.open.join(', ')}.</div>}

        {data && !nothing && <div className="stack gap-xs">
          <div className="row gap-sm wrap"><h3 className="h4 grow">Release notes · {data.draft ? 'draft on GitHub' : 'draft'}</h3>
            {!notesGate.allowed && <span id="notes-hint" className="body-sm t-tertiary">{notesGate.hint}</span>}
            {notes === null
              ? <Button variant="secondary" size="sm" disabled={busy || !notesGate.allowed} aria-describedby={notesGate.allowed ? undefined : 'notes-hint'} onClick={() => { setBase(data.draft ? data.draft.body : null); setNotes(text); }}>Edit notes</Button>
              : <><Button variant="secondary" size="sm" disabled={busy} onClick={save}>Save notes</Button><Button variant="ghost" size="sm" disabled={busy} onClick={() => { setNotes(null); setBase(undefined); }}>Cancel</Button></>}
          </div>
          {notes === null ? <pre className="panel body-sm" style={{ whiteSpace: 'pre-wrap' }}>{text}</pre>
            : <textarea className="textarea mono" aria-label="Release notes" style={{ minHeight: 160, fontSize: 13 }} value={notes} onChange={(e) => setNotes(e.target.value)} />}
        </div>}

        <div className="row gap-sm wrap">
          {!releaseGate.allowed && <span id="release-gate-hint" className="body-sm t-tertiary">{releaseGate.hint}</span>}
          <Button variant="accent" disabled={busy || !data || nothing || !releaseGate.allowed} aria-describedby={releaseGate.allowed ? undefined : 'release-gate-hint'} onClick={() => confirm(`Release ${data!.tag}? It tags ${data!.live ? p.repo!.defaultBranch : 'the merged changes'} and publishes the notes. Nothing is merged.`) && ship()}>{data ? `Release ${data.tag}` : 'Release'}</Button>
          <span className="body-sm t-tertiary">{data?.live ? `Tags ${data.tag} on GitHub and publishes the release notes. Nothing is merged here.` : 'Tag and notes are simulated.'}</span>
        </div>
        {log.length > 0 && <div className="panel mono-sm stack gap-xs">{log.map((l, i) => <span key={i}>› {l}</span>)}</div>}
      </section>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="card pad-xl stack gap-sm">
          <h2 className="h3">Releases</h2>
          {/* A GitHub project reads its history from GitHub, so a release published on another device shows here too, with
              its Override badge from the audit line at the end of the notes (REQ-129). The demo and local projects keep theirs. */}
          {live && !data?.history ? <div className="body-sm t-tertiary">{err ? 'The release history could not be read from GitHub.' : 'Loading…'}</div>
          : data?.history ? (data.history.length ? data.history.map((r) => (
            <div key={r.tag} className="row gap-sm"><Badge tone="success">{r.tag}</Badge><span className="body-sm grow">{r.prs.map((n) => `#${n}`).join(', ') || '—'}</span><OverrideBadge by={r.by} /><span className="mono-sm t-tertiary">{ago(r.date)}</span><a className="btn ghost sm" href={r.url} target="_blank" rel="noreferrer">↗</a></div>
          )) : <div className="body-sm t-tertiary">No releases yet.</div>)
          : p.releases.length ? p.releases.map((r) => (
            <div key={r.tag + r.date} className="row gap-sm"><Badge tone="success">{r.tag}</Badge><span className="body-sm grow">{(r.featureIds || []).join(', ')}{r.featureIds?.length ? ' · ' : ''}{r.prs.filter(Boolean).map((n) => `#${n}`).join(', ') || '—'}</span><OverrideBadge by={r.approvedBy} /><span className="mono-sm t-tertiary">{ago(r.date)}</span>{r.url && <a className="btn ghost sm" href={r.url} target="_blank" rel="noreferrer">↗</a>}</div>
          )) : <div className="body-sm t-tertiary">No releases yet.</div>}
        </section>
        <section className="card pad-xl stack gap-sm">
          <h2 className="h3">CI / deploy runs</h2>
          {!live ? <div className="body-sm t-tertiary">Available for connected GitHub projects.</div> : !wf ? <div className="body-sm t-tertiary">Loading…</div> : wf.length ? wf.map((w) => (
            <a key={w.id} href={w.html_url} target="_blank" rel="noreferrer" className="option" style={{ padding: 8, textDecoration: 'none', color: 'inherit' }}>
              <span className="run-status"><Badge tone={w.conclusion === 'success' ? 'success' : w.conclusion ? 'danger' : 'warning'}>{w.conclusion || w.status}</Badge></span>
              <span className="body-sm grow" style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{w.name} · {w.head_branch}</span><span className="mono-sm t-tertiary" style={{ whiteSpace: 'nowrap' }}>{ago(w.created_at)}</span>
            </a>
          )) : <div className="body-sm t-tertiary">No workflow runs yet.</div>}
        </section>
      </div>
    </div>
  );
}
