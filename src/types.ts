// ============ Compass AI Dev Portal — domain model ============

export type Role = 'PO' | 'BA' | 'DM' | 'UX' | 'Dev' | 'QA' | 'Ops';
export type Lang = 'en' | 'vi';
/** REQ-121: the roles in the order the role screen and the sidebar list them. */
export const ROLE_ORDER: Role[] = ['PO', 'BA', 'DM', 'UX', 'Dev', 'QA', 'Ops'];
/** REQ-121: the roles picked on "What's your role?" (demo or sign-in off); a browser that saved one `role` keeps it. */
export const pickedRoles = (s: { roles?: Role[]; role?: Role }): Role[] => ROLE_ORDER.filter((r) => (s.roles ?? (s.role ? [s.role] : [])).includes(r));
/** REQ-121: ticks or unticks a role; with keepOne the last role stays ticked. */
export function toggleRole(roles: Role[], r: Role, keepOne = false): Role[] {
  if (!roles.includes(r)) return ROLE_ORDER.filter((x) => x === r || roles.includes(x));
  return keepOne && roles.length === 1 ? roles : roles.filter((x) => x !== r);
}

/** Pipeline stages a project moves through. Each stage is owned by an agent in the harness. */
export type Stage = 'idea' | 'requirements' | 'design' | 'tests' | 'build' | 'release';
export const STAGES: Stage[] = ['idea', 'requirements', 'design', 'tests', 'build', 'release'];

/** The project's design files (REQ-080 … REQ-082): `kind` + `url` hold the main link (Figma, an older Penpot/Sketch/Other
 *  link, or Miro when it is the only one); `miroUrl` holds the Miro board next to another link. See src/designLinks.ts. */
export type DesignToolKind = 'figma' | 'miro' | 'penpot' | 'sketch' | 'other';
export interface DesignTool { kind: DesignToolKind; url: string; miroUrl?: string }

export interface RepoRef {
  owner: string;
  name: string;
  defaultBranch: string;
  htmlUrl: string;
  private?: boolean;
  pagesUrl?: string;
}

export interface Idea {
  need?: string;           // the Product Owner's raw business need, in their own words
  intent: string;          // business intent: the need revised into the outcome (who, what changes); outcomeMetric holds "Done when" (REQ-020)
  problem: string;
  users: string[];
  outcomeMetric: string;
  scopeIn: string[];
  scopeOut: string[];
  risks: string[];
  approvedBy?: string;     // F-015 REQ-036: who approved the intent, "<email> (<role>)"
  approvedAt?: string;
  attachments?: Attachment[]; // F-001 REQ-113: files attached to the business need
  stack?: string;          // (v1) moved to Spec.stack
}

/** F-001 REQ-113: a file attached to a feature's business need, stored at `path` in the project's repo. */
export type AttachmentKind = 'image' | 'pdf' | 'other';
export interface Attachment {
  name: string;            // the name as picked
  path: string;            // compass/intent/attachments/F-xxx/<safe name>
  type: string;            // MIME type
  kind: AttachmentKind;    // image and pdf go to the Ideation agent; other only by name
  size: number;            // bytes
  data?: string;           // base64, only for demo / local projects (kept in this browser, never committed)
}

export interface DesignScreen {
  id: string;              // SCR-1 (unique within the feature)
  name: string;
  purpose: string;
  reqIds: string[];        // requirements this screen delivers
  elements: string[];      // key components / content
  states: string[];        // empty, loading, error, success…
  frameUrl?: string;       // link to the frame in the design tool
}

/** Design of one feature. Coding is blocked until it is Approved. */
export interface Design {
  status: 'Draft' | 'Approved';
  summary: string;         // design approach: layout, navigation, patterns
  screens: DesignScreen[];
  url?: string;            // the feature's file/page in the design tool (Figma…)
  notes?: string;          // accessibility, responsive behaviour, open questions
  approvedBy?: string;
  approvedAt?: string;
}

export interface Feature {
  id: string;              // F-001 (stable key, also used in file names)
  name: string;
  idea: Idea;
  design?: Design;
  archived?: boolean;
  createdAt: string;
}

export interface Requirement {
  id: string;              // REQ-001
  featureId?: string;      // F-001
  title: string;
  story: string;           // As a … I want … so that …
  ac: string[];            // acceptance criteria (Given/When/Then)
  priority: 'Must' | 'Should' | 'Could';
  status: 'Draft' | 'Approved' | 'In build' | 'Done';
  intent?: string;         // compass/intent/<file>.md — explicit intent (else the feature's compass/intent/F-xxx.md)
  design?: string;         // compass/design/<file>.md — explicit design file, or "none: <reason>" for a change without UI
  approvedBy?: string;     // F-015 REQ-036: "<email> (<role>)" when approved by a signed-in person
  approvedAt?: string;
}

export interface TestCase {
  id: string;              // TC-001
  reqIds: string[];
  title: string;
  gherkin: string;
  type: 'Automated' | 'Manual';
  status: 'Not run' | 'Pass' | 'Fail';
  approvedBy?: string;     // F-015 REQ-036: who approved the test case
  approvedAt?: string;
}

export interface Spec {
  version: number;
  stack: string;           // repo-level tech stack
  features: Feature[];
  /** @deprecated v1 single idea — migrated into features[0] */
  idea?: Idea;
  requirements: Requirement[];
  tests: TestCase[];
  designTool?: DesignTool; // the project's one design tool (Figma project/file link)
  decisions: { id: string; title: string; decision: string; date: string; status?: string; context?: string; consequences?: string; reqIds?: string[] }[];
}

export interface FileChange {
  path: string;
  action: 'create' | 'update' | 'delete';
  content: string;
  before?: string;
  reason?: string;
  encoding?: 'base64';     // REQ-113: content is already base64 (binary files)
}

export type StepKind = 'plan' | 'retrieve' | 'tool_call' | 'tool_result' | 'model' | 'guardrail' | 'eval' | 'approval' | 'github' | 'error';

export interface TraceStep {
  t: string;               // ISO time
  kind: StepKind;
  title: string;
  detail?: string;
  ok?: boolean;
  tokens?: number;
}

export interface GuardrailResult { id: string; name: string; level: 'block' | 'warn' | 'pass'; message: string }
export interface EvalResult { id: string; name: string; score: number; max: number; note: string }

export type AgentId = 'ideation' | 'requirements' | 'designer' | 'testdesign' | 'coder' | 'reviewer' | 'release';

/** A quoted part of an agent's answer (REQ-050): where it came from, e.g. "REQ-051 · AC 2" or "src/app.ts", and the text. */
export interface Quote { source: string; text: string }
/** One message in a run's conversation (REQ-051 … REQ-054). */
export interface ConvTurn {
  id: string;
  at: string;
  who: 'you' | 'agent';
  kind?: 'ask' | 'revise';   // your message: what you asked for
  quotes?: Quote[];
  text: string;
  tokens?: number;           // agent answer: tokens used
  version?: number;          // agent answer to a revision: the version it produced
  summary?: string;          // "Proposal v2 — changed: …"
}
/** One version of a run's proposal / change set (REQ-053). The latest one is also in Run.proposal / Run.changes. */
export interface RunVersion { n: number; at: string; proposal?: Run['proposal']; changes: FileChange[]; output?: string; summary?: string }

export interface Run {
  id: string;
  /** F-015 REQ-037 AC4: the approval record written for this run; a retry after a failed GitHub step reuses it only for
   *  the same signed-in email and the same version (sig of proposal + changes). */
  approval?: { id: string; by: string; email: string; sig: string };
  /** F-015 REQ-124: the code review approval of this coding run's pull request. `by`/`email` only when a Firebase record
   *  was written (sign-in on); `sha` is the PR head it covers; `self` when the Dev who started the build approved it. */
  review?: { by?: string; email?: string; at: string; sha?: string; self?: boolean };
  /** F-015 REQ-125: the pull request was merged from Compass (`simulated` in the demo and for local projects). */
  merged?: { by?: string; at: string; simulated?: boolean };
  agent: AgentId;
  stage: Stage;
  featureId?: string;
  goal: string;
  status: 'running' | 'awaiting-approval' | 'approved' | 'rejected' | 'failed' | 'done';
  mode: 'live' | 'demo';
  startedAt: string;
  finishedAt?: string;
  steps: TraceStep[];
  changes: FileChange[];
  guardrails: GuardrailResult[];
  evals: EvalResult[];
  output?: string;          // markdown summary
  proposal?: { idea?: Partial<Idea>; requirements?: Requirement[]; design?: Design; tests?: TestCase[] };
  branch?: string;
  prNumber?: number;
  prUrl?: string;
  reqIds?: string[];
  conversation?: ConvTurn[];  // F-020: questions and revisions after the run
  versions?: RunVersion[];    // F-020: v1 … vN once the proposal was revised
  replying?: 'ask' | 'revise'; // F-020: the agent is answering a follow-up
}

export interface ReleaseRec { tag: string; name: string; url: string; date: string; prs: number[]; featureIds?: string[]; approvedBy?: string }

export interface Project {
  id: string;
  name: string;
  description: string;
  repo: RepoRef | null;     // null = local/demo project not yet on GitHub
  frameworkInstalled: boolean;
  spec: Spec;
  specSha?: string;         // sha of compass/spec.json on GitHub
  dirty: boolean;           // local spec changes not committed
  runs: Run[];
  releases: ReleaseRec[];
  demo?: boolean;
  /** F-015 REQ-044: a super admin created or imported it while signed in; "Continue setup" still has to run once the
   *  shared work token reaches the repository (starter = also add the starter site, for new repositories). */
  setupPending?: { starter: boolean };
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  roles?: Role[];      // REQ-121: the picked roles; read them with pickedRoles()
  role?: Role;        // the single role saved before REQ-121, read only by pickedRoles()
  lang: Lang;
  theme: 'light' | 'dark';
  githubToken?: string;
  githubUser?: string;
  apiKey?: string;
  model: string;
  requireApproval: boolean;   // human-in-the-loop gate before any GitHub write
  autoSync: boolean;          // auto-commit spec changes to GitHub
}

export interface State {
  settings: Settings;
  projects: Project[];
}
