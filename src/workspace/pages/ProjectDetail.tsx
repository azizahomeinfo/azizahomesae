import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useWorkspace } from "../WorkspaceProvider";
import { isGmOr, type WorkspaceRole } from "../access";
import { isProjectCoordinator,
  useChangeRequests, useIssues, useProject, useProjectTasks, useUpdateProject,
} from "../projectQueries";
import { PROJECT_STAGES, RiskDot, StagePill, TAB_LABEL, tabsFor, type ProjectStage, type ProjectTab } from "../projectConstants";
import {
  BriefTab, ChangesTab, ComingSoon, DesignTab, DriveFolderField, DrawingsChecklist, FilesTab, IssuesTab, OverviewTab, SignedContractCard, SnaggingTab, TasksTab, TimelineTab,
} from "../ProjectTabs";
import AssignDesigner from "../AssignDesigner";
import AssignCoordinator from "../AssignCoordinator";
import { Team } from "./Projects";
import { FfeTab, ProcurementTab } from "../FfeTab";
import { ProjectSiteDetails } from "../CoordinatorCountdown";

const ProjectDetail = () => {
  const { code } = useParams();
  const { member } = useWorkspace();
  const { data: project, isLoading, error } = useProject(code);
  const { data: tasks = [] } = useProjectTasks(project?.id);
  const { data: issues = [] } = useIssues(project?.id);
  const { data: crs = [] } = useChangeRequests(project?.id);
  const update = useUpdateProject();
  const [params, setParams] = useSearchParams();

  const back = (
    <Link to="/workspace/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="h-4 w-4" /> All projects
    </Link>
  );
  if (isLoading) return <div className="space-y-4">{back}<p className="text-muted-foreground">Loading…</p></div>;
  if (error) return <div className="space-y-4">{back}<p className="text-destructive">{(error as Error).message}</p></div>;
  if (!project || !member) return <div className="space-y-4">{back}<p className="text-muted-foreground">This project doesn't exist or you don't have access to it.</p></div>;

  const role = member.role as WorkspaceRole;
  const tabs = tabsFor(member);
  const requested = params.get("tab") as ProjectTab | null;
  const tab: ProjectTab = requested && tabs.includes(requested) ? requested : "overview";
  const stage = project.stage as ProjectStage;
  const idx = PROJECT_STAGES.indexOf(stage);
  const next = idx >= 0 && idx < PROJECT_STAGES.length - 1 ? PROJECT_STAGES[idx + 1] : null;
  // Mirrors ws_project_guard: only the GM and this project's coordinator(s) move the stage.
  const canMove = role === "gm" || isProjectCoordinator(project, member.user_id);

  const counts: Partial<Record<ProjectTab, number>> = {
    tasks: tasks.filter((t) => !t.done).length,
    issues: issues.filter((i) => i.status !== "Resolved").length,
    changes: crs.length,
  };
  const label = (t: ProjectTab) =>
    t === "tasks" ? `Tasks · ${counts.tasks} open` : t === "issues" ? `Issues · ${counts.issues} unresolved` : t === "changes" ? `Change Requests · ${counts.changes}` : TAB_LABEL[t];

  const setStage = async (s: ProjectStage) => {
    try {
      // overall_pct follows the stage in the database (ws_project_guard).
      await update.mutateAsync({ id: project.id, values: { stage: s } });
      toast.success(`Moved to ${s}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update stage");
    }
  };

  const body = (() => {
    switch (tab) {
      case "overview": return <OverviewTab project={project} />;
      case "brief": return <BriefTab project={project} />;
      case "design": return <DesignTab project={project} />;
      case "ffe": return <FfeTab project={project} />;
      case "procurement": return <ProcurementTab project={project} />;
      case "timeline": return <TimelineTab project={project} />;
      case "tasks": return <TasksTab project={project} />;
      case "issues": return <IssuesTab project={project} />;
      case "changes": return <ChangesTab project={project} />;
      case "snagging": return <SnaggingTab project={project} />;
      case "files": return <FilesTab project={project} />;
      default: return <ComingSoon />;
    }
  })();

  return (
    <div className="space-y-6">
      {back}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-sm text-primary">{project.code}</p>
          <h2 className="font-heading uppercase text-2xl md:text-3xl tracking-wide break-words">{project.name}</h2>
          <p className="text-sm text-muted-foreground">{project.client ?? "—"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <StagePill stage={stage} />
          <RiskDot risk={project.risk} />
          <Team ids={[project.sales_id, project.designer_id, project.coordinator_id, project.co_coordinator_id]} />
        </div>
      </div>

      {isGmOr(member, "coordinator") && <ProjectSiteDetails key={project.id} project={project} />}

      <section className="rounded-[var(--radius)] border border-border bg-card p-4 md:p-6 space-y-4">
        <div className="grid gap-4 lg:grid-cols-[1fr_16rem]">
          <div className="space-y-2 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Stage</p>
            <ol className="flex gap-2 overflow-x-auto pb-1">
              {PROJECT_STAGES.map((s, i) => (
                <li key={s} className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs whitespace-nowrap",
                  i === idx && "border-primary bg-primary text-primary-foreground",
                  i < idx && "border-primary text-primary",
                  i > idx && "border-border text-muted-foreground opacity-60",
                )}>
                  {i < idx && <Check className="h-3 w-3" />}{s}
                </li>
              ))}
            </ol>
            {idx < 0 && <p className="text-xs text-muted-foreground">Currently on a retired stage ({stage}); move it to an active stage.</p>}
          </div>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Procurement · runs from signing</p>
            <div className="flex items-center justify-between text-sm"><span>Purchasing</span><span>{project.proc_pct}%</span></div>
            <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${project.proc_pct}%` }} /></div>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {canMove && next && <Button onClick={() => setStage(next)} disabled={update.isPending}>Advance to {next}</Button>}
          {canMove && (
            <Select value={idx >= 0 ? stage : undefined} onValueChange={(v) => v !== stage && setStage(v as ProjectStage)}>
              <SelectTrigger className="sm:w-56" aria-label="Set stage"><SelectValue placeholder="Set stage" /></SelectTrigger>
              <SelectContent>{PROJECT_STAGES.map((s) => <SelectItem key={s} value={s}>Set stage: {s}</SelectItem>)}</SelectContent>
            </Select>
          )}
          {!canMove && <span className="text-xs text-muted-foreground">The coordinator moves the project forward.</span>}
          <span className="text-xs text-muted-foreground sm:ml-auto">{project.overall_pct}% complete</span>
        </div>
      </section>

      <AssignDesigner projectId={project.id} designerId={project.designer_id} />
      <AssignCoordinator projectId={project.id} coordinatorId={project.coordinator_id} />
      <DriveFolderField project={project} />
      <SignedContractCard project={project} />
      <DrawingsChecklist project={project} />

      <nav className="-mx-4 flex gap-1 overflow-x-auto border-b border-border px-4 md:mx-0 md:px-0" aria-label="Project sections">
        {tabs.map((t) => (
          <button key={t} type="button" onClick={() => setParams({ tab: t }, { replace: true })}
            className={cn("shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm",
              t === tab ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
            {label(t)}
          </button>
        ))}
      </nav>

      {body}
    </div>
  );
};

export default ProjectDetail;
