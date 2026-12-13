import { useMemo } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMembers } from "./queries";
import { useWorkspace } from "./WorkspaceProvider";
import {
  groupAttention, plusDays, REASON_LABEL, useLeadAttention, useSnoozeLead,
  type AttentionLead, type AttentionReason,
} from "./leadContacts";
import LogContact from "./LogContact";
import { shortDate } from "./format";

const TONE: Record<AttentionReason, string> = {
  follow_up: "border-destructive/50 text-destructive",
  new_uncontacted: "border-destructive/50 text-destructive",
  proposal_silent: "border-warning/60 text-warning",
  no_next_step: "border-border text-muted-foreground",
  quiet: "border-border text-muted-foreground",
};

/**
 * The work queue: every lead with something overdue about it, worst first. Built from
 * ws_lead_attention so the dashboard, this list and the morning email can never disagree.
 */
const LeadAttention = ({ limit }: { limit?: number }) => {
  const { member } = useWorkspace();
  const { data: rows = [], isLoading } = useLeadAttention();
  const { data: members = [] } = useMembers();
  const snooze = useSnoozeLead();
  const isGm = member?.role === "gm";

  const nameOf = useMemo(() => new Map(members.map((m) => [m.user_id, m.full_name])), [members]);
  const leads = useMemo(() => groupAttention(rows), [rows]);
  const shown = useMemo(() => (limit ? leads.slice(0, limit) : leads), [leads, limit]);

  const push = (row: AttentionLead, days: number) => {
    snooze.mutate({ leadId: row.lead_id, date: plusDays(days) }, {
      onSuccess: () => toast.success(`${row.lead_name} — back on ${shortDate(plusDays(days))}`),
      onError: (e) => toast.error(e instanceof Error ? e.message : "Could not set the date"),
    });
  };

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (leads.length === 0) {
    return (
      <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">
        Nothing needs chasing. Every active lead has a next step and has been contacted recently.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {shown.map((r) => (
        <article key={r.lead_id} className="rounded-[var(--radius)] border border-border bg-card p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn("rounded-full border px-2 py-0.5 text-[11px] uppercase tracking-wider", TONE[r.reason])}>
                  {REASON_LABEL[r.reason]}
                </span>
                <Link to={`/workspace/leads/${r.lead_id}`} className="text-foreground underline-offset-4 hover:underline">
                  {r.lead_name}
                </Link>
                <span className="text-xs text-muted-foreground">{r.ref}</span>
                {isGm && <span className="text-xs text-muted-foreground">· {nameOf.get(r.owner) ?? "—"}</span>}
              </div>
              <p className="text-sm text-muted-foreground">
                {r.detail}
                {r.also.map((o) => ` · ${o.detail.toLowerCase()}`).join("")}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant="outline" size="sm" disabled={snooze.isPending} onClick={() => push(r, 1)}>Tomorrow</Button>
              <Button variant="outline" size="sm" disabled={snooze.isPending} onClick={() => push(r, 7)}>Next week</Button>
              <LogContact leadId={r.lead_id} leadName={r.lead_name} variant="outline" />
            </div>
          </div>
        </article>
      ))}
      {limit && leads.length > limit && (
        <p className="text-sm text-muted-foreground">
          <Link to="/workspace/leads?tab=attention" className="underline-offset-4 hover:underline">
            {leads.length - limit} more need attention
          </Link>
        </p>
      )}
    </div>
  );
};

export default LeadAttention;
