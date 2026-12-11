import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { leadOwner, useFfeItems } from "./ffeQueries";
import type { DiscountRequest } from "./proposalQueries";

/**
 * What the GM needs to answer a discount request on a DESIGN proposal: the costed FF&E list behind the
 * price. Package proposals had this from the start (PackageCostCheck); design proposals showed the
 * request with no cost at all, so the only way to judge a discount was to leave the page and open the
 * FF&E list (Veronica, 2026-12-11: "there is no FF&E list for the GM to double-check the cost, only
 * the proposal").
 *
 * GM-only by placement, and by data: useFfeItems(owner, true) is the only call that returns unit costs,
 * and ffe_item_costs is hidden from sales by RLS, so nothing here can leak into a sales screen.
 */
const aed = (n: number) => `AED ${Math.round(n).toLocaleString()}`;
const MIN_MARGIN = 0.2;
const pct = (n: number) => `${Math.round(n * 100)}%`;

export const DiscountCostCheck = ({ leadId, request, counter }: {
  leadId: string;
  request: DiscountRequest;
  /** What the GM is typing into "approve a different amount", so the margin follows the keystrokes. */
  counter?: number | null;
}) => {
  const { data: rows = [], isLoading } = useFfeItems(leadOwner(leadId), true);
  const [open, setOpen] = useState(false);

  const { cost, internalCost, uncosted, groups } = useMemo(() => {
    let cost = 0, internalCost = 0, uncosted = 0;
    const by = new Map<string, { room: string; items: typeof rows; total: number }>();
    for (const r of rows) {
      const line = (Number(r.qty) || 0) * Number(r.unit_cost ?? 0);
      if (r.unit_cost == null) uncosted += 1;
      cost += line;
      if (r.internal) internalCost += line;
      const g = by.get(r.room) ?? { room: r.room, items: [], total: 0 };
      g.items.push(r); g.total += line; by.set(r.room, g);
    }
    return { cost, internalCost, uncosted, groups: [...by.values()] };
  }, [rows]);

  const quoted = Number(request.quoted_amount) || 0;
  const asked = quoted - Number(request.requested_discount || 0);
  const decided = counter && counter > 0 ? quoted - counter : null;
  const marginAt = (price: number) => (price > 0 ? (price - cost) / price : 0);
  const row = (label: string, price: number, strong = false) => {
    const m = marginAt(price);
    return (
      <li className="flex flex-wrap justify-between gap-x-3">
        <span className={cn(strong && "font-medium")}>{label}</span>
        <span className="tabular-nums">
          {aed(price)} · <span className={cn(m < MIN_MARGIN ? "text-destructive" : "text-success")}>
            {pct(m)} margin</span> · {aed(price - cost)}
        </span>
      </li>
    );
  };

  if (isLoading) return <p className="text-xs text-muted-foreground">Checking the cost…</p>;
  if (!rows.length) return <p className="text-xs text-muted-foreground">No FF&E list on this lead, so there is no cost to check against.</p>;

  return (
    <div className="space-y-2 rounded-[var(--radius)] border border-border bg-background/60 p-3">
      <ul className="space-y-1 text-sm">
        <li className="flex flex-wrap justify-between gap-x-3">
          <span>FF&amp;E cost · {rows.length} items</span>
          <span className="tabular-nums font-medium">{aed(cost)}</span>
        </li>
        {row(`Quoted · ${request.option_label}`, quoted)}
        {row("If you approve as asked", asked, true)}
        {decided != null && row("At the amount you are entering", decided, true)}
      </ul>
      {uncosted > 0 && (
        <p className="text-xs text-destructive">
          {uncosted} item{uncosted === 1 ? " has" : "s have"} no unit cost, so the margin above is flattering.
        </p>
      )}
      {internalCost > 0 && (
        <p className="text-xs text-muted-foreground">
          Includes {aed(internalCost)} of internal items — bought but never sold to the client.
        </p>
      )}
      <button type="button" onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
        {open ? "Hide the item list" : "Show the item list"}
      </button>
      {open && (
        <div className="max-h-72 space-y-3 overflow-y-auto pt-1">
          {groups.map((g) => (
            <section key={g.room}>
              <div className="mb-1 flex justify-between text-[11px] uppercase tracking-[0.18em] text-primary">
                <span>{g.room}</span><span className="tabular-nums">{aed(g.total)}</span>
              </div>
              <ul className="space-y-0.5 text-xs">
                {g.items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-3">
                    <span className="min-w-0 truncate">
                      {i.item}{Number(i.qty) > 1 && <span className="text-muted-foreground"> × {Number(i.qty)}</span>}
                      {i.internal && <span className="text-muted-foreground"> · internal</span>}
                    </span>
                    <span className={cn("tabular-nums shrink-0", i.unit_cost == null && "text-destructive")}>
                      {i.unit_cost == null ? "no cost" : aed((Number(i.qty) || 0) * Number(i.unit_cost))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
