import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase-ssr";
import type { Database } from "@/integrations/supabase/types";
import { keys } from "./queries";
import { todayISO } from "./format";

type T = Database["public"]["Tables"];

/**
 * The contact log: one row per time sales actually spoke to a lead, which is the thing the pipeline
 * was missing — a lead carried a single notes box and one date, so nobody could see what had been
 * said or when (Veronica, 2026-12-13). Writing a row stamps the lead's last contact and next
 * follow-up and moves a New Lead to Contacted (ws_lead_contact_trg), so the summary can never drift
 * from the history.
 */
export type LeadContact = Pick<
  T["lead_contacts"]["Row"],
  "id" | "lead_id" | "happened_at" | "channel" | "outcome" | "note" | "next_step" | "next_follow" | "logged_by" | "created_at"
>;

const COLS = "id, lead_id, happened_at, channel, outcome, note, next_step, next_follow, logged_by, created_at";

/** Mirrors lead_contacts_channel_ck — keep both in step. */
export const CHANNELS = ["WhatsApp", "Call", "Instagram", "Email", "Meeting", "Site visit", "Other"] as const;
export type Channel = (typeof CHANNELS)[number];

/** Mirrors lead_contacts_outcome_ck. Ordered as they happen on a call, not alphabetically. */
export const OUTCOMES = ["No answer", "Interested", "Wants price", "Thinking", "Meeting booked", "Not now", "Not relevant"] as const;
export type Outcome = (typeof OUTCOMES)[number];

/** Outcomes that say the lead is cooling: shown muted so the log reads at a glance. */
export const COLD_OUTCOMES: readonly string[] = ["No answer", "Not now", "Not relevant"];

export const contactKeys = {
  log: (leadId: string) => ["ws", "lead-contacts", leadId] as const,
  attention: ["ws", "lead-attention"] as const,
};

const fail = (e: { message: string } | null) => {
  if (e) throw new Error(e.message);
};

/** YYYY-MM-DD n days from today, local — the follow-up shortcuts. */
export const plusDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const useLeadContacts = (leadId: string | undefined) =>
  useQuery({
    queryKey: contactKeys.log(leadId ?? ""),
    enabled: !!leadId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lead_contacts").select(COLS).eq("lead_id", leadId!).order("happened_at", { ascending: false });
      fail(error);
      return (data ?? []) as LeadContact[];
    },
  });

export interface LogContactInput {
  leadId: string;
  by: string;
  channel: Channel;
  outcome: Outcome;
  note?: string | null;
  nextStep?: string | null;
  nextFollow?: string | null;
  happenedAt?: string;
}

export const useLogContact = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: LogContactInput) => {
      const row: T["lead_contacts"]["Insert"] = {
        lead_id: v.leadId,
        logged_by: v.by,
        channel: v.channel,
        outcome: v.outcome,
        note: v.note?.trim() || null,
        next_step: v.nextStep?.trim() || null,
        next_follow: v.nextFollow || null,
        ...(v.happenedAt ? { happened_at: v.happenedAt } : {}),
      };
      const { data, error } = await supabase.from("lead_contacts").insert(row).select(COLS).single();
      fail(error);
      return data as LeadContact;
    },
    onSuccess: (c) => {
      qc.invalidateQueries({ queryKey: contactKeys.log(c.lead_id) });
      // The trigger moved the lead on underneath us: re-read it rather than guess.
      qc.invalidateQueries({ queryKey: keys.lead(c.lead_id) });
      qc.invalidateQueries({ queryKey: keys.leads });
      qc.invalidateQueries({ queryKey: contactKeys.attention });
    },
  });
};

export const useDeleteContact = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: { id: string; leadId: string }) => {
      const { error } = await supabase.from("lead_contacts").delete().eq("id", v.id);
      fail(error);
      return v;
    },
    onSuccess: (v) => {
      qc.invalidateQueries({ queryKey: contactKeys.log(v.leadId) });
      qc.invalidateQueries({ queryKey: contactKeys.attention });
    },
  });
};

export type AttentionReason = "follow_up" | "new_uncontacted" | "no_next_step" | "quiet" | "proposal_silent";
export type AttentionRow = Database["public"]["Functions"]["ws_lead_attention"]["Returns"][number] & { reason: AttentionReason };

/** What needs chasing today. RLS-scoped: a salesperson sees their own leads, the GM sees everyone's. */
export const useLeadAttention = (enabled = true) =>
  useQuery({
    queryKey: contactKeys.attention,
    enabled,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("ws_lead_attention");
      fail(error);
      return (data ?? []) as AttentionRow[];
    },
  });

export const REASON_LABEL: Record<AttentionReason, string> = {
  follow_up: "Follow-up due",
  new_uncontacted: "New, not contacted",
  no_next_step: "No next step",
  quiet: "Gone quiet",
  proposal_silent: "Proposal unanswered",
};

/** Worst first: a promise you broke beats a lead that has merely gone quiet. */
export const REASON_RANK: Record<AttentionReason, number> = {
  follow_up: 0, new_uncontacted: 1, proposal_silent: 2, quiet: 3, no_next_step: 4,
};

export const sortAttention = (rows: AttentionRow[]) =>
  [...rows].sort((a, b) => REASON_RANK[a.reason] - REASON_RANK[b.reason] || b.days - a.days);

export interface AttentionLead extends AttentionRow {
  /** The other things also wrong with this lead, worst first. */
  also: AttentionRow[];
}

/**
 * One card per lead, not per problem. A lead with no next step that has also been silent for two
 * months is one job to do, and listing it twice makes the queue look twice as hopeless as it is.
 */
export const groupAttention = (rows: AttentionRow[]): AttentionLead[] => {
  const byLead = new Map<string, AttentionRow[]>();
  for (const r of rows) byLead.set(r.lead_id, [...(byLead.get(r.lead_id) ?? []), r]);
  return [...byLead.values()]
    .map((group) => {
      const [first, ...rest] = sortAttention(group);
      return { ...first, also: rest };
    })
    .sort((a, b) => REASON_RANK[a.reason] - REASON_RANK[b.reason] || b.days - a.days);
};

/** Push the next follow-up out without opening the whole lead form. */
export const useSnoozeLead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: { leadId: string; date: string }) => {
      const { error } = await supabase.from("leads").update({ next_follow: v.date }).eq("id", v.leadId);
      fail(error);
      return v;
    },
    onSuccess: (v) => {
      qc.invalidateQueries({ queryKey: keys.lead(v.leadId) });
      qc.invalidateQueries({ queryKey: keys.leads });
      qc.invalidateQueries({ queryKey: contactKeys.attention });
    },
  });
};

export const isOverdue = (d: string | null | undefined) => !!d && d < todayISO();
