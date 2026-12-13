import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useWorkspace } from "../WorkspaceProvider";
import { useLeadBudgets, useLeads, useMembers, type Lead } from "../queries";
import { isClosed } from "../constants";
import { aed, isDue, shortDate } from "../format";
import StatusPill from "../StatusPill";
import LeadForm, { hasNewLeadDraft } from "../LeadForm";
import LeadAttention from "../LeadAttention";
import Enquiries, { useEnquiries } from "../Enquiries";
import { groupAttention, useLeadAttention } from "../leadContacts";

type Tab = "active" | "attention" | "won" | "lost" | "all" | "enquiries";
const TABS: Tab[] = ["active", "attention", "won", "lost", "all", "enquiries"];
const ALL = "__all";

export const FollowUp = ({ lead }: { lead: Lead }) => {
  const overdue = !isClosed(lead.status) && isDue(lead.next_follow);
  return (
    <span className={overdue ? "text-destructive" : undefined}>
      {shortDate(lead.next_follow)}
      {overdue && <span className="ml-1.5 text-[10px] uppercase tracking-wider">Overdue</span>}
    </span>
  );
};

/** Won, but never converted: it is not a project yet, so it is still the sales owner's to finish. */
const notConverted = (l: { status: string; converted_project_id?: string | null }) =>
  l.status === "Won" && !l.converted_project_id;

const Leads = () => {
  const navigate = useNavigate();
  const { member } = useWorkspace();
  const isGm = member?.role === "gm";
  const canCreate = isGm || member?.role === "sales";
  const { data: leads = [], isLoading, error } = useLeads();
  const { data: budgets } = useLeadBudgets();
  const { data: members = [] } = useMembers();
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get("tab");
  const [tab, setTab] = useState<Tab>(() => (TABS.includes(fromUrl as Tab) ? (fromUrl as Tab) : "active"));
  const { data: attentionRows = [] } = useLeadAttention();
  const attention = useMemo(() => groupAttention(attentionRows), [attentionRows]);
  const { data: enquiries = [] } = useEnquiries();
  const [q, setQ] = useState("");
  const [owner, setOwner] = useState(ALL);
  // Reopens a new lead that was being typed before the tab reloaded.
  const [formOpen, setFormOpen] = useState(() => hasNewLeadDraft());

  const nameOf = useMemo(() => new Map(members.map((m) => [m.user_id, m.full_name])), [members]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return leads.filter((l) => {
      // A Won lead leaves Active because it becomes a project — but only if it actually did. Fouad was
      // marked Won and never converted, so he vanished from the sales list AND was absent from
      // Projects: marked won, nothing running, nowhere to be seen (Veronica, 2026-12-05: "how come it
      // disappeared after won"). Won-without-a-project is unfinished business, so it stays in Active.
      if (tab === "active" && isClosed(l.status) && !notConverted(l)) return false;
      if (tab === "won" && l.status !== "Won") return false;
      if (tab === "lost" && l.status !== "Lost") return false;
      if (isGm && owner !== ALL && l.sales_id !== owner) return false;
      if (needle && ![l.name, l.property, l.ref].some((v) => v?.toLowerCase().includes(needle))) return false;
      return true;
    });
  }, [leads, tab, q, owner, isGm]);

  const open = (id: string) => navigate(`/workspace/leads/${id}`);
  const newBtn = canCreate && (
    <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4 mr-1" />New lead</Button>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={tab} onValueChange={(v) => { setTab(v as Tab); setParams(v === "active" ? {} : { tab: v }, { replace: true }); }}>
          <TabsList className="flex w-full overflow-x-auto justify-start lg:w-auto">
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="attention">
              Needs attention{attention.length > 0 && <span className="ml-1.5 text-destructive">{attention.length}</span>}
            </TabsTrigger>
            <TabsTrigger value="won">Won</TabsTrigger>
            <TabsTrigger value="lost">Lost</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="enquiries">
              Enquiries{enquiries.length > 0 && <span className="ml-1.5 text-primary">{enquiries.length}</span>}
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search name, property, ref" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {isGm && (
            <Select value={owner} onValueChange={setOwner}>
              <SelectTrigger className="sm:w-44"><SelectValue placeholder="Owner" /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All owners</SelectItem>
                {members.filter((m) => m.role === "sales" || m.role === "gm").map((m) => (
                  <SelectItem key={m.user_id} value={m.user_id}>{m.full_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {newBtn}
        </div>
      </div>

      {tab === "attention" ? (
        <LeadAttention />
      ) : tab === "enquiries" ? (
        <Enquiries />
      ) : error ? (
        <div className="rounded-[var(--radius)] border border-border p-6 text-destructive">{(error as Error).message}</div>
      ) : isLoading ? (
        <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">Loading…</div>
      ) : leads.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-border p-10 text-center space-y-4">
          <p className="text-muted-foreground">No leads yet.</p>
          {newBtn}
        </div>
      ) : rows.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-border p-10 text-center text-muted-foreground">No leads match these filters.</div>
      ) : (
        <>
          <div className="hidden md:block rounded-[var(--radius)] border border-border bg-card overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ref</TableHead><TableHead>Client</TableHead><TableHead>Property</TableHead>
                  <TableHead>Area</TableHead><TableHead>Budget</TableHead><TableHead>Status</TableHead>
                  <TableHead>Next follow-up</TableHead><TableHead>Owner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((l) => (
                  <TableRow key={l.id} className="cursor-pointer" onClick={() => open(l.id)}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{l.ref}</TableCell>
                    <TableCell className="whitespace-nowrap">{l.name}</TableCell>
                    <TableCell>{l.property ?? "—"}</TableCell>
                    <TableCell className="whitespace-nowrap">{l.location ?? "—"}</TableCell>
                    <TableCell className="whitespace-nowrap">{aed(budgets?.get(l.id) ?? null)}</TableCell>
                    <TableCell>
                      <StatusPill status={l.status} />
                      {notConverted(l) && (
                        <span className="ml-2 whitespace-nowrap text-xs text-warning">not a project yet</span>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap"><FollowUp lead={l} /></TableCell>
                    <TableCell className="whitespace-nowrap">{(l.sales_id && nameOf.get(l.sales_id)) || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="md:hidden space-y-3">
            {rows.map((l) => (
              <button
                key={l.id}
                onClick={() => open(l.id)}
                className="w-full text-left rounded-[var(--radius)] border border-border bg-card p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-foreground truncate">{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.ref} · {l.location ?? "—"}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <StatusPill status={l.status} />
                    {notConverted(l) && <p className="mt-1 text-xs text-warning">not a project yet</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-muted-foreground truncate">{l.property ?? "—"}</span>
                  <span className="text-right">{aed(budgets?.get(l.id) ?? null)}</span>
                  <span className="text-muted-foreground truncate">{(l.sales_id && nameOf.get(l.sales_id)) || "—"}</span>
                  <span className="text-right"><FollowUp lead={l} /></span>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      <LeadForm open={formOpen} onOpenChange={setFormOpen} onSaved={(l) => open(l.id)} />
    </div>
  );
};

export default Leads;
