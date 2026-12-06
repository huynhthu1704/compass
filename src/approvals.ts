// F-015 Gates follow the permission matrix (REQ-122, REQ-123; ADR-029; was REQ-033) and every approval on a project with a
// team is recorded in Firebase first (REQ-036, REQ-037; ADR-012).
// The roles that decide a gate come from the team on a real project while signed in, and from the roles picked on
// "What's your role?" in the demo and with sign-in off (REQ-123). Only a local project while signed in, outside the demo,
// has no role source and stays open. Picked roles never write an approval record: there the check is the portal's only.
import { useEffect, useState } from 'react';
import { firebaseEnabled, getSession, loadApprovalEvidence, projectKey, useSession, writeApprovalRecord } from './firebase';
import { store, useStore } from './store';
import { approvalBy, approvalPath, baselineFrom, canPass, checksApprovals, featureActionCheck, gateCheck, gateSource, gatesApply, unconfirmedApprovals, type BaselineApproval, type FeatureAction, type Gate, type GateSource, type TeamRole } from './team';
import { pickedRoles, type Project } from './types';

/** Gates use the team's roles on real (GitHub) projects whenever sign-in is on, and fail closed until the person is signed in. */
const gated = (p: Pick<Project, 'repo' | 'demo'>) => gatesApply({ firebase: firebaseEnabled, status: getSession().status, hasRepo: !!p.repo, demoProject: !!p.demo });

/** Where this project's gate roles come from right now (REQ-123): the team, the picked roles, or none (open). */
const sourceFor = (p: Pick<Project, 'repo' | 'demo'>) => gateSource({ gated: gated(p), firebase: firebaseEnabled, demoSession: !!getSession().demo });

function rolesFor(p: Pick<Project, 'repo'>) {
  const s = getSession();
  return { roles: s.access.find((a) => a.id === projectKey(p.repo!))?.roles || [], superAdmin: s.superAdmin, email: s.email || '' };
}

/** This person's roles on this project and where they come from (REQ-123): for checks that are not gates, such as
 *  editing the release notes (REQ-126 AC3). */
export function myRoles(p: Pick<Project, 'repo' | 'demo'>): { source: GateSource; roles: TeamRole[]; superAdmin: boolean } {
  const source = sourceFor(p);
  if (source === 'team') { const { roles, superAdmin } = rolesFor(p); return { source, roles, superAdmin }; }
  return { source, roles: pickedRoles(store.get().settings), superAdmin: false };
}
/** myRoles, re-rendered when the session or the picked roles change. */
export const useMyRoles = (p: Pick<Project, 'repo' | 'demo'>) => { useSession(); useStore(); return myRoles(p); };

/** May this person pass this gate here? `hint` is the text for a disabled button ("Needs the UX or PO role"). */
export function gateState(p: Pick<Project, 'repo' | 'demo'>, gate: Gate): { allowed: boolean; hint?: string } {
  const source = sourceFor(p);
  if (source === 'team') { const { roles, superAdmin } = rolesFor(p); return gateCheck(gate, source, roles, superAdmin); }
  return gateCheck(gate, source, pickedRoles(store.get().settings));
}

/** Re-render a component when the session or the picked roles change (the sidebar's roles control, REQ-123 AC2). */
export const useGate = (p: Pick<Project, 'repo' | 'demo'>, gate: Gate) => { useSession(); useStore(); return gateState(p, gate); };

/** REQ-127: may this person add, archive or delete a feature here? `hint` is the disabled button's text. */
export const featureActionState = (p: Pick<Project, 'repo' | 'demo'>, a: FeatureAction) => { const me = myRoles(p); return featureActionCheck(a, me.source, me.roles, me.superAdmin); };
/** featureActionState, re-rendered when the session or the picked roles change. */
export const useFeatureAction = (p: Pick<Project, 'repo' | 'demo'>, a: FeatureAction) => { useSession(); useStore(); return featureActionState(p, a); };

export const NOT_ALLOWED = 'Not allowed for your roles';

/** Records an approval before anything else is written (REQ-037 AC1). Returns the approvedBy text ("ba@example.com (BA)"),
 *  or null when no record is written (sign-in off, demo or local project). Throws "Not allowed for your roles" when the
 *  team or picked roles do not own the gate (REQ-122, REQ-123 AC4), or when Firestore refuses the record (REQ-037 AC2). */
export async function recordApproval(p: Pick<Project, 'repo' | 'demo'>, gate: Gate, items: string[]): Promise<{ text: string; id: string } | null> {
  const path = approvalPath(sourceFor(p), gateState(p, gate).allowed);
  if (path === 'refuse') throw new Error(NOT_ALLOWED);
  if (path === 'none') return null;
  const { roles, superAdmin, email } = rolesFor(p);
  const by = canPass(gate, roles, superAdmin) ? approvalBy(email, roles, gate, superAdmin) : null;
  if (!by) throw new Error(NOT_ALLOWED);
  let id: string;
  try { id = await writeApprovalRecord(projectKey(p.repo!), { items: items.length ? items : ['(none)'], gate, email, role: by.role }); }
  catch (e) { throw new Error((e as { code?: string }).code === 'permission-denied' ? NOT_ALLOWED : `Approval not recorded: ${(e as Error).message}`); }
  return { text: by.text, id };
}

/** Approvals in spec.json that Firebase does not confirm (REQ-038), for a signed-in person on a project with a team.
 *  Empty with sign-in off, in the demo, for local projects, or while the evidence loads; `failed` when it could not load. */
export function useUnconfirmed(p: Pick<Project, 'repo' | 'demo' | 'spec'>): BaselineApproval[] & { failed?: boolean } {
  const session = useSession();
  const key = p.repo ? projectKey(p.repo) : '';
  const hasTeam = checksApprovals({ signedIn: session.status === 'signed-in', demoSession: !!session.demo, demoProject: !!p.demo, hasRepo: !!p.repo, hasTeam: session.access.some((a) => a.id === key) });
  const approvals = JSON.stringify(baselineFrom(p.spec));
  const [list, setList] = useState<BaselineApproval[] & { failed?: boolean }>([]);
  useEffect(() => {
    if (!hasTeam) { setList([]); return; }
    let on = true;
    loadApprovalEvidence(key)
      .then((ev) => { if (on) setList(unconfirmedApprovals(JSON.parse(JSON.stringify(p.spec)), ev)); })
      .catch(() => { if (on) setList(Object.assign([], { failed: true })); });
    return () => { on = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-check when the approvals in the spec change
  }, [key, hasTeam, approvals]);
  return list;
}
