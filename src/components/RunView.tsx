import { useEffect, useRef, useState } from 'react';
import { canApprove, ideaLabel, makeQuote, reqText, screenText, selectionSource, testText, versionItems, type SelectionEnd } from '../conversation';
import { replyingNow } from '../followUp';
import { agent, approveRun, rejectRun } from '../harness';
import { approveCodeReview, canReviewHere, mergeRun, reviewStatus, type ReviewStatus } from '../reviewMerge';
import { useSession } from '../firebase';
import { blocked, pct } from '../guardrails';
import { traceOpen, traceSummary, traceToggleLabel } from '../trace';
import { store, uid, useStore } from '../store';
import { missingToken, tokenFor } from '../token';
import { useGate } from '../approvals';
import { CLOSED_HINT, codeReviewButton, gateForAgent, ignoredText, mergeButton, normalizeEmail, reviewCovers } from '../team';
import type { Project, Run, StepKind } from '../types';
import { ago, Badge, Button, Diff, Markdown, OverrideBadge, SelfReviewedBadge, useAction } from '../ui';
import { AskBox, CompareView, ConversationThread, QuotePill, ReplyCard, VersionPicker, type Card } from './RunConversation';

const ICON: Record<StepKind, [string, string]> = { plan: ['◎', ''], retrieve: ['R', 'tool'], tool_call: ['ƒ', 'tool'], tool_result: ['↩', 'tool'], model: ['✦', 'model'], guardrail: ['G', ''], eval: ['E', 'model'], approval: ['✋', 'wait'], github: ['⎇', 'ok'], error: ['!', 'bad'] };
export const STATUS_TONE = { running: 'info', 'awaiting-approval': 'accent', approved: 'success', rejected: 'neutral', failed: 'danger', done: 'success' } as const;
const IDEA_ROWS = ['intent', 'problem', 'users', 'outcomeMetric', 'scopeIn', 'scopeOut', 'risks'] as const;

export function RunView({ p, r, compact }: { p: Project; r: Run; compact?: boolean }) {
  const a = agent(r.agent);
  const { busy, run } = useAction();
  const { settings } = useStore();
  const [open, setOpen] = useState<string | null>(r.changes[0]?.path || null);
  const [protOk, setProtOk] = useState(false);
  // F-020: one open reply card per quote, the version being read (null = latest) and the compare view
  const [cards, setCards] = useState<Card[]>([]);
  const [view, setView] = useState<number | null>(null);
  const [compareN, setCompareN] = useState<number | null>(null);
  const [pop, setPop] = useState<{ x: number; y: number; source: string; text: string } | null>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const repliesRef = useRef<HTMLDivElement>(null);
  const replying = replyingNow(r); // a stored flag from an interrupted follow-up does not count
  const gate = canApprove(r);
  const roleGate = useGate(p, gateForAgent(r.agent)); // F-015 REQ-033: the role that owns this run's gate
  // REQ-045: her own fold/unfold choice, kept per run; null until she uses the toggle
  const [traceManual, setTraceManual] = useState<{ id: string; open: boolean } | null>(null);
  const traceIsOpen = traceOpen(r.status, traceManual?.id === r.id ? traceManual.open : null);
  const trace = traceSummary(r.steps);
  const traceId = `trace-${r.id}`;
  const isBlocked = blocked(r.guardrails);
  const needsProt = r.guardrails.some((g) => (g.id === 'G3' || g.id === 'G6' || g.id === 'G7') && g.level === 'warn');
  const tokens = r.steps.reduce((x, s) => x + (s.tokens || 0), 0);
  const vs = r.versions || [];
  const latestN = vs.length ? vs[vs.length - 1].n : 1;
  const shown = view != null ? vs.find((v) => v.n === view) : undefined;
  const prop = shown ? shown.proposal : r.proposal;
  const changes = shown ? shown.changes : r.changes;
  const output = shown ? shown.output : r.output;
  const quotable = r.status !== 'running' && !shown; // an older version is read-only: Revise always works on the latest
  const canReply = r.status !== 'running' && !!(r.output || r.proposal || r.changes.length || r.conversation?.length);

  const addQuote = (source: string, text: string) => {
    const q = makeQuote(source, text);
    if (!q) return;
    setCards((cs) => [...cs, { id: uid(), quote: q }]); // the new card focuses its message field and scrolls into view
  };

  /**
   * Closes one card. Only when the focus was inside that card (its Cancel, Esc, or Ask / Revise just finished there) does
   * it move to the next open card or the Ask box; if she is already typing elsewhere, the focus stays where it is.
   */
  const closeCard = (id: string) => {
    const root = repliesRef.current;
    const el = root?.querySelector(`[data-card-id="${id}"]`);
    const had = !!el && el.contains(document.activeElement);
    const i = el && root ? [...root.querySelectorAll('[data-card-id]')].indexOf(el) : 0;
    setCards((cs) => cs.filter((x) => x.id !== id));
    if (!had) return;
    setTimeout(() => { const fields = root?.querySelectorAll<HTMLTextAreaElement>('textarea'); fields?.[Math.min(Math.max(i, 0), fields.length - 1)]?.focus(); }, 0);
  };

  // A selection fully inside the answer of a finished run shows the floating Quote button (REQ-050)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const check = () => {
      if (view != null) { setPop(null); return; }
      const sel = window.getSelection();
      const root = answerRef.current;
      if (!sel || sel.isCollapsed || !sel.rangeCount || !root) { setPop(null); return; }
      const end = (n: Node | null): SelectionEnd => {
        if (!n) return { inAnswer: false };
        const el = n.nodeType === 1 ? (n as Element) : n.parentElement;
        return { inAnswer: root.contains(n), source: el?.closest('[data-quote-source]')?.getAttribute('data-quote-source') ?? null };
      };
      const source = selectionSource(end(sel.anchorNode), end(sel.focusNode), r.status, replying);
      const text = sel.toString();
      if (!source || !text.trim()) { setPop(null); return; }
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) { setPop(null); return; } // selection scrolled out of view
      setPop({ x: Math.min(Math.max(rect.left, 8), window.innerWidth - 112), y: Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - 52)), source, text });
    };
    const later = () => { clearTimeout(t); t = setTimeout(check, 120); };
    document.addEventListener('selectionchange', later);
    window.addEventListener('scroll', later, true);
    window.addEventListener('resize', later);
    return () => { clearTimeout(t); document.removeEventListener('selectionchange', later); window.removeEventListener('scroll', later, true); window.removeEventListener('resize', later); };
  }, [r.status, replying, view]);

  const pill = (label: string, source: string, text: string) => (quotable ? <QuotePill label={label} onQuote={() => addQuote(source, text)} /> : null);
  const ideaText = prop?.idea ? versionItems({ proposal: { idea: prop.idea }, changes: [] }).map((x) => `${x.key.replace('Idea · ', '')}: ${x.text}`).join('\n') : '';
  const cmp = compareN && vs.length > 1 ? { prev: vs.find((v) => v.n === compareN - 1), next: vs.find((v) => v.n === compareN) } : null;

  return (
    <div className="stack gap-lg">
      <div className="row gap-sm wrap">
        <Badge tone={STATUS_TONE[r.status]}>{r.status.replace('-', ' ')}</Badge><OverrideBadge by={r.approval?.by} />
        <span className="h4">{a.name}</span>
        <span className="body-sm t-tertiary">· {r.goal}</span>
        <span className="grow" />
        <VersionPicker r={r} view={view} setView={(n) => { setView(n); setCompareN(null); }} />
        {vs.length > 1 && <Button variant="ghost" size="sm" onClick={() => setCompareN(compareN ? null : view ?? latestN)} disabled={(view ?? latestN) === 1}>{compareN ? 'Hide changes' : 'Compare with previous version'}</Button>}
        <Badge>{r.mode === 'live' ? `live · ${settings.model}` : 'demo mode'}</Badge>
        {tokens > 0 && <span className="mono-sm t-tertiary">{tokens.toLocaleString()} tokens</span>}
        <span className="mono-sm t-tertiary">{ago(r.startedAt)}</span>
        {r.prUrl && <a className="btn ghost sm" href={r.prUrl} target="_blank" rel="noreferrer">PR #{r.prNumber} ↗</a>}
        {!r.prUrl && r.prNumber && <Badge tone="brand">PR #{r.prNumber}</Badge>}
      </div>

      <div className={`grid-2 run-grid${compact ? ' compact' : ''}`}>
        <div className="stack gap-md">
          <section className="card stack gap-sm">
            <div className="trace-head">
              <span className="t-tertiary" aria-hidden="true">{traceIsOpen ? '▾' : '▸'}</span>
              <span className="overline t-tertiary">Trace · harness → RAG → tools → guardrails & evals</span>
              <span className="mono-sm t-tertiary">{trace.text.split(' · ')[0]}</span>
              {trace.failed > 0 && <Badge tone="danger">{trace.failed} failed</Badge>}
              <button type="button" className="btn secondary sm" aria-expanded={traceIsOpen} aria-controls={traceId} onClick={() => setTraceManual({ id: r.id, open: !traceIsOpen })}>{traceToggleLabel(traceIsOpen)} <span aria-hidden="true">{traceIsOpen ? '▴' : '▾'}</span></button>
            </div>
            {traceIsOpen && <div id={traceId} className="timeline">
              {r.steps.map((s, i) => {
                const [ic, cls] = ICON[s.kind];
                const c = s.ok === false ? 'bad' : s.ok === true && s.kind !== 'tool_result' ? 'ok' : cls;
                return (
                  <div key={i} className="ev">
                    <span className={`ico ${c}`}>{ic}</span>
                    {s.detail ? <details><summary className="body-sm"><span style={{ fontWeight: 500 }}>{s.title}</span>{s.tokens ? <span className="mono-sm t-tertiary"> · {s.tokens} tok</span> : null}</summary><pre>{s.detail}</pre></details>
                      : <span className="body-sm" style={{ fontWeight: 500 }}>{s.title}</span>}
                  </div>
                );
              })}
              {r.status === 'running' && <div className="ev"><span className="ico model">…</span><span className="body-sm t-tertiary">working…</span></div>}
            </div>}
          </section>
          <ConversationThread r={r} onCompare={(n) => { setView(null); setCompareN(n); }} />
        </div>

        <div className="stack gap-md">
          {shown && <div className="panel body-sm row gap-sm wrap"><span className="grow">You are reading <strong>v{shown.n}</strong> — v{latestN} is the latest and is what Approve applies.</span><Button variant="ghost" size="sm" onClick={() => setView(null)}>Show latest</Button></div>}
          {cmp?.prev && cmp.next && <CompareView prev={cmp.prev} next={cmp.next} onClose={() => setCompareN(null)} />}

          {(r.guardrails.length > 0 || r.evals.length > 0) && !shown && (
            <section className="card stack gap-sm">
              <div className="row between"><span className="overline t-tertiary">Guardrails & evaluation</span>{r.evals.length > 0 && <span className="score t-brand">{pct(r.evals)}%</span>}</div>
              {r.guardrails.map((g) => <div key={g.id} className="row gap-sm start body-sm"><Badge tone={g.level === 'pass' ? 'success' : g.level === 'warn' ? 'warning' : 'danger'}>{g.level}</Badge><span><strong>{g.name}</strong> — <span className="t-secondary">{g.message}</span></span></div>)}
              {r.evals.map((e) => <div key={e.id} className="row gap-sm wrap body-sm"><span className="score" style={{ minWidth: 44, color: e.score / e.max >= 0.8 ? 'var(--color-text-success)' : e.score / e.max >= 0.5 ? 'var(--color-text-warning)' : 'var(--color-text-danger)' }}>{e.score}/{e.max}</span><span>{e.name}</span><span className="t-tertiary">{e.note}</span></div>)}
            </section>
          )}
          <div ref={answerRef} className="stack gap-md" data-quote-root>
            {output && <div className="panel body-sm" data-quote-source="Summary">{output}</div>}


            {prop?.idea && (
              <section className="card stack gap-sm">
                <div className="row gap-sm"><span className="overline t-tertiary grow">Idea brief</span>{pill('the idea brief', 'Idea · whole brief', ideaText)}</div>
                {IDEA_ROWS.filter((k) => prop.idea![k] !== undefined).map((k) => {
                  const v = prop.idea![k];
                  return <div key={k} className="body-sm" data-quote-source={`Idea · ${ideaLabel(k)}`}><strong>{ideaLabel(k)[0].toUpperCase() + ideaLabel(k).slice(1)}:</strong> {Array.isArray(v) ? (v.length > 1 && (k === 'scopeIn' || k === 'risks') ? <ul className="idea-list">{v.map((x, i) => <li key={i}>{x}</li>)}</ul> : v.join(', ')) : v}</div>;
                })}
              </section>
            )}
            {prop?.requirements && <section className="card stack gap-md">{prop.requirements.map((q) => (
              <div key={q.id} className="stack gap-xs" data-quote-source={q.id}>
                <div className="row gap-sm wrap"><span className="mono t-brand">{q.id}</span><strong>{q.title}</strong><Badge>{q.priority}</Badge><span className="grow" />{pill(q.id, `${q.id} · whole requirement`, reqText(q))}</div>
                <div className="body-sm t-secondary" data-quote-source={`${q.id} · story`}>{q.story}</div>
                {q.ac.map((ac, i) => <div key={i} className="mono-sm t-tertiary ac-line" data-quote-source={`${q.id} · AC ${i + 1}`}>{ac}</div>)}
              </div>
            ))}</section>}
            {prop?.design && <section className="card stack gap-md">
              <div className="body-sm" data-quote-source="Design · summary">{prop.design.summary}</div>
              {prop.design.screens.map((s) => (
                <div key={s.id} className="stack gap-xs" data-quote-source={s.id}>
                  <div className="row gap-sm wrap"><span className="mono t-brand">{s.id}</span><strong>{s.name}</strong><Badge tone="info">{s.reqIds.join(', ')}</Badge><span className="grow" />{pill(s.id, `${s.id} · ${s.name}`, screenText(s))}</div>
                  <div className="body-sm t-secondary" data-quote-source={`${s.id} · purpose`}>{s.purpose}</div>
                  <div className="mono-sm t-tertiary" data-quote-source={`${s.id} · elements`}>Elements: {s.elements.join(' · ')}</div>
                  <div className="mono-sm t-tertiary" data-quote-source={`${s.id} · states`}>States: {s.states.join(' · ')}</div>
                </div>
              ))}
              {prop.design.notes && <div className="body-sm t-tertiary" data-quote-source="Design · notes">{prop.design.notes}</div>}
            </section>}
            {prop?.tests && <section className="card stack gap-md">{prop.tests.map((t) => (
              <div key={t.id} className="stack gap-xs" data-quote-source={t.id}>
                <div className="row gap-sm wrap"><span className="mono t-brand">{t.id}</span><strong>{t.title}</strong><Badge tone="info">{t.reqIds.join(', ')}</Badge><Badge>{t.type}</Badge><span className="grow" />{pill(t.id, `${t.id} · whole test`, testText(t))}</div>
                <div className="mono-sm t-tertiary ac-line" data-quote-source={`${t.id} · gherkin`}>{t.gherkin}</div>
              </div>
            ))}</section>}

            {changes.length > 0 && (
              <section className="card stack gap-sm">
                <div className="overline t-tertiary">Change set · {changes.length} file(s){r.branch ? ` · branch ${r.branch}` : ''}</div>
                {changes.map((c) => (
                  <div key={c.path} className="stack gap-xs" data-quote-source={c.path}>
                    <div className="row gap-sm">
                      <button className="option grow" style={{ padding: 8 }} onClick={() => setOpen(open === c.path ? null : c.path)} aria-expanded={open === c.path}>
                        <Badge tone={c.action === 'create' ? 'success' : c.action === 'delete' ? 'danger' : 'info'}>{c.action}</Badge>
                        <span className="mono" style={{ fontSize: 12 }}>{c.path}</span>
                        <span className="body-sm t-tertiary grow" style={{ textAlign: 'right' }}>{c.reason}</span>
                      </button>
                      {c.action !== 'delete' && pill(c.path, c.path, c.content)}
                    </div>
                    {open === c.path && <Diff before={c.before} after={c.action === 'delete' ? '' : c.content} />}
                  </div>
                ))}
              </section>
            )}
          </div>

          {canReply && <div ref={repliesRef} className="stack gap-md">
            {cards.map((c) => <ReplyCard key={c.id} p={p} r={r} card={c} onClose={() => closeCard(c.id)} />)}
            <AskBox p={p} r={r} />
          </div>}

          {r.status === 'awaiting-approval' && (
            <section className="card stack gap-md" style={{ borderColor: 'var(--color-bg-accent)', background: 'var(--color-bg-accent-subtle)' }}>
              <div className="h4">Human approval — {a.gate}</div>
              {!gate.ok && <div className="body-sm t-danger">{gate.why}.</div>}
              {isBlocked && <div className="body-sm t-danger">Blocked by a guardrail. Fix the issue (quote it and Revise, or ask the agent again with a narrower goal) before this can be approved.</div>}
              {needsProt && !isBlocked && <label className="row gap-sm body-sm"><input type="checkbox" checked={protOk} onChange={(e) => setProtOk(e.target.checked)} /> I reviewed the protected-path / deletion / dependency warnings above.</label>}
              <div className="body-sm t-secondary">
                {vs.length > 1 ? `Approving applies Proposal v${latestN} (latest). Earlier versions stay readable in this run. ` : ''}
                {r.proposal ? 'Approving merges this proposal into the project spec (compass/spec.json). Commit the spec to GitHub afterwards.'
                  : r.mode === 'demo' && p.repo && !p.demo && (tokenFor(p) || missingToken(p)) ? 'Approving marks this demo change ready. Its placeholder code is NOT pushed to the repository.'
                  : p.repo && tokenFor(p) && !p.demo ? `Approving commits ${r.changes.length} file(s) to a new branch and opens a pull request on ${p.repo.owner}/${p.repo.name}. CI runs automatically.`
                  : missingToken(p) || 'Approving marks this change ready. Connect a GitHub repo to open a real pull request.'}
              </div>
              <div className="row gap-sm">
                {!roleGate.allowed && <span id={`gate-hint-${r.id}`} className="body-sm t-tertiary">{roleGate.hint}</span>}
                <Button variant="accent" disabled={busy || isBlocked || (needsProt && !protOk) || !!replying || !gate.ok || !roleGate.allowed} aria-describedby={roleGate.allowed ? undefined : `gate-hint-${r.id}`} onClick={() => run(() => approveRun(p.id, r.id))}>{busy ? 'Working…' : `${r.changes.length && p.repo && !p.demo && r.mode !== 'demo' ? 'Approve & open PR' : 'Approve'}${vs.length > 1 ? ` v${latestN}` : ''}`}</Button>
                <Button variant="secondary" disabled={busy || !!replying} onClick={() => { const why = prompt('Why reject? (recorded in the trace)') || 'No reason given'; rejectRun(p.id, r.id, why); }}>Reject</Button>
              </div>
            </section>
          )}
          {canReviewHere(p, r) ? <ReviewMergeCard p={p} r={r} />
            : r.status === 'approved' && r.agent === 'coder' && <div className="panel body-sm">Approved{r.prNumber ? ` — PR #${r.prNumber}` : ''}. Ship it from the <strong>Release</strong> stage once CI is green.</div>}
        </div>
      </div>
      {pop && <button type="button" className="quote-pop" style={{ left: pop.x, top: pop.y }} onMouseDown={(e) => e.preventDefault()} onClick={() => { addQuote(pop.source, pop.text); window.getSelection()?.removeAllRanges(); setPop(null); }}>❝ Quote</button>}
      {!compact && <div><Button variant="ghost" size="sm" onClick={() => store.update(p.id, (x) => ({ ...x, runs: x.runs.filter((y) => y.id !== r.id) }))}>Delete this run</Button></div>}
    </div>
  );
}

const VERDICT: Record<ReviewStatus['verdict'], [string, 'success' | 'danger' | 'warning' | 'neutral']> = {
  approve: ['APPROVE', 'success'], changes: ['CHANGES NEEDED', 'danger'], stale: ['APPROVE for an older commit', 'warning'], missing: ['No review yet', 'neutral'],
};
const CI: Record<ReviewStatus['ci'], [string, 'success' | 'danger' | 'info']> = { green: ['CI green', 'success'], running: ['CI running', 'info'], failed: ['CI failed', 'danger'] };

/** F-015 REQ-124, REQ-125 (SCR-12): a Dev approves the code review once the independent review says APPROVE for the PR
 *  head, then merges once CI is green. Every disabled button says why (aria-describedby). */
function ReviewMergeCard({ p, r }: { p: Project; r: Run }) {
  const { busy, run } = useAction();
  const session = useSession();
  const reviewGate = useGate(p, 'review'), mergeGate = useGate(p, 'merge');
  const [st, setSt] = useState<ReviewStatus | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const token = tokenFor(p);
  const released = r.status === 'done' && !r.merged;
  const settled = released || !!r.merged || r.status === 'done'; // merged or released: nothing to act on, nothing to ask GitHub
  const releaseTag = released && r.prNumber ? p.releases.find((x) => x.prs.includes(r.prNumber!))?.tag : undefined;
  useEffect(() => {
    let live = true;
    setErr(null); setSt(null); // never show another run's (or a stale) verdict while loading
    // A merged or released run: nothing to ask GitHub for (without a token it would only show an error).
    if (settled) { setSt({ live: false, verdict: 'approve', ci: 'green', merged: true }); return () => { live = false; }; }
    // A pull request merged directly on GitHub is not stored on the run: Release reads it from GitHub ("Merged on GitHub",
    // REQ-125 AC5), and `r.merged` stays limited to merges made in Compass.
    reviewStatus(p, r).then((s) => live && setSt(s)).catch((e) => live && setErr((e as Error).message));
    return () => { live = false; };
  }, [p.id, r.id, r.prNumber, r.status, r.review?.at, r.merged?.at, token, session.status, tick]); // eslint-disable-line react-hooks/exhaustive-deps
  const act = (fn: () => Promise<string>) => run(async () => { const m = await fn(); setTick((n) => n + 1); return m; });
  const covers = !!st && reviewCovers(r.review, st.headSha);
  const closed = !!st?.closed; // closed on GitHub without merging: no buttons
  const reviewBtn = codeReviewButton({ gate: reviewGate, verdict: st?.verdict ?? 'missing', closed });
  const mergeBtn = mergeButton({ gate: mergeGate, reviewApproved: covers, verdict: st?.verdict ?? 'missing', ci: st?.ci ?? 'running', closed });
  const mergedElsewhere = !r.merged && !!st?.merged; // released, or merged directly on GitHub: no buttons (REQ-125 AC5)
  const willSelfReview = !!r.approval?.email && !!session.email && normalizeEmail(r.approval.email) === normalizeEmail(session.email);
  const hid = `review-hint-${r.id}`, mid = `merge-hint-${r.id}`;
  return (
    <section className="card stack gap-md" aria-label="Code review and merge">
      <div className="row gap-sm wrap"><div className="h4 grow">Code review &amp; merge{r.prNumber ? ` · PR #${r.prNumber}` : ''}</div>
        {st && !settled && !closed && <Badge tone={VERDICT[st.verdict][1]}>{VERDICT[st.verdict][0]}</Badge>}
        {closed && <Badge tone="neutral">Closed</Badge>}
        {st?.live && !closed && <Badge tone={CI[st.ci][1]}>{CI[st.ci][0]}</Badge>}
        {!settled && <Button variant="ghost" size="sm" disabled={busy} onClick={() => setTick((n) => n + 1)}>Refresh</Button>}</div>
      {err && <div className="body-sm t-danger">{err}</div>}
      {!st && !err && <div className="body-sm t-tertiary">Loading the pull request, its checks and the independent review…</div>}
      {closed && <div className="body-sm t-secondary">{CLOSED_HINT}. Reopen it on GitHub, or start a new build.</div>}
      {!!st?.ignored && <div className="body-sm t-tertiary">{ignoredText(st.ignored)}.</div>}
      {st && !st.live && !settled && <div className="body-sm t-secondary">{p.demo ? 'Demo' : 'Local project'} — the run's scorecard stands in for the independent review, and the merge is simulated.</div>}
      {st?.body && <details><summary className="body-sm">Independent review (compass/REVIEW.md)</summary><Markdown text={st.body} /></details>}

      <div className="stack gap-xs">
        {r.review ? <div className="row gap-sm wrap body-sm"><span>Code review approved{r.review.by ? ` by ${r.review.by}` : ''} · {ago(r.review.at)}</span><OverrideBadge by={r.review.by} /><SelfReviewedBadge self={r.review.self} />
          {st && !covers && !closed && !settled && <span className="t-danger">New commits since this approval — approve the code review again.</span>}</div> : null}
        {(!r.review || (st && !covers)) && !r.merged && !mergedElsewhere && !closed && <div className="row gap-sm wrap">
          {st && !reviewBtn.enabled && reviewBtn.hint && <span id={hid} className="body-sm t-tertiary">{reviewBtn.hint}</span>}
          {reviewBtn.enabled && willSelfReview && <span className="body-sm t-tertiary">You started this build: it will be marked Self-reviewed.</span>}
          <Button variant="accent" disabled={busy || !st || !reviewBtn.enabled} aria-describedby={reviewBtn.enabled ? undefined : hid} onClick={() => act(() => approveCodeReview(p.id, r.id))}>Approve code review</Button>
        </div>}
      </div>

      <div className="stack gap-xs">
        {r.merged ? <div className="row gap-sm wrap body-sm"><Badge tone="success">Merged</Badge><span>{r.merged.simulated ? 'Simulated' : r.merged.by ? `by ${r.merged.by}` : 'on GitHub'} · {ago(r.merged.at)}</span><OverrideBadge by={r.merged.by} /><SelfReviewedBadge self={r.review?.self} /></div>
          : mergedElsewhere ? <div className="row gap-sm wrap body-sm"><Badge tone="success">Merged</Badge><span>{released ? `released${releaseTag ? ` in ${releaseTag}` : ''}` : 'on GitHub'}</span></div>
          : closed ? null
          : <div className="row gap-sm wrap">
            {st && !mergeBtn.enabled && mergeBtn.hint && <span id={mid} className="body-sm t-tertiary">{mergeBtn.hint}</span>}
            <Button variant="accent" disabled={busy || !st || !mergeBtn.enabled} aria-describedby={mergeBtn.enabled ? undefined : mid} onClick={() => confirm(`Merge ${r.prNumber ? `#${r.prNumber}` : 'this change'}? ${st?.live ? 'It is squash-merged and goes live on GitHub Pages.' : 'The merge is simulated.'}`) && act(() => mergeRun(p.id, r.id))}>Merge</Button>
            <span className="body-sm t-tertiary">{st?.live ? 'Squash-merges the pull request; the merge goes live on GitHub Pages.' : 'Marks its requirements Done.'}</span>
          </div>}
      </div>
    </section>
  );
}
