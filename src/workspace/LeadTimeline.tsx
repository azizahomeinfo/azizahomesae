import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CalendarClock, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase-ssr";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMembers } from "./queries";
import { useWorkspace } from "./WorkspaceProvider";
import {
  COLD_OUTCOMES, plusDays, useDeleteContact, useLeadContacts, useSnoozeLead, type LeadContact,
} from "./leadContacts";
import LogContact from "./LogContact";
import { shortDate, todayISO } from "./format";

/** Milestones the system already records — the log and the pipeline read as one story. */
const useMilestones = (leadId: string | undefined) =>
  useQuery({
    queryKey: ["ws", "lead-timeline", leadId ?? ""],
    enabled: !!leadId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("ws_lead_timeline", { _lead: leadId! });
      if (error) throw new Error(error.message);
      return (data ?? []) as { at: string; kind: string; title: string }[];
    },
  });

const dayTime = (iso: string) => {
  const d = new Date(iso);
  return `${shortDate(d)} · ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
};

const ContactEntry = ({ c, who, canRemove, onRemove }: {
  c: LeadContact; who: string; canRemove: boolean; onRemove: () => void;
}) => (
  <li className="relative pl-6">
    <span className={cn("absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full",
      COLD_OUTCOMES.includes(c.outcome) ? "bg-muted-foreground/40" : "bg-primary")} aria-hidden />
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className="text-sm text-foreground">{c.channel}</span>
      <span className="text-sm text-muted-foreground">· {c.outcome}</span>
      <span className="text-xs text-muted-foreground">{dayTime(c.happened_at)}</span>
      {canRemove && (
        <button type="button" onClick={onRemove} aria-label="Delete this entry"
          className="ml-auto text-muted-foreground hover:text-destructive">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
    {c.note && <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">{c.note}</p>}
    {(c.next_step || c.next_follow) && (
      <p className="mt-1 text-xs text-muted-foreground">
        Next: {c.next_step || "follow up"}{c.next_follow ? ` — ${shortDate(c.next_follow)}` : ""}
      </p>
    )}
    <p className="mt-0.5 text-xs text-muted-foreground">{who}</p>
  </li>
);

/**
 * Everything that has happened on this lead, newest first: the contact log sales write, and the
 * milestones the system already knows (brief, design, proposal, contract). One list, so "where are
 * we with this client" is a single read.
 */
const LeadTimeline = ({ lead }: {
  lead: { id: string; name: string; next_follow: string | null; sales_id: string | null; status: string };
}) => {
  const { member } = useWorkspace();
  const { data: contacts = [], isLoading } = useLeadContacts(lead.id);
  const { data: milestones = [] } = useMilestones(lead.id);
  const { data: members = [] } = useMembers();
  const remove = useDeleteContact();
  const snooze = useSnoozeLead();

  const nameOf = useMemo(() => new Map(members.map((m) => [m.user_id, m.full_name])), [members]);
  const canLog = member?.role === "gm" || (!!member && lead.sales_id === member.user_id);
  const isGm = member?.role === "gm";

  const entries = useMemo(() => {
    const a = contacts.map((c) => ({ at: c.happened_at, contact: c as LeadContact | null, title: "" }));
    const b = milestones.map((m) => ({ at: m.at, contact: null, title: m.title }));
    return [...a, ...b].sort((x, y) => y.at.localeCompare(x.at));
  }, [contacts, milestones]);

  const push = (days: number) => {
    snooze.mutate({ leadId: lead.id, date: plusDays(days) }, {
      onSuccess: () => toast.success(`Follow-up moved to ${shortDate(plusDays(days))}`),
      onError: (e) => toast.error(e instanceof Error ? e.message : "Could not move the follow-up"),
    });
  };

  const overdue = !!lead.next_follow && lead.next_follow < todayISO();
  const closed = lead.status === "Won" || lead.status === "Lost";

  return (
    <section className="rounded-[var(--radius)] border border-border bg-card p-4 md:p-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">History</p>
          <p className={cn("flex items-center gap-1.5 text-sm", overdue ? "text-destructive" : "text-muted-foreground")}>
            <CalendarClock className="h-4 w-4" aria-hidden />
            {lead.next_follow
              ? `${overdue ? "Follow-up overdue" : "Next follow-up"} — ${shortDate(lead.next_follow)}`
              : closed ? "Closed" : "No next step set"}
          </p>
        </div>
        {canLog && !closed && (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" disabled={snooze.isPending} onClick={() => push(1)}>Tomorrow</Button>
            <Button variant="outline" size="sm" disabled={snooze.isPending} onClick={() => push(3)}>+3 days</Button>
            <Button variant="outline" size="sm" disabled={snooze.isPending} onClick={() => push(7)}>Next week</Button>
            <LogContact leadId={lead.id} leadName={lead.name} suggestedFollowUp={lead.next_follow} />
          </div>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing logged yet.</p>
      ) : (
        <ol className="space-y-4 border-l border-border pl-3">
          {entries.map((e, i) =>
            e.contact ? (
              <ContactEntry
                key={e.contact.id}
                c={e.contact}
                who={nameOf.get(e.contact.logged_by) ?? "—"}
                canRemove={isGm || e.contact.logged_by === member?.user_id}
                onRemove={() => {
                  remove.mutate({ id: e.contact!.id, leadId: lead.id }, {
                    onSuccess: () => toast.success("Entry removed"),
                    onError: (err) => toast.error(err instanceof Error ? err.message : "Could not remove it"),
                  });
                }}
              />
            ) : (
              <li key={`m-${i}-${e.at}`} className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-border bg-background" aria-hidden />
                <p className="text-sm text-muted-foreground">{e.title}</p>
                <p className="text-xs text-muted-foreground">{dayTime(e.at)}</p>
              </li>
            ),
          )}
        </ol>
      )}
    </section>
  );
};

export default LeadTimeline;
