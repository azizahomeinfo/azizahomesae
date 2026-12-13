import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase-ssr";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "./WorkspaceProvider";
import LeadForm from "./LeadForm";
import { shortDate } from "./format";

type T = Database["public"]["Tables"];
export type Enquiry = Pick<T["contact_messages"]["Row"], "id" | "name" | "email" | "phone" | "message" | "created_at">;

const COLS = "id, name, email, phone, message, created_at";
export const enquiryKey = ["ws", "enquiries"] as const;

/**
 * The website's contact form has been collecting enquiries since the site went up, into a table no
 * one in the workspace could open. They are leads — they just needed a door (Veronica, 2026-12-13).
 */
export const useEnquiries = () =>
  useQuery({
    queryKey: enquiryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_messages").select(COLS)
        .is("converted_lead_id", null).is("dismissed_at", null)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return (data ?? []) as Enquiry[];
    },
  });

const useHandleEnquiry = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: { id: string; by: string; leadId?: string }) => {
      const patch: T["contact_messages"]["Update"] = v.leadId
        ? { converted_lead_id: v.leadId, handled_by: v.by }
        : { dismissed_at: new Date().toISOString(), handled_by: v.by };
      const { error } = await supabase.from("contact_messages").update(patch).eq("id", v.id);
      if (error) throw new Error(error.message);
      return v;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: enquiryKey }),
  });
};

const Enquiries = () => {
  const { member } = useWorkspace();
  const navigate = useNavigate();
  const { data: rows = [], isLoading } = useEnquiries();
  const handle = useHandleEnquiry();
  const [open, setOpen] = useState<Enquiry | null>(null);

  const dismiss = (e: Enquiry) => {
    if (!member) return;
    handle.mutate({ id: e.id, by: member.user_id }, {
      onSuccess: () => toast.success("Enquiry cleared"),
      onError: (err) => toast.error(err instanceof Error ? err.message : "Could not clear it"),
    });
  };

  if (isLoading) {
    return <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">Loading…</div>;
  }
  if (rows.length === 0) {
    return (
      <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">
        No website enquiries waiting.
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {rows.map((e) => (
          <article key={e.id} className="rounded-[var(--radius)] border border-border bg-card p-4 space-y-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-foreground">{e.name}</p>
                <p className="text-xs text-muted-foreground">
                  {[e.email, e.phone].filter(Boolean).join(" · ") || "No contact given"} · {shortDate(e.created_at)}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button variant="outline" size="sm" onClick={() => dismiss(e)} disabled={handle.isPending}>Not a lead</Button>
                <Button size="sm" onClick={() => setOpen(e)}>Create lead</Button>
              </div>
            </div>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">{e.message}</p>
          </article>
        ))}
      </div>

      {open && (
        <LeadForm
          open
          onOpenChange={(o) => { if (!o) setOpen(null); }}
          prefill={{
            name: open.name,
            email: open.email ?? "",
            phone: open.phone ?? "",
            source: "Website",
            notes: `Website enquiry ${shortDate(open.created_at)}:\n${open.message}`,
          }}
          onSaved={(lead) => {
            if (member) handle.mutate({ id: open.id, by: member.user_id, leadId: lead.id });
            setOpen(null);
            navigate(`/workspace/leads/${lead.id}`);
          }}
        />
      )}
    </>
  );
};

export default Enquiries;
