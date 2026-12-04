// F-022: the portal's version number (REQ-111) and its release history, shown in What's new (REQ-112).
// Design: compass/design/2026-11-28-version-history.md. No imports, so Node runs this file directly in tests/releases.test.mjs.

export type ReleaseItem = { icon: string; title: string; text: string };
export type Release = { version: string; date: string; items: ReleaseItem[] };

/**
 * Release notes, newest first. With every release: bump "version" in package.json and add one entry at the top
 * (date 'YYYY-MM-DD'; releases on the same day are grouped). TC-512 fails when package.json's version has no entry.
 */
export const RELEASES: Release[] = [
  {
    version: '1.0.0',
    date: '2026-11-28',
    items: [
      { icon: '🧭', title: 'From idea to release in one place', text: 'Turn a business need into an intent, requirements, a design, test cases, a build and a release, each passing your approval.' },
      { icon: '🤖', title: 'An agent team you can watch', text: 'See the agents work on the Team floor, follow each run step by step and approve or reject what they propose.' },
      { icon: '💬', title: 'Quote and ask', text: "Quote part of an agent's answer to ask for details or a revision, and compare its versions." },
      { icon: '👥', title: 'Team access', text: "Sign in with Google; each project's team and roles decide who can pass which gate." },
      { icon: '🐝', title: 'The honey look', text: 'The Bee There design in light and dark, with a sidebar that works on phones and with the keyboard.' },
    ],
  },
];

// Set by Vite from package.json's "version" (vite.config.ts); outside Vite (Node tests) the newest release stands in.
declare const __APP_VERSION__: string | undefined;
export const APP_VERSION: string = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : RELEASES[0].version;

/** REQ-111: the version line shows the release number only, e.g. "v1.0.0" (Product Owner, 2026-12-03: no build number). */
export const versionLabel = (version: string): string => `v${version}`;

/** REQ-112: releases grouped by day, newest day first; inside a day, the order of the history (newest first). */
export function releaseDays(releases: Release[]): { date: string; releases: Release[] }[] {
  const days = new Map<string, Release[]>();
  for (const r of [...releases].sort((a, b) => b.date.localeCompare(a.date))) {
    if (!days.has(r.date)) days.set(r.date, []);
    days.get(r.date)!.push(r);
  }
  return [...days].map(([date, list]) => ({ date, releases: list }));
}

/** REQ-112: "Saturday, 28 November 2026". The date is a plain day, read in UTC so no time zone moves it. */
export const dayLabel = (date: string): string =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem'>;
const SEEN_KEY = 'compass-seen-release';
// Even reading `localStorage` throws (SecurityError) when the browser blocks site storage, so it is read inside a try.
function browserStorage(): Storage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

/** REQ-112 AC3: the dot shows until What's new was opened for this version in this browser. Blocked storage → no dot. */
export function hasUnseenRelease(version: string, storage: Storage | undefined = browserStorage()): boolean {
  try {
    return !!storage && storage.getItem(SEEN_KEY) !== version;
  } catch {
    return false;
  }
}

/** REQ-112 AC3: opening What's new marks this version as seen (ignored when storage is blocked). */
export function markReleaseSeen(version: string, storage: Storage | undefined = browserStorage()): void {
  try {
    storage?.setItem(SEEN_KEY, version);
  } catch {
    /* storage blocked: the dot simply stays hidden next time */
  }
}
