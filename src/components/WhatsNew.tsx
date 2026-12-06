// F-022 REQ-112: What's new — the portal's releases grouped by day, newest first (SCR-2).
// Design: compass/design/2026-11-28-version-history.md
import { useEffect, useRef } from 'react';
import { APP_VERSION, dayLabel, markReleaseSeen, RELEASES, releaseDays, versionLabel } from '../releases';

export function WhatsNew({ onClose }: { onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; });

  // AC3: opening What's new marks the current release as seen in this browser.
  useEffect(() => { markReleaseSeen(APP_VERSION); closeBtn.current?.focus(); }, []);

  // AC2: Escape closes; Tab stays inside the dialog while it is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const items = [...box.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1], at = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && at <= 0) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (at === -1 || at === items.length - 1)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, []);

  return (
    <div className="dialog-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); onClose(); } }}>
      <div className="dialog whats-new stack gap-lg" role="dialog" aria-modal="true" aria-labelledby="whats-new-title" ref={box} tabIndex={-1}>
        <div className="row gap-sm whats-new-head">
          <h2 id="whats-new-title" className="h4 grow"><span aria-hidden>✨ </span>What's new</h2>
          <button ref={closeBtn} className="btn ghost sm" onClick={onClose}>Close</button>
        </div>
        <div className="whats-new-current row gap-sm">
          <span className="body-sm t-secondary grow">Version you're using</span>
          <strong className="body-sm t-brand">{versionLabel(APP_VERSION)}</strong>
        </div>
        {releaseDays(RELEASES).map((d) => (
          <section key={d.date} className="stack gap-md" aria-label={dayLabel(d.date)}>
            <h3 className="body-sm t-tertiary whats-new-day"><span aria-hidden>📅 </span>{dayLabel(d.date)}</h3>
            {d.releases.map((r) => (
              <div key={r.version} className="stack gap-md">
                <div className="row gap-sm">
                  {/* not the "brand" tone class: it also matches the logo's .brand rules (bug 164) */}
                  <span className="account-chip whats-new-tag">{versionLabel(r.version)}</span>
                  {r.version === APP_VERSION && <span className="account-chip tone-success">Current</span>}
                </div>
                <ul className="stack gap-md whats-new-items">
                  {r.items.map((it) => (
                    <li key={it.title} className="row gap-md whats-new-item">
                      <span className="whats-new-icon" aria-hidden>{it.icon}</span>
                      <span className="stack gap-xs grow">
                        <strong className="body-sm">{it.title}</strong>
                        <span className="body-sm t-secondary">{it.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
