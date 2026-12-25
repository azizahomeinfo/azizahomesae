import { useEffect, useRef, useState, type ReactNode } from "react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useBrief, useLead, useMembers } from "./queries";
import { useLeadContracts } from "./contractQueries";
import { useDesigns, useSignedUrls } from "./designQueries";
import {
  useChangeRequests, useDecideCR, useHandover, useIssues, useProjectFiles, useProjectTasks, useRaiseCR,
  useProjectCosts, useProjectValues, useSaveIssue, useTickHandover, useUploadProjectFile, useDeleteProjectFile, useLeadDealFiles, useSetInDrive, useUpdateProject, isDrawingKind, DRAWING_KINDS, DEAL_RECORD_KINDS, DEAL_CATEGORIES,
  type Issue, type Project, type ProjectFile, type FileOwner,
} from "./projectQueries";
import { PROJECT_STAGES, fileSize, signedAed } from "./projectConstants";
import { useWorkspace } from "./WorkspaceProvider";
import { isGmOr } from "./access";
import { aed, shortDate, todayISO } from "./format";
import { DriveLink, checkDriveUrl } from "./DriveLink";
import { NewTaskForm, TaskRow, isOverdue, dueTimeLabel, timeLeftLabel } from "./TaskList";
import CommentThread from "./CommentThread";
import BriefEditor from "./BriefEditor";
import BriefStatusPill from "./BriefStatusPill";
import DesignPackage from "./DesignPackage";
import { useDesignParam } from "./designParams";
import DesignImagesView from "./DesignImagesView";
import DesignStatusPill from "./DesignStatusPill";
import type { BriefStatus } from "./briefWorkflow";
import type { DesignStatus } from "./designSchema";
import { projectOwner, useFfeItems, useHandoverChecks, useRaiseSnagForItem, useSnags, useTickHandoverCheck } from "./ffeQueries";
import { PROPOSAL_CSS } from "./ProposalPages";
import { HandoverSheet, unitLabel, type SheetRow } from "./HandoverSheet";
import { docFileName, printAs } from "./printAs";
import { SnagList } from "./SnagList";
import { CoordinatorCountdown } from "./CoordinatorCountdown";

const Card = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
  <section className={cn("rounded-[var(--radius)] border border-border bg-card p-4 md:p-6 space-y-3", className)}>
    <h3 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{title}</h3>
    {children}
  </section>
);
const Row = ({ k, v, className }: { k: string; v: ReactNode; className?: string }) => (
  <div className="flex items-baseline justify-between gap-3 text-sm">
    <span className="text-muted-foreground">{k}</span>
    <span className={cn("text-right", className)}>{v ?? "—"}</span>
  </div>
);
const daysBetween = (a: string, b: string) => Math.round((new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime()) / 86400000);
const errMsg = (e: unknown, f: string) => (e instanceof Error ? e.message : f);

/* ---------------- overview ---------------- */

export const OverviewTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const commercial = member?.role === "gm" || member?.role === "sales";
  // Sales never fetch cost figures: contract value beside cost is the margin.
  const seesCost = member?.role === "gm" || member?.role === "designer" || member?.role === "coordinator";
  const { data: costs } = useProjectCosts(project.id, member?.role);
  const { data: values } = useProjectValues(member?.role);
  const value = values?.get(project.id) ?? null;
  const balance = value === null ? null : value - Number(project.received ?? 0);
  const left = project.handover_date ? daysBetween(todayISO(), project.handover_date) : null;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {commercial && (
          <Card title="Commercial">
            <Row k="Contract value" v={aed(value)} />
            <Row k="Received" v={aed(project.received)} />
            <Row k="Balance" v={aed(balance)} />
            <Row k="Payment status" v={project.pay_status} className={cn(project.pay_status === "Overdue" && "text-destructive")} />
            <Row k="Next due" v={project.next_due ? `${project.next_due}${project.next_due_date ? ` · ${shortDate(project.next_due_date)}` : ""}` : null} />
            {seesCost && (
              <>
                <Row k="Est. procurement" v={aed(costs?.est_proc ?? null)} />
                <Row k="Est. operations" v={aed(costs?.est_ops ?? null)} />
                <Row k="Actual procurement" v={aed(costs?.act_proc ?? null)} />
              </>
            )}
          </Card>
        )}
        <Card title="Schedule">
          <Row k="Start" v={shortDate(project.start_date)} />
          <Row k="Handover" v={shortDate(project.handover_date)} />
          <Row k="Drive folder" v={project.drive_url ? <DriveLink url={project.drive_url} /> : null} />
          <Row
            k="Days remaining"
            v={left === null ? null : project.stage === "Closed" ? "Closed" : left < 0 ? `${-left} days late` : `${left} days`}
            className={cn(left !== null && left < 0 && project.stage !== "Closed" && "text-destructive")}
          />
        </Card>
        <Card title="Progress">
          {[["Overall", project.overall_pct], ["Procurement", project.proc_pct]].map(([k, v]) => (
            <div key={k as string} className="space-y-1">
              <Row k={k as string} v={`${v}%`} />
              <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${v}%` }} /></div>
            </div>
          ))}
        </Card>
      </div>
      <CommentThread projectId={project.id} parentName={`${project.code} ${project.name}`} />
    </div>
  );
};

/* ---------------- brief / design ---------------- */

export const BriefTab = ({ project }: { project: Project }) => {
  const { data: lead, isLoading: l1 } = useLead(project.lead_id ?? undefined);
  const { data: brief, isLoading: l2 } = useBrief(project.lead_id ?? undefined);
  const [open, setOpen] = useState(false);
  if (!project.lead_id) return <Card title="Client brief"><p className="text-sm text-muted-foreground">No brief — this project was created directly.</p></Card>;
  if (l1 || l2) return <p className="text-muted-foreground">Loading…</p>;
  if (!lead || !brief) return <Card title="Client brief"><p className="text-sm text-muted-foreground">No brief{lead ? "" : " you can see"} for the originating lead.</p></Card>;
  return (
    <Card title="Client brief">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <BriefStatusPill status={brief.status as BriefStatus} />
        <Button variant="outline" onClick={() => setOpen(true)}>View brief</Button>
      </div>
      <BriefEditor open={open} onOpenChange={setOpen} lead={lead} brief={brief} viewOnly />
    </Card>
  );
};

export const DesignTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  if (member?.role === "coordinator") {
    // Images only (renders + mood board), read-only — never the design package with its FF&E tab and actions.
    return <Card title="Design">{project.lead_id ? <DesignImagesView leadId={project.lead_id} /> : <p className="text-sm text-muted-foreground">No design — this project was created directly.</p>}</Card>;
  }
  return <PackageDesignTab project={project} />;
};

const PackageDesignTab = ({ project }: { project: Project }) => {
  const { data: designs = [], isLoading } = useDesigns(project.lead_id ?? undefined);
  const { open, setOpen } = useDesignParam(project.lead_id);
  if (!project.lead_id) return <Card title="Design"><p className="text-sm text-muted-foreground">No design — this project was created directly.</p></Card>;
  if (isLoading) return <p className="text-muted-foreground">Loading…</p>;
  const accepted = designs.find((d) => d.status === "Accepted");
  return (
    <Card title="Design">
      {accepted ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Version {accepted.version} <DesignStatusPill status={accepted.status as DesignStatus} className="ml-2" /></p>
          <Button variant="outline" onClick={() => setOpen(true)}>View approved design</Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No accepted design yet.</p>
      )}
      <DesignPackage leadId={project.lead_id} open={open} onOpenChange={setOpen} viewOnly />
    </Card>
  );
};

/* ---------------- timeline ---------------- */

export const TimelineTab = ({ project }: { project: Project }) => {
  const idx = PROJECT_STAGES.indexOf(project.stage as (typeof PROJECT_STAGES)[number]);
  return (
    <Card title="Timeline">
      <ol className="space-y-3">
        {PROJECT_STAGES.map((s, i) => (
          <li key={s} className="flex items-start gap-3">
            <span className={cn("mt-1 h-3 w-3 shrink-0 rounded-full border", i < idx ? "border-primary bg-primary/40" : i === idx ? "border-primary bg-primary" : "border-border")} />
            <div className="text-sm">
              <p className={cn(i > idx && "text-muted-foreground")}>{s}{i === idx && " · current"}</p>
              {i === 0 && project.start_date && <p className="text-xs text-muted-foreground">Started {shortDate(project.start_date)}</p>}
              {s === "Handover" && project.handover_date && <p className="text-xs text-muted-foreground">Planned {shortDate(project.handover_date)}</p>}
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">Dates each stage was reached are not tracked yet.</p>
    </Card>
  );
};

/* ---------------- tasks ---------------- */

export const TasksTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: tasks = [], isLoading, error } = useProjectTasks(project.id);
  const countdown = isGmOr(member, "coordinator");
  return (
    <div className="space-y-6">
    {countdown && <CoordinatorCountdown project={project} tasks={tasks} loading={isLoading} error={error} />}
    <Card title="Tasks">
      <NewTaskForm project={project} />
      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : tasks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No tasks yet.</p>
      ) : (
        <ul className="divide-y divide-border">{tasks.map((t) => <TaskRow key={t.id} task={t} />)}</ul>
      )}
    </Card>
    </div>
  );
};

/* ---------------- issues ---------------- */

const SEVERITIES = ["Low", "Medium", "High"] as const;
const ISSUE_STATUSES = ["Open", "Escalated", "Resolved"] as const;
const NONE = "__none";

const IssueDialog = ({ projectId, issue, open, onOpenChange }: { projectId: string; issue: Issue | null; open: boolean; onOpenChange: (o: boolean) => void }) => {
  const save = useSaveIssue();
  const [title, setTitle] = useState(issue?.title ?? "");
  const [detail, setDetail] = useState(issue?.detail ?? "");
  const submit = async () => {
    const t = title.trim();
    if (!t) return toast.error("Give the issue a title");
    try {
      await save.mutateAsync({ id: issue?.id, projectId, values: { title: t.slice(0, 300), detail: detail.trim() || null } });
      onOpenChange(false);
    } catch (e) { toast.error(errMsg(e, "Could not save")); }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{issue ? "Edit issue" : "New issue"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5"><Label htmlFor="is-t">Title</Label><Input id="is-t" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="is-d">Detail</Label><Textarea id="is-d" rows={3} value={detail} onChange={(e) => setDetail(e.target.value)} /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={submit} disabled={save.isPending}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const IssuesTab = ({ project }: { project: Project }) => {
  const { data: issues = [], isLoading } = useIssues(project.id);
  const { data: members = [] } = useMembers();
  const save = useSaveIssue();
  const [editing, setEditing] = useState<Issue | null>(null);
  const [open, setOpen] = useState(false);
  const patch = (i: Issue, values: Partial<Issue>) =>
    save.mutate({ id: i.id, projectId: project.id, values }, { onError: (e) => toast.error(errMsg(e, "Could not update")) });

  return (
    <Card title="Issues">
      <Button size="sm" onClick={() => { setEditing(null); setOpen(true); }}>Raise issue</Button>
      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : issues.length === 0 ? (
        <p className="text-sm text-muted-foreground">No issues raised.</p>
      ) : (
        <ul className="divide-y divide-border">
          {issues.map((i) => (
            <li key={i.id} className="space-y-2 py-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className={cn("break-words text-sm", i.status === "Resolved" && "text-muted-foreground line-through")}>{i.title}</p>
                  {i.detail && <p className="whitespace-pre-wrap break-words text-xs text-muted-foreground">{i.detail}</p>}
                  <p className="text-xs text-muted-foreground">Raised {shortDate(i.raised_on)}{i.resolved_at && ` · resolved ${shortDate(i.resolved_at)}`}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => { setEditing(i); setOpen(true); }}>Edit</Button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <Select value={i.severity} onValueChange={(v) => patch(i, { severity: v as Issue["severity"] })}>
                  <SelectTrigger aria-label="Severity" className={cn(i.severity === "High" && "text-destructive")}><SelectValue /></SelectTrigger>
                  <SelectContent>{SEVERITIES.map((s) => <SelectItem key={s} value={s}>{s} severity</SelectItem>)}</SelectContent>
                </Select>
                <Select value={i.owner_id ?? NONE} onValueChange={(v) => patch(i, { owner_id: v === NONE ? null : v })}>
                  <SelectTrigger aria-label="Owner"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NONE}>No owner</SelectItem>
                    {members.filter((m) => m.active).map((m) => <SelectItem key={m.user_id} value={m.user_id}>{m.full_name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={i.status} onValueChange={(v) => patch(i, { status: v as Issue["status"] })}>
                  <SelectTrigger aria-label="Status"><SelectValue /></SelectTrigger>
                  <SelectContent>{ISSUE_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </li>
          ))}
        </ul>
      )}
      {open && <IssueDialog key={editing?.id ?? "new"} projectId={project.id} issue={editing} open={open} onOpenChange={setOpen} />}
    </Card>
  );
};

/* ---------------- change requests ---------------- */

export const ChangesTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: crs = [], isLoading } = useChangeRequests(project.id);
  const { data: members = [] } = useMembers();
  const raise = useRaiseCR();
  const decide = useDecideCR();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [cost, setCost] = useState("0");
  const [days, setDays] = useState("0");
  const isGm = member?.role === "gm";
  // The coordinator sees the scope and the days, never what the client is charged.
  const showMoney = member?.role !== "coordinator";
  const approvedTotal = crs.filter((c) => c.status === "Approved").reduce((s, c) => s + Number(c.cost_delta ?? 0), 0);

  const submit = async () => {
    const t = title.trim();
    const c = showMoney ? Number(cost) : 0; const d = Number(days);
    if (!t) return toast.error("Give the change a title");
    if (Number.isNaN(c) || !Number.isInteger(d)) return toast.error(showMoney ? "Cost and days must be numbers (days whole)" : "Days must be a whole number");
    try {
      await raise.mutateAsync({ project_id: project.id, title: t.slice(0, 300), detail: detail.trim() || null, ...(showMoney ? { cost_delta: c } : {}), days_delta: d, source: member?.full_name ?? null });
      setOpen(false); setTitle(""); setDetail(""); setCost("0"); setDays("0");
    } catch (e) { toast.error(errMsg(e, "Could not raise")); }
  };

  return (
    <Card title="Change requests">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {showMoney ? <p className="text-sm">Approved total: <span className={cn(approvedTotal < 0 && "text-destructive")}>{signedAed(approvedTotal)}</span></p> : <span />}
        <Button size="sm" onClick={() => setOpen(true)}>Raise change request</Button>
      </div>
      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : crs.length === 0 ? (
        <p className="text-sm text-muted-foreground">No change requests.</p>
      ) : (
        <ul className="divide-y divide-border">
          {crs.map((c) => (
            <li key={c.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="break-words text-sm">{c.title}</p>
                {c.detail && <p className="whitespace-pre-wrap break-words text-xs text-muted-foreground">{c.detail}</p>}
                <p className="text-xs text-muted-foreground">
                  {showMoney && c.cost_delta != null && <><span className={cn(c.cost_delta < 0 && "text-destructive")}>{signedAed(c.cost_delta)}</span>{" · "}</>}
                  {c.days_delta > 0 ? `+${c.days_delta}` : c.days_delta < 0 ? `−${-c.days_delta}` : 0} days · raised {shortDate(c.raised_on)}
                </p>
                <p className="text-xs">
                  {c.status}
                  {c.decided_at && <span className="text-muted-foreground"> by {members.find((m) => m.user_id === c.decided_by)?.full_name ?? "someone"} {formatDistanceToNow(new Date(c.decided_at), { addSuffix: true })}</span>}
                </p>
              </div>
              {isGm && c.status === "Pending Approval" && member && (
                <div className="flex gap-2">
                  <Button size="sm" disabled={decide.isPending} onClick={() => decide.mutate({ id: c.id, projectId: project.id, approve: true, by: member.user_id }, { onError: (e) => toast.error(errMsg(e, "Failed")) })}>Approve</Button>
                  <Button size="sm" variant="outline" disabled={decide.isPending} onClick={() => decide.mutate({ id: c.id, projectId: project.id, approve: false, by: member.user_id }, { onError: (e) => toast.error(errMsg(e, "Failed")) })}>Reject</Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Raise change request</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5"><Label htmlFor="cr-t">Title</Label><Input id="cr-t" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="cr-d">Detail</Label><Textarea id="cr-d" rows={3} value={detail} onChange={(e) => setDetail(e.target.value)} /></div>
            <div className="grid grid-cols-2 gap-3">
              {showMoney && <div className="space-y-1.5"><Label htmlFor="cr-c">Cost change (AED)</Label><Input id="cr-c" inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} /></div>}
              <div className="space-y-1.5"><Label htmlFor="cr-n">Days change</Label><Input id="cr-n" inputMode="numeric" value={days} onChange={(e) => setDays(e.target.value)} /></div>
            </div>
            <p className="text-xs text-muted-foreground">{showMoney ? "Use a negative number for savings or time gained." : "Use a negative number for time gained. Sales or the GM add the cost."}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit} disabled={raise.isPending}>Raise</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

/* ---------------- snagging (handover checklist only) ---------------- */

/**
 * Every line the client signed for, ticked off on site. "Inventory list signed" used to be one checkbox
 * standing in for a hundred items; this is the list itself, in contract order, with room for what is
 * wrong with a line rather than only whether it is there (Veronica, 2026-11-28: "make sure when sales
 * handover then all is there"). Internal rows are left out — the client never signed for those.
 */
/** lower(room)|lower(item): the same key the database stores, so a line is one line everywhere. */
const lineKeyOf = (room: string, item: string) =>
  `${room.trim().toLowerCase()}|${item.trim().toLowerCase()}`;

const InventoryCheck = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: rows = [], isLoading } = useFfeItems(projectOwner(project.id), false);
  const { data: contracts = [] } = useLeadContracts(project.lead_id ?? undefined);
  const { data: checks = [] } = useHandoverChecks(project.id);
  const { data: snags = [] } = useSnags(project.id);
  const { data: members = [] } = useMembers();
  const tick = useTickHandoverCheck();
  const raise = useRaiseSnagForItem();
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const snagById = new Map(snags.map((sn) => [sn.id, sn]));
  // The sheet is mounted only while printing: off-screen so nobody sees it, and torn down on
  // afterprint. The print stylesheet pulls it back into flow and hides the rest of the workspace.
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    if (!printing) return;
    const off = () => setPrinting(false);
    window.addEventListener("afterprint", off);
    // afterprint is not guaranteed — it does not fire at all in some contexts, and Safari's print()
    // can return before it. Without this the sheet stayed mounted and the button sat on "Preparing…"
    // until the page was reloaded. The timer is long enough not to pull the sheet out from under a
    // print dialog that is still open.
    const bail = window.setTimeout(off, 30_000);
    return () => { window.removeEventListener("afterprint", off); window.clearTimeout(bail); };
  }, [printing]);
  const ffe = rows.filter((r) => !r.internal);
  /**
   * TWO lists, because they are two different jobs (Veronica, 2026-12-03):
   *   client   — exactly what the contract says, walked through with the client at handover.
   *   internal — the FF&E list, which is more specific: decorative items, how many were ordered, and
   *              the "Internal" rooms that were bought but never sold to the client.
   * A tick is stored against the line, not against a list, so an item that appears on both is checked
   * once and shows checked on both. Snags raised from either land in the same snag list.
   */
  const [view, setView] = useState<"client" | "internal">("client");
  // The checklist is what the CLIENT SIGNED, not what procurement happens to hold. Every project with
  // a contract had drifted from it, and in the dangerous direction too: Rohit's signed contract had 17
  // lines that were never on the FF&E list, so they were never checked (Veronica, 2026-11-28).
  const contract = contracts[0];
  const cSections = (contract?.doc?.sections ?? []) as { title: string; items: { item: string; qty: string }[] }[];
  type Line = { key: string; room: string; item: string; qty: number; itemId: string | null; extra?: boolean };
  /**
   * Pair each contract line with the FF&E row that fulfils it by ITEM NAME, preferring a row in the
   * matching room. The room alone is not reliable: Rohit's contract says "Guest Bedroom 1" where his
   * FF&E calls it "Guest Bedroom 1(Green)", and matching on room+item flagged all 28 of those lines as
   * nothing-bought. Each row is consumed once, so two "Nightstands" lines take two rows.
   */
  const pool = new Map<string, typeof ffe>();
  for (const r of ffe) {
    const k = r.item.trim().toLowerCase();
    pool.set(k, [...(pool.get(k) ?? []), r]);
  }
  const take = (section: string, item: string) => {
    const k = item.trim().toLowerCase();
    const list = pool.get(k);
    if (!list?.length) return null;
    const sec = section.trim().toLowerCase();
    let at = list.findIndex((r) => r.room.trim().toLowerCase() === sec);
    if (at < 0) at = list.findIndex((r) => {
      const room = r.room.trim().toLowerCase();
      return room.startsWith(sec) || sec.startsWith(room);
    });
    if (at < 0) at = 0;
    const [row] = list.splice(at, 1);
    if (!list.length) pool.delete(k);
    return row;
  };
  const fromContract: Line[] = cSections.flatMap((sec) =>
    (sec.items ?? []).map((it, n) => {
      const row = take(sec.title, it.item);
      return {
        // n keeps two identical lines in one section apart; the key is what the tick is stored under.
        key: lineKeyOf(sec.title, it.item) + (n ? `#${n}` : ""),
        room: sec.title, item: it.item, qty: Number(it.qty) || 1, itemId: row?.id ?? null,
      };
    }));
  // The internal list is the FF&E list whole, including the "Internal" rooms that hold what was bought
  // but never sold — the client's list must never show those, this one must.
  const internalLines: Line[] = [...rows]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((r) => ({ key: lineKeyOf(r.room, r.item), room: r.room, item: r.item,
                   qty: Number(r.qty ?? 0), itemId: r.id, extra: !!r.internal }));
  const showClient = view === "client" && !!contract;
  const items: Line[] = showClient ? fromContract : internalLines;
  const by = new Map(checks.map((c) => [c.line_key, c]));
  const present = items.filter((i) => by.get(i.key)?.present).length;
  const missing = items.length - present;
  const rooms = [...new Map(items.map((i) => [`${i.extra ? "1" : "0"}|${i.room}`, true])).keys()];
  const clientCount = fromContract.length;
  const internalCount = internalLines.length;
  const sheetRows: SheetRow[] = items.map((i) => {
    const c = by.get(i.key);
    const sn = c?.snag_id ? snagById.get(c.snag_id) : undefined;
    return {
      id: i.key, room: i.extra ? `${i.room} · internal, not sold` : i.room, item: i.item, qty: i.qty,
      present: !!c?.present, note: c?.note ?? null,
      snagRef: sn?.ref ?? null, snagStatus: sn?.status ?? null,
    };
  });
  const download = () => {
    setPrinting(true);
    // Two frames: the sheet has to be laid out before the print dialog captures the page.
    requestAnimationFrame(() => requestAnimationFrame(() =>
      printAs(docFileName(showClient ? "Handover Checklist" : "Handover Checklist (internal)",
                          project.name, project.code))));
  };

  if (isLoading) return <Card title="Inventory check"><p className="text-sm text-muted-foreground">Loading…</p></Card>;
  if (!items.length) return <Card title="Inventory check"><p className="text-sm text-muted-foreground">No contract and no item list on this project yet.</p></Card>;
  return (
    <Card title={`Inventory check · ${showClient ? "client" : "internal"} · ${present} of ${items.length}`}>
      {printing && (
        <div style={{ position: "fixed", left: "-200vw", top: 0 }} aria-hidden>
          <style>{PROPOSAL_CSS}</style>
          <HandoverSheet source={showClient ? "contract" : "FF&E list"} internal={!showClient} rows={sheetRows}
            facts={{
              client: project.name, code: project.code, unit: unitLabel(project.unit, project.property),
              unitType: project.unit_type, area: project.location, handover: project.handover_date,
              designer: members.find((m) => m.user_id === project.designer_id)?.full_name ?? null,
              coordinator: [...new Set([project.coordinator_id, project.co_coordinator_id])].map((id) => members.find((m) => m.user_id === id)?.full_name).filter(Boolean).join(" & ") || null,
            }} />
        </div>
      )}
      {/* Two lists, two jobs: the client walks the contract, we walk the FF&E list. */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex rounded-[var(--radius)] border border-border p-0.5">
          <button type="button" onClick={() => setView("client")} disabled={!contract}
            className={cn("rounded-[calc(var(--radius)-2px)] px-3 py-1 text-xs",
              showClient ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              !contract && "cursor-not-allowed opacity-50")}>
            Client · {clientCount}
          </button>
          <button type="button" onClick={() => setView("internal")}
            className={cn("rounded-[calc(var(--radius)-2px)] px-3 py-1 text-xs",
              !showClient ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
            Internal · {internalCount}
          </button>
        </div>
        <Button size="sm" variant="outline" className="ml-auto shrink-0" onClick={download}>
          Download {showClient ? "client" : "internal"} list
        </Button>
      </div>
      <p className="mb-3 text-sm text-muted-foreground">
        {showClient
          ? `Exactly what the ${contract?.status === "Draft" ? "draft contract" : contract?.status === "Signed" ? "contract the client signed" : "contract"} lists — this is the one you walk through with the client. `
          : "The FF&E list in full, including anything bought but never sold to the client. This is ours, not the client's. "}
        {!contract && "No contract on this project yet, so there is no client list. "}
        {missing === 0
          ? "Everything is accounted for."
          : `${missing} item${missing === 1 ? "" : "s"} still to check. Tick what is in the unit; anything you can't tick becomes a snag on the list above.`}
      </p>
      <div className="space-y-4">
        {rooms.map((roomKey) => {
          const extra = roomKey.startsWith("1|");
          const room = roomKey.slice(2);
          const inRoom = items.filter((i) => `${i.extra ? "1" : "0"}|${i.room}` === roomKey);
          const okRoom = inRoom.filter((i) => by.get(i.key)?.present).length;
          return (
            <section key={roomKey}>
              <h4 className="mb-1 text-[11px] uppercase tracking-[0.2em] text-primary">
                {room} · {okRoom} of {inRoom.length}
                {extra && <span className="ml-2 normal-case tracking-normal text-muted-foreground">internal — bought, not sold to the client</span>}
              </h4>
              <ul className="divide-y divide-border">
                {inRoom.map((i) => {
                  const c = by.get(i.key);
                  const open = noteFor === i.key;
                  const snag = c?.snag_id ? snagById.get(c.snag_id) : undefined;
                  const qty = i.qty;
                  return (
                    <li key={i.key} className="py-2">
                      <div className="flex items-start gap-3">
                        <Checkbox id={`inv-${i.key}`} className="mt-0.5" checked={!!c?.present} disabled={!member}
                          onCheckedChange={(v) => member && tick.mutate(
                            { projectId: project.id, lineKey: i.key, itemId: i.itemId, present: v === true, by: member.user_id },
                            { onError: (e) => toast.error(errMsg(e, "Could not save the check")) })} />
                        <label htmlFor={`inv-${i.key}`} className="min-w-0 flex-1 text-sm">
                          <span className={cn(c?.present && "text-muted-foreground line-through")}>{i.item}</span>
                          <span className="text-muted-foreground"> × {qty}</span>
                          {showClient && !i.itemId && (
                            <span className="ml-2 text-xs text-warning">not on the FF&amp;E list — nothing was bought for this line</span>
                          )}
                          {snag && (
                            <span className="block text-xs">
                              <span className={cn("font-medium", snag.status === "Verified" ? "text-muted-foreground" : "text-destructive")}>
                                {snag.ref ?? "Snag"} · {snag.status}
                              </span>
                              {c?.note && <span className="text-muted-foreground"> — {c.note}</span>}
                            </span>
                          )}
                          {!snag && c?.note && <span className="block text-xs text-destructive">{c.note}</span>}
                        </label>
                        {/* One snag per line: while it is open the button points at it instead of raising another. */}
                        {!snag ? (
                          <Button variant="ghost" size="sm" className="shrink-0" disabled={!!c?.present}
                            onClick={() => { setReason(""); setNoteFor(open ? null : i.key); }}>
                            Can&rsquo;t tick
                          </Button>
                        ) : (
                          <span className="shrink-0 self-center text-xs text-muted-foreground">Snag raised</span>
                        )}
                      </div>
                      {open && member && !snag && (
                        <div className="mt-2 flex flex-wrap gap-2 pl-7">
                          <Input autoFocus value={reason} className="min-w-[14rem] flex-1"
                            placeholder="What is wrong? e.g. delivered scratched, wrong finish, 2 of 8 arrived"
                            onChange={(e) => setReason(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter" && reason.trim()) (e.target as HTMLInputElement).blur(); }} />
                          <Button size="sm" disabled={!reason.trim() || raise.isPending}
                            onClick={() => raise.mutate(
                              { projectId: project.id, lineKey: i.key, itemId: i.itemId, room, item: i.item, qty, reason },
                              { onSuccess: () => { toast.success("Snag raised"); setNoteFor(null); setReason(""); },
                                onError: (e) => toast.error(errMsg(e, "Could not raise the snag")) })}>
                            {raise.isPending ? "Raising…" : "Raise snag"}
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setNoteFor(null)}>Cancel</Button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Card>
  );
};

export const SnaggingTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: items = [], isLoading } = useHandover(project.id);
  const { data: snags = [] } = useSnags(project.id);
  const { data: members = [] } = useMembers();
  const tick = useTickHandover();
  // "Snag list closed" is satisfied automatically once there is at least one snag and all are verified.
  const snagsClosed = snags.length > 0 && snags.every((s) => s.status === "Verified");
  // "Inventory list signed" is the old one-tick stand-in for the whole list; now that every line is
  // checked individually, it satisfies itself once nothing is outstanding.
  const { data: invRows = [] } = useFfeItems(projectOwner(project.id), false);
  const { data: invChecks = [] } = useHandoverChecks(project.id);
  const invItems = invRows.filter((r) => !r.internal);
  const invDone = invItems.length > 0 && invItems.every((i) => invChecks.some((c) => c.item_id === i.id && c.present));
  const isAuto = (label: string) =>
    (label === "Snag list closed" && snagsClosed) || (label === "Inventory list signed" && invDone);
  const done = items.filter((i) => i.done || isAuto(i.label)).length;
  return (
    <div className="space-y-4">
      <SnagList project={project} snags={snags} />
      <InventoryCheck project={project} />
      <Card title={`Handover checklist · ${done} of ${items.length}`}>
        {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
          <ul className="divide-y divide-border">
            {items.map((i) => {
              const auto = isAuto(i.label);
              const checked = i.done || auto;
              return (
                <li key={i.id} className="flex items-start gap-3 py-3">
                  <Checkbox id={`ho-${i.id}`} className="mt-0.5" checked={checked} disabled={!member || auto}
                    onCheckedChange={(c) => member && tick.mutate({ id: i.id, projectId: project.id, done: c === true, by: member.user_id }, { onError: (e) => toast.error(errMsg(e, "Failed")) })} />
                  <label htmlFor={`ho-${i.id}`} className="min-w-0 flex-1 text-sm">
                    <span className={cn(checked && "text-muted-foreground line-through")}>{i.label}</span>
                    {auto && !i.done ? (
                      <span className="block text-xs text-muted-foreground">
                        {i.label === "Inventory list signed" ? "Automatically satisfied — every item on the list is accounted for" : "Automatically satisfied — every snag is verified"}
                      </span>
                    ) : i.done && i.done_at && (
                      <span className="block text-xs text-muted-foreground">
                        {members.find((m) => m.user_id === i.done_by)?.full_name ?? "Someone"} · {shortDate(i.done_at)}
                      </span>
                    )}
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
};

/* ---------------- files ---------------- */

const FILE_CATEGORIES = [...DRAWING_KINDS, "Contract", "Invoice", "Floor plan", "Quote", "Photo", "Other"];
// Designers and coordinators can't file deal records (Contract, Quote, …); the database refuses them too.
const fileCategoriesFor = (role: string | undefined) =>
  role === "designer" || role === "coordinator" ? FILE_CATEGORIES.filter((c) => !(DEAL_CATEGORIES as readonly string[]).includes(c)) : FILE_CATEGORIES;
const MAX_FILE = 25 * 1024 * 1024;

export const FilesTab = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: files = [], isLoading } = useProjectFiles(project.id);
  const { data: members = [] } = useMembers();
  const { data: urls } = useSignedUrls(files.map((f) => f.storage_path));
  const upload = useUploadProjectFile();
  const { data: ptasks = [] } = useProjectTasks(project.id);
  const firstMissing = DRAWING_KINDS.find((k) => ptasks.some((t) => t.drawing_kind === k) && !files.some((f) => f.category === k));
  const [picked, setCategory] = useState<string | null>(null);
  const category = picked ?? firstMissing ?? "Other";
  const input = useRef<HTMLInputElement>(null);

  const onFiles = async (list: FileList | null) => {
    if (!list || !member) return;
    for (const file of Array.from(list)) {
      if (file.size > MAX_FILE) { toast.error(`${file.name} is over 25 MB`); continue; }
      try {
        await upload.mutateAsync({ projectId: project.id, leadId: project.lead_id, file, category, by: member.user_id });
      } catch (e) { toast.error(errMsg(e, `Could not upload ${file.name}`)); }
    }
    if (input.current) input.current.value = "";
  };

  return (
    <Card title="Files">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="sm:w-44" aria-label="Category"><SelectValue /></SelectTrigger>
          <SelectContent>{fileCategoriesFor(member?.role).map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
        <input ref={input} type="file" multiple className="hidden" onChange={(e) => onFiles(e.target.files)} />
        <Button onClick={() => input.current?.click()} disabled={upload.isPending}>{upload.isPending ? "Uploading…" : "Upload files"}</Button>
      </div>
      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : files.length === 0 ? (
        <p className="text-sm text-muted-foreground">No files yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {files.map((f) => {
            const url = urls?.get(f.storage_path);
            return (
              <li key={f.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="break-all text-sm">{f.file_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {f.category ?? "Other"} · {fileSize(f.size_bytes)} · {members.find((m) => m.user_id === f.uploaded_by)?.full_name ?? "Someone"} · {shortDate(f.created_at)}
                  </p>
                  {isDrawingKind(f.category) && <InDriveBox file={f} projectId={project.id} />}
                </div>
                {url ? (
                  <Button asChild variant="outline" size="sm"><a href={url} target="_blank" rel="noreferrer" download={f.file_name}>Download</a></Button>
                ) : (
                  <span className="text-xs text-muted-foreground">…</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
};

/** Upload / list / replace / delete for one file category. Replace = upload the new file, then delete the old one.
 *  versioned: no in-place replace; the newest file is current and older ones stay visible as superseded. */
export const FileSlot = ({ owner, category, files, canUpload, accept, versioned }: {
  owner: FileOwner; category: string; files: ProjectFile[]; canUpload: boolean; accept?: string; versioned?: boolean;
}) => {
  const { member } = useWorkspace();
  const { data: urls } = useSignedUrls(files.map((f) => f.storage_path));
  const upload = useUploadProjectFile();
  const del = useDeleteProjectFile();
  const input = useRef<HTMLInputElement>(null);
  const [replacing, setReplacing] = useState<ProjectFile | null>(null);
  const mine = (f: ProjectFile) => member && (f.uploaded_by === member.user_id || member.role === "gm");
  const sorted = versioned ? [...files].sort((a, b) => b.created_at.localeCompare(a.created_at)) : files;

  const onFiles = async (list: FileList | null) => {
    if (!list || !member) return;
    const old = replacing;
    for (const file of Array.from(list)) {
      if (file.size > MAX_FILE) { toast.error(`${file.name} is over 25 MB`); continue; }
      try { await upload.mutateAsync({ ...owner, file, category, by: member.user_id }); }
      catch (e) { toast.error(errMsg(e, `Could not upload ${file.name}`)); return; }
    }
    // Upload first, delete after, so a replaced drawing never leaves its task reopened in between.
    if (old) del.mutate({ ...owner, id: old.id, path: old.storage_path }, { onError: (e) => toast.error(errMsg(e, "Could not remove the old file")) });
    setReplacing(null);
    if (input.current) input.current.value = "";
  };
  const pick = (f: ProjectFile | null) => { setReplacing(f); input.current?.click(); };

  return (
    <div className="py-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm">{category}</span>
        <div className="flex items-center gap-2">
          <span className={cn("text-xs", files.length ? "text-success" : "text-muted-foreground")}>{files.length ? `${files.length} file${files.length > 1 ? "s" : ""}` : "not uploaded"}</span>
          {canUpload && <Button size="sm" variant="outline" disabled={upload.isPending} onClick={() => pick(null)}>{upload.isPending ? "Uploading…" : versioned && files.length ? "Upload new version" : "Upload"}</Button>}
        </div>
      </div>
      <input ref={input} type="file" multiple={!replacing} accept={accept} className="hidden" onChange={(e) => onFiles(e.target.files)} />
      {files.length > 0 && (
        <ul className="space-y-1">
          {sorted.map((f, i) => (
            <li key={f.id} className={cn("flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius)] bg-muted/40 px-2 py-1.5 text-xs", versioned && i > 0 && "opacity-70")}>
              <span className="min-w-0 break-all">
                {f.file_name} · {shortDate(f.created_at)}
                {versioned && <span className={cn("ml-1", i === 0 ? "text-primary" : "text-muted-foreground")}>· {i === 0 ? "current" : "superseded"}</span>}
                {owner.projectId && isDrawingKind(f.category) && <InDriveBox file={f} projectId={owner.projectId} />}
              </span>
              <span className="flex gap-1">
                {urls?.get(f.storage_path) && <Button asChild size="sm" variant="ghost" className="h-7"><a href={urls.get(f.storage_path)} target="_blank" rel="noreferrer">Open</a></Button>}
                {!versioned && canUpload && mine(f) && <Button size="sm" variant="ghost" className="h-7" onClick={() => pick(f)}>Replace</Button>}
                {mine(f) && <Button size="sm" variant="ghost" className="h-7 text-destructive" onClick={() => {
                  if (confirm(`Delete ${f.file_name}?`)) del.mutate({ ...owner, id: f.id, path: f.storage_path }, { onError: (e) => toast.error(errMsg(e, "Could not delete")) });
                }}>Delete</Button>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/** The designer's four drawings, grouped by type and kept on the project permanently. Tasks follow uploads in the database. */
export const DrawingsChecklist = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: tasks = [] } = useProjectTasks(project.id);
  const { data: files = [] } = useProjectFiles(project.id);
  const drawing = tasks.filter((t) => t.drawing_kind);
  const anyDrawing = files.some((f) => (DRAWING_KINDS as readonly string[]).includes(f.category ?? ""));
  if (!drawing.length && !anyDrawing) return null;
  const stateOf = (k: string) => {
    const of = files.filter((f) => f.category === k);
    return !of.length ? "none" : of.some((f) => f.in_drive) ? "done" : "notDrive";
  };
  const missing = DRAWING_KINDS.filter((k) => stateOf(k) !== "done").length;
  const late = drawing.some((t) => isOverdue(t));
  const canUpload = member?.role === "designer" || member?.role === "gm";
  return (
    <section className={cn("rounded-[var(--radius)] border p-4 md:p-6", late ? "border-destructive/50 bg-destructive/5" : "border-border bg-card")}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Drawings</h3>
        <p className={cn("text-xs", late ? "text-destructive" : "text-muted-foreground")}>
          {missing === 0 ? "All 4 done — uploaded and in Drive" : `${missing} of 4 outstanding${late ? " · overdue" : ""}`}
        </p>
      </div>
      <div className="divide-y divide-border">
        {DRAWING_KINDS.map((k) => {
          const t = drawing.find((x) => x.drawing_kind === k);
          const st = stateOf(k);
          return (
            <div key={k}>
              <p className={cn("pt-3 text-xs font-medium", st === "done" ? "text-success" : st === "notDrive" ? "text-warning" : "text-muted-foreground")}>
                {k}: {st === "done" ? "Done" : st === "notDrive" ? "Uploaded — not yet in the client's Drive folder" : "Not uploaded"}
              </p>
              {t?.due_at && !t.done && (
                <p className={cn("pt-3 text-xs", isOverdue(t) ? "text-destructive" : "text-muted-foreground")}>
                  Due {dueTimeLabel(t.due_at)} · {timeLeftLabel(t.due_at)}
                </p>
              )}
              <FileSlot owner={{ projectId: project.id, leadId: null }} category={k} files={files.filter((f) => f.category === k)} canUpload={canUpload} />
            </div>
          );
        })}
      </div>
      <p className="pt-2 text-xs text-muted-foreground">Each drawing task closes only when a file is uploaded here and ticked "Also in the client's Google Drive folder". Un-ticking or deleting it reopens the task. Deadlines are Dubai time, counted from when the project was created.</p>
    </section>
  );
};

/** Record of the deal: the client-signed contract and the proposal that was sent. Sales and GM upload and open them; designers and coordinators never see this card.
 *  New uploads never overwrite — older files stay listed as superseded. These categories never touch drawing tasks. */
export const SignedContractCard = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const { data: files = [] } = useProjectFiles(project.id);
  const canUpload = member?.role === "sales" || member?.role === "gm";
  const deal = files.filter((f) => (DEAL_RECORD_KINDS as readonly string[]).includes(f.category ?? ""));
  if (member?.role === "designer" || member?.role === "coordinator") return null;
  if (!canUpload && !deal.length) return null;
  return (
    <section className="rounded-[var(--radius)] border border-primary/40 bg-card p-4 md:p-6">
      <h3 className="text-[11px] uppercase tracking-[0.25em] text-primary">Record of the deal</h3>
      <div className="divide-y divide-border">
        {DEAL_RECORD_KINDS.map((k) => (
          <FileSlot key={k} owner={{ projectId: project.id, leadId: project.lead_id }} category={k} files={files.filter((f) => f.category === k)} canUpload={canUpload} accept="application/pdf,image/*" versioned />
        ))}
      </div>
      <p className="pt-2 text-xs text-muted-foreground">What the client actually signed and was sent. Uploading a new version keeps the earlier ones.</p>
    </section>
  );
};

export const ComingSoon = () => (
  <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">Coming in the next release.</div>
);

/** Record of the deal on the lead: sales owner and GM file the signed contract and proposal before any project exists.
 *  The same rows become the project's when it is created (ws_carry_deal_files) — no copies, no re-upload. */
export const LeadDealCard = ({ lead }: { lead: { id: string; sales_id: string | null; converted_project_id: string | null } }) => {
  const { member } = useWorkspace();
  const { data: files = [] } = useLeadDealFiles(lead.id);
  const canUpload = member?.role === "gm" || (member?.role === "sales" && lead.sales_id === member.user_id);
  if (member?.role === "designer" || (!canUpload && !files.length)) return null;
  const owner: FileOwner = { projectId: lead.converted_project_id, leadId: lead.id };
  return (
    <section className="rounded-[var(--radius)] border border-primary/40 bg-card p-4 md:p-6">
      <h3 className="text-[11px] uppercase tracking-[0.25em] text-primary">Record of the deal</h3>
      <div className="divide-y divide-border">
        {DEAL_RECORD_KINDS.map((k) => (
          <FileSlot key={k} owner={owner} category={k} files={files.filter((f) => f.category === k)} canUpload={canUpload} accept="application/pdf,image/*" versioned />
        ))}
      </div>
      <p className="pt-2 text-xs text-muted-foreground">The signed contract and the proposal sent to the client. They move to the project automatically when this lead becomes one.</p>
    </section>
  );
};

/** Bound to project_files.in_drive; the database closes the drawing task only when this is ticked. */
export const InDriveBox = ({ file, projectId }: { file: ProjectFile; projectId: string }) => {
  const set = useSetInDrive();
  const id = `drive-${file.id}`;
  return (
    <span className="mt-1 flex flex-col gap-0.5">
      <span className="flex items-center gap-2">
        <Checkbox id={id} checked={file.in_drive} disabled={set.isPending}
          onCheckedChange={(c) => set.mutate({ id: file.id, projectId, inDrive: c === true }, { onError: (e) => toast.error(errMsg(e, "Could not update")) })} />
        <label htmlFor={id} className="text-xs">Also in the client's Google Drive folder</label>
      </span>
      <span className="text-[10px] text-muted-foreground">The drawing task stays open until this is ticked; un-ticking reopens it.</span>
    </span>
  );
};

/** projects.drive_url — GM, designer and coordinator set it; prompted loudly when empty. */
export const DriveFolderField = ({ project }: { project: Project }) => {
  const { member } = useWorkspace();
  const update = useUpdateProject();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(project.drive_url ?? "");
  const canEdit = member?.role === "gm" || member?.role === "designer" || member?.role === "coordinator";
  const check = checkDriveUrl(draft);
  const empty = !project.drive_url;
  const save = async () => {
    if (check.error) return toast.error(check.error);
    try {
      await update.mutateAsync({ id: project.id, values: { drive_url: check.value } });
      setEditing(false);
      toast.success("Drive folder saved");
    } catch (e) { toast.error(errMsg(e, "Could not save the Drive folder")); }
  };
  return (
    <section className={cn("rounded-[var(--radius)] border p-4 md:p-6 space-y-2", empty ? "border-warning/60 bg-warning/5" : "border-border bg-card")}>
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Client's Google Drive folder</p>
      {editing || (empty && canEdit) ? (
        <div className="space-y-1">
          {empty && <p className="text-sm">Add the client's Drive folder link — every drawing must also be put there before its task closes.</p>}
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input type="url" inputMode="url" placeholder="https://drive.google.com/…" value={draft} onChange={(e) => setDraft(e.target.value)} aria-invalid={!!check.error} aria-label="Google Drive folder link" />
            <Button onClick={save} disabled={update.isPending || !draft.trim()}>Save</Button>
            {editing && <Button variant="outline" onClick={() => { setEditing(false); setDraft(project.drive_url ?? ""); }}>Cancel</Button>}
          </div>
          {check.hint && <p className="text-xs text-muted-foreground">{check.hint}</p>}
        </div>
      ) : empty ? (
        <p className="text-sm text-warning">No Drive folder yet — ask the GM, designer or coordinator to add it.</p>
      ) : (
        <div className="flex items-center gap-3">
          <DriveLink url={project.drive_url} />
          {canEdit && <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>Change</Button>}
        </div>
      )}
    </section>
  );
};
