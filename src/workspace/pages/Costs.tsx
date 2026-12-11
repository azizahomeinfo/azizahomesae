import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase-ssr";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useWorkspace } from "../WorkspaceProvider";
import { FfeSheet } from "../FfeTab";
import { leadOwner, useFfeItems } from "../ffeQueries";
import { useLead } from "../queries";

/**
 * The GM's cost page: what a job costs us against what we quoted, and the costed list behind it.
 * Built because a discount decision needed the margin and the only way to see it was to open the
 * designer's FF&E tab (Veronica, 2026-12-11: "if the client wants a discount and the GM plays around
 * with each item's costs, they can see the total cost better").
 *
 * GM-only three times over: the page is gm in PAGES_BY_ROLE, ws_cost_overview refuses anyone else,
 * and ffe_item_costs is hidden from sales by RLS. Costs cannot reach a sales screen through it.
 */
const aed = (n: number) => `AED ${Math.round(n).toLocaleString()}`;
const MIN_MARGIN = 0.2;
const pct = (n: number) => `${Math.round(n * 100)}%`;

interface Row {
  lead_id: string; ref: string; name: string; project_code: string | null; stage: string;
  items: number; uncosted: number; cost: number;
  options: { label: string; amount: number }[]; costing_status: string;
}

const useCostOverview = () =>
  useQuery({
    queryKey: ["ws", "cost-overview"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("ws_cost_overview" as never);
      if (error) throw new Error(error.message);
      return (data ?? []) as unknown as Row[];
    },
  });

const Margin = ({ price, cost }: { price: number; cost: number }) => {
  if (!price) return <span className="text-muted-foreground">—</span>;
  const m = (price - cost) / price;
  return <span className={cn("tabular-nums", m < MIN_MARGIN ? "text-destructive" : "text-success")}>{pct(m)}</span>;
};

/* ---------------- one job: the costed list, editable ---------------- */

const CostDetail = ({ leadId }: { leadId: string }) => {
  const { member } = useWorkspace();
  const { data: lead } = useLead(leadId);
  const { data: rows = [] } = useFfeItems(leadOwner(leadId), true);
  const { data: overview = [] } = useCostOverview();
  const here = overview.find((r) => r.lead_id === leadId);
  const cost = rows.reduce((n, r) => n + (Number(r.qty) || 0) * Number(r.unit_cost ?? 0), 0);
  const uncosted = rows.filter((r) => r.unit_cost == null).length;
  /** The lowest price that still clears the floor — what a discount may not go under. */
  const floor = cost / (1 - MIN_MARGIN);

  return (
    <div className="space-y-4">
      <Link to="/workspace/costs" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />All jobs
      </Link>
      <div>
        <h1 className="text-2xl">{lead?.name ?? here?.name ?? "—"}</h1>
        <p className="text-sm text-muted-foreground">
          {here?.ref}{here?.project_code ? ` · ${here.project_code}` : ""} · {here?.stage}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[var(--radius)] border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Cost</p>
          <p className="mt-1 text-xl tabular-nums">{aed(cost)}</p>
          <p className="text-xs text-muted-foreground">{rows.length} items</p>
        </div>
        <div className="rounded-[var(--radius)] border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Floor at {pct(MIN_MARGIN)}</p>
          <p className="mt-1 text-xl tabular-nums">{aed(floor)}</p>
          <p className="text-xs text-muted-foreground">don&rsquo;t quote below this</p>
        </div>
        {(here?.options ?? []).slice(0, 2).map((o) => (
          <div key={o.label} className="rounded-[var(--radius)] border border-border bg-card p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{o.label}</p>
            <p className="mt-1 text-xl tabular-nums">{aed(Number(o.amount))}</p>
            <p className="text-xs">
              <Margin price={Number(o.amount)} cost={cost} /> margin · {aed(Number(o.amount) - cost)}
            </p>
          </div>
        ))}
      </div>

      {uncosted > 0 && (
        <p className="text-sm text-destructive">
          {uncosted} item{uncosted === 1 ? " has" : "s have"} no unit cost — every margin above is flattering until they are filled in.
        </p>
      )}

      {/* The same sheet the designer uses, so a cost edited here is edited everywhere. */}
      {member && (
        <FfeSheet
          ctx={{ owner: leadOwner(leadId), leadId, projectId: lead?.converted_project_id ?? null,
                 name: lead?.name ?? "", designerId: lead?.designer_id ?? null, salesId: lead?.sales_id ?? null }}
        />
      )}
    </div>
  );
};

/* ---------------- every job ---------------- */

const CostList = () => {
  const { data: rows = [], isLoading } = useCostOverview();
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => !needle || [r.name, r.ref, r.project_code].some((v) => v?.toLowerCase().includes(needle)));
  }, [rows, q]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Aziza workspace</p>
          <h1 className="text-2xl">COSTS</h1>
          <p className="text-sm text-muted-foreground">What each job costs us against what we quoted.</p>
        </div>
        <Input className="sm:w-64" placeholder="Search name, ref, project" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : !shown.length ? (
        <p className="text-sm text-muted-foreground">No costed item lists yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-[var(--radius)] border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="p-3">Job</th><th className="p-3">Stage</th>
                <th className="p-3 text-right">Items</th><th className="p-3 text-right">Cost</th>
                <th className="p-3 text-right">Quoted</th><th className="p-3 text-right">Margin</th>
                <th className="p-3 text-right">Floor at 20%</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const quoted = Number(r.options?.[0]?.amount ?? 0);
                return (
                  <tr key={r.lead_id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3">
                      <Link to={`/workspace/costs/${r.lead_id}`} className="hover:underline">
                        {r.name}
                        <span className="ml-2 text-xs text-muted-foreground">{r.project_code ?? r.ref}</span>
                      </Link>
                    </td>
                    <td className="p-3 text-muted-foreground">{r.stage}</td>
                    <td className="p-3 text-right tabular-nums">
                      {r.items}{r.uncosted > 0 && <span className="text-destructive"> · {r.uncosted} uncosted</span>}
                    </td>
                    <td className="p-3 text-right tabular-nums">{aed(Number(r.cost))}</td>
                    <td className="p-3 text-right tabular-nums">{quoted ? aed(quoted) : "—"}</td>
                    <td className="p-3 text-right"><Margin price={quoted} cost={Number(r.cost)} /></td>
                    <td className="p-3 text-right tabular-nums text-muted-foreground">{aed(Number(r.cost) / (1 - MIN_MARGIN))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const Costs = () => {
  const { leadId } = useParams();
  return leadId ? <CostDetail leadId={leadId} /> : <CostList />;
};

export default Costs;
