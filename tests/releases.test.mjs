// F-022 — TC-511 (REQ-111) and TC-512 (REQ-112): the version line and What's new.
// src/releases.ts has no imports, so Node 22 runs it directly. The look is checked with screenshots against the
// approved design (compass/design/2026-11-28-version-history.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APP_VERSION, dayLabel, hasUnseenRelease, markReleaseSeen, RELEASES, releaseDays, versionLabel } from '../src/releases.ts';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pkg = JSON.parse(read('package.json'));
const memory = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };
const blocked = { getItem: () => { throw new Error('SecurityError'); }, setItem: () => { throw new Error('SecurityError'); } };

test('TC-511 (REQ-111): the version line shows the release number only, centred under the account card', () => {
  assert.equal(versionLabel('1.0.0'), 'v1.0.0');
  assert.equal(versionLabel(pkg.version), `v${pkg.version}`);
  assert.doesNotMatch(versionLabel('1.0.0'), /build|dev|·/, 'no build number, commit or dev marker (Product Owner, 2026-12-03)');
  // The number comes from package.json through Vite's define, the same for deployed and local builds.
  assert.match(read('vite.config.ts'), /__APP_VERSION__: JSON\.stringify\(pkg\.version\)/);
  assert.equal(APP_VERSION, RELEASES[0].version, 'outside Vite the newest release stands in');

  const side = read('src/components/Sidebar.tsx');
  const footer = side.slice(side.indexOf('<div className="sidebar-footer">'), side.indexOf('function ProjectGroup'));
  assert.ok(footer.indexOf('className="version-line"') > footer.indexOf('</AccountMenu>'), 'the line is under the account card');
  assert.match(footer, /\{versionLabel\(APP_VERSION\)\}/);
  // Shown in every sign-in state: the version line is not inside any signedIn / demo condition.
  const line = footer.slice(footer.indexOf('</AccountMenu>'), footer.indexOf('className="version-line"'));
  assert.doesNotMatch(line, /signedIn|session\.demo|&&/, 'no sign-in condition around the version line');

  const css = read('src/index.css');
  assert.match(css, /\.version-line \{[^}]*justify-content: center/, 'centred (Product Owner, 2026-12-03)');
  assert.match(css, /\.version-line \{[^}]*min-width: 0/, 'stays within the sidebar and the phone menu width');
  assert.match(css, /\.version-line \{[^}]*color: var\(--color-text-tertiary\)/, 'small grey line');
});

test('TC-512 (REQ-112): the release history matches package.json and lists releases newest first', () => {
  const versions = RELEASES.map((r) => r.version);
  assert.equal(versions.filter((v) => v === pkg.version).length, 1, `package.json's version ${pkg.version} has exactly one entry in src/releases.ts`);
  assert.equal(RELEASES[0].version, pkg.version, "package.json's version is the newest release, so the dot (current release) and \"newest\" are the same");
  assert.equal(new Set(versions).size, versions.length, 'no version twice');
  for (let i = 1; i < RELEASES.length; i++) assert.ok(RELEASES[i - 1].date >= RELEASES[i].date, `${versions[i - 1]} is not older than ${versions[i]}`);
  for (const r of RELEASES) {
    assert.match(r.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(r.items.length > 0, `${r.version} has entries`);
    for (const it of r.items) assert.ok(it.icon && it.title && it.text, `${r.version}: icon, title and text`);
  }
  const first = RELEASES[RELEASES.length - 1];
  assert.deepEqual([first.version, first.date], ['1.0.0', '2026-11-28'], 'the first release');
});

test('TC-512 (REQ-112): releases group by day, newest day first; the current one is marked', () => {
  const rel = (version, date) => ({ version, date, items: [{ icon: '•', title: version, text: '' }] });
  const days = releaseDays([rel('1.2.0', '2026-12-05'), rel('1.1.1', '2026-12-01'), rel('1.1.0', '2026-12-01'), rel('1.0.0', '2026-11-28')]);
  assert.deepEqual(days.map((d) => [d.date, d.releases.map((r) => r.version)]), [
    ['2026-12-05', ['1.2.0']], ['2026-12-01', ['1.1.1', '1.1.0']], ['2026-11-28', ['1.0.0']],
  ]);
  assert.match(dayLabel('2026-11-28'), /^Saturday,? 28 November 2026$/);
  const dlg = read('src/components/WhatsNew.tsx');
  assert.match(dlg, /Version you're using/);
  assert.match(dlg, /r\.version === APP_VERSION && <span className="account-chip tone-success">Current<\/span>/);
  assert.match(dlg, /<span className="account-chip whats-new-tag">\{versionLabel\(r\.version\)\}<\/span>/, 'each release shows its version tag');
});

test('TC-512 (REQ-112): the new-release dot shows until What\'s new is opened, and never breaks without storage', () => {
  const s = memory();
  assert.equal(hasUnseenRelease('1.0.0', s), true, 'not seen yet → dot');
  markReleaseSeen('1.0.0', s);
  assert.equal(hasUnseenRelease('1.0.0', s), false, 'opened → no dot');
  assert.equal(hasUnseenRelease('1.1.0', s), true, 'the next release brings the dot back');
  assert.equal(hasUnseenRelease('1.0.0', blocked), false, 'blocked storage → no dot');
  assert.doesNotThrow(() => markReleaseSeen('1.0.0', blocked));
  assert.equal(hasUnseenRelease('1.0.0', undefined), false, 'no storage at all → no dot');
  // Blocked site storage: even reading globalThis.localStorage throws (SecurityError) — the page must not break.
  const before = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
  try {
    assert.equal(hasUnseenRelease('1.0.0'), false, 'reading localStorage throws → no dot, no error');
    assert.doesNotThrow(() => markReleaseSeen('1.0.0'));
  } finally {
    if (before) Object.defineProperty(globalThis, 'localStorage', before); else delete globalThis.localStorage;
  }

  const dlg = read('src/components/WhatsNew.tsx');
  assert.match(dlg, /markReleaseSeen\(APP_VERSION\)/, 'opening marks the release as seen');
  const side = read('src/components/Sidebar.tsx');
  assert.match(side, /\{unseen && <span className="version-dot" aria-hidden \/>\}/);
  assert.match(side, /new release/, 'screen readers hear "new release"');
});

test('TC-512 (REQ-112): clicking the line opens What\'s new; Escape, Close or the backdrop close it and focus returns', () => {
  const side = read('src/components/Sidebar.tsx');
  assert.match(side, /className="version-line" onClick=\{\(\) => setNews\(true\)\}/, 'a button: click, Enter and Space open it');
  assert.match(side, /\{news && <WhatsNew onClose=\{closeNews\} \/>\}/);
  assert.match(side, /const closeNews = \(\) => \{[^}]*versionRef\.current\?\.focus\(\)/, 'focus returns to the version line');
  const dlg = read('src/components/WhatsNew.tsx');
  assert.match(dlg, /role="dialog" aria-modal="true"/);
  assert.match(dlg, /e\.key === 'Escape'\) \{ e\.preventDefault\(\); closeRef\.current\(\)/, 'Escape closes');
  assert.match(dlg, /onClick=\{onClose\}>Close<\/button>/, 'Close closes');
  // preventDefault on mousedown keeps the browser from moving focus to <body> after the dialog closed (review of #167)
  assert.match(dlg, /e\.target === e\.currentTarget\) \{ e\.preventDefault\(\); onClose\(\); \}/, 'a click on the dimmed page closes and focus returns');
});
