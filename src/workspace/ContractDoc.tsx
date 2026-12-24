import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowUp, Plus, RotateCcw, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/aziza-logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBrief, useLead, useMembers } from "./queries";
import { useWorkspace } from "./WorkspaceProvider";
import { useLeadProposals, useProposalItems, type ProposalRow } from "./proposalQueries";
import { PROPOSAL_CSS, PageStack, proposalSheetNodes } from "./ProposalPages";
import { isPdf, useUploadedPages } from "./uploadedPages";
import { isCatalogPath } from "./packageCatalog";
import { docFileName, printAs } from "./printAs";
import { SALES_PROPOSAL, useLeadDealFiles, useUploadProjectFile, type ProjectFile } from "./projectQueries";
import { useSignedUrls } from "./designQueries";
import { Checkbox } from "@/components/ui/checkbox";
import { useCreateContract, useLeadContracts, useSaveContract, useSignContract, useSyncFfeFromContract, type ContractStatus } from "./contractQueries";
import { leadOwner, useCosting } from "./ffeQueries";
import { itemListDiff } from "./proposalModel";
import type { FfeSyncPlan } from "./proposalQueries";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { shortDate } from "./format";
import {
  CATEGORIES, CONTRACT_UNIT_TYPES, EMIRATES, SIGNATURE_COPY, BANK_CHOICES, bankChoiceOf, bankRows, emirateOf, footerLeft, sellerFor, USE_TYPES, aedWhole, buildContract, contractFromProposal, contractMoney, sectionsAsGroups, fillClause, makeSection,
  middleWhen, newClause, newItem, paymentSentence, preflight, priceSentence, projectLabel, standardClauses, templateFor,
  type Clause, type ContractDocument, type CSection,
} from "./contractModel";

const errMsg = (e: unknown, f: string) => (e instanceof Error ? e.message : f);

/* ---------------- print + document CSS ---------------- */

const CSS = `
/* Sizes follow the agreement sales already send (body 10.8pt, items 9.2pt, headings in Cormorant). */
.ctr { font-family: 'Montserrat', sans-serif; font-size: 14.4px; line-height: 1.65; color: hsl(var(--fg-2)); background: hsl(var(--card)); }
.ctr b { font-weight: 600; }
.ctr-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid hsl(var(--border-soft)); padding-bottom: 8px; margin-bottom: 22px; }
.ctr-head img { width: 42px; height: 42px; object-fit: contain; }
.ctr-head span { font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--fg-2)); }
.ctr-foot { display: flex; justify-content: space-between; border-top: 1px solid hsl(var(--border-soft)); padding-top: 6px; margin-top: 28px;
  font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: hsl(var(--fg-2)); }
.ctr-serif { font-family: 'Cormorant Garamond', serif; }
.ctr-title { text-align: center; margin-bottom: 20px; }
.ctr-eyebrow { font-size: 9px; letter-spacing: 0.24em; text-transform: uppercase; color: hsl(var(--secondary)); margin: 0 0 6px; }
.ctr-h1 { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: hsl(var(--primary)); margin: 0; line-height: 1.1; }
.ctr-rule { width: 64px; height: 2px; background: hsl(var(--primary)); margin: 10px auto 0; }
.ctr-h2 { font-family: 'Cormorant Garamond', serif; font-size: 14px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--primary)); margin: 16px 0 4px; font-weight: 600; }
.ctr p { margin: 0 0 8px; }
.ctr-indent { padding-left: 18px; font-weight: 500; }
.ctr-clause { break-inside: avoid; orphans: 3; widows: 3; margin: 12px 0; }
.ctr-small { font-size: inherit; }
/* Terms negotiated for one client print red so both sides can see what moved from the standard
   agreement (red since 2026-12-17, Veronica, reviewing Ceaser's amendments; it was blue before).
   print-color-adjust keeps the colour on paper, where the rest of the document is black. */
.ctr-amend { color: #b42318; font-weight: 500; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.ctr-goods { width: 100%; border-collapse: collapse; font-size: 12.3px; color: hsl(var(--foreground)); margin: 8px 0 10px; }
.ctr-goods tr { break-inside: avoid; }
.ctr-goods th { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600; padding: 6px 10px; text-align: left; }
.ctr-goods th.q, .ctr-goods td.q { text-align: right; width: 22%; }
.ctr-goods td { padding: 5px 10px; border-bottom: 1px solid hsl(var(--border-soft)); }
.ctr-goods td.sec { background: hsl(var(--surface-warm)); font-family: 'Cormorant Garamond', serif; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase; color: hsl(var(--primary)); font-weight: 600; }
.ctr-goods td.sum { text-align: right; border-bottom: none; }
.ctr-goods td.sum:first-child { font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--fg-2)); }
.ctr-fig { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 600; color: hsl(var(--primary)); }
.ctr-bank { background: hsl(var(--surface-warm)); border: 1px solid hsl(var(--border-soft)); display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; padding: 10px 14px; margin: 6px 0 4px; break-inside: avoid; }
.ctr-bank b { font-weight: 500; color: hsl(var(--foreground)); }
.ctr-label { font-size: 8.5px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--fg-2)); display: block; }
.ctr-pay { border: 1px solid hsl(var(--primary)); background: hsl(var(--surface-warm)); padding: 10px 14px; break-inside: avoid; }
.ctr-strip { display: flex; border-top: 1px solid hsl(var(--primary)); margin-top: 8px; }
.ctr-strip > div { flex: 1; padding: 8px 10px 2px; }
.ctr-strip > div + div { border-left: 1px solid hsl(var(--primary)); }
.ctr-strip b { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 600; color: hsl(var(--primary)); display: block; }
.ctr-sign { margin-top: 26px; break-inside: avoid; }
.ctr-sign > p { margin: 0 0 22px; }
.ctr-sign-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; }
.ctr-sign h3 { font-family: 'Cormorant Garamond', serif; font-size: 14px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--primary)); border-bottom: 1px solid hsl(var(--primary)); padding-bottom: 4px; margin: 0 0 14px; font-weight: 600; }
.ctr-line { margin-bottom: 16px; }
.ctr-line span:first-child { display: block; font-size: 8.5px; letter-spacing: 0.14em; text-transform: uppercase; color: hsl(var(--fg-2)); }
.ctr-line span:last-child { display: block; border-bottom: 1px solid hsl(var(--foreground) / 0.5); min-height: 22px; padding: 2px 4px 0; font-size: 12.3px; font-weight: 500; color: hsl(var(--foreground)); }
.ctr-line:first-of-type span:last-child { min-height: 48px; } /* room to sign */
.ctr-page { -webkit-print-color-adjust: exact; print-color-adjust: exact; position: relative; box-sizing: border-box; width: 794px; height: 1123px; padding: 0.7in; display: flex; flex-direction: column; overflow: hidden; background: hsl(var(--card)); }
.ctr-page > .ctr-head { margin-bottom: 18px; } .ctr-page > .ctr-foot { margin-top: auto; }
.ctr-page-body { flex: 1 1 auto; min-height: 0; }
.ctr-measure { position: absolute; left: -10000px; top: 0; width: calc(794px - 1.4in); visibility: hidden; pointer-events: none; }
`;
/* ---------------- the document ---------------- */

const Head = ({ d }: { d: ContractDocument }) => (
  <div className="ctr-head"><img src={logo} alt="Aziza Home" /><span>Sales Agreement · {projectLabel(d) || "—"}</span></div>
);
const Foot = ({ d, page }: { d: ContractDocument; page?: string }) => (
  <div className="ctr-foot"><span>{footerLeft(d.vatCharged)}</span><span>azizahomes.com · +971 55 977 9635{page ? ` · ${page}` : ""}</span></div>
);

const longDate = (iso: string) => {
  const dt = new Date(`${iso}T00:00:00`);
  return Number.isNaN(dt.getTime()) ? iso : dt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

/* ---------------- content blocks (shared by the flowing PDF and the A4 pages) ---------------- */

export type GoodsRow = { key: string; kind: "sec" | "item" | "sum"; node: ReactNode };
export type ContractBlock = { key: string; kind: "block"; node: ReactNode } | { key: string; kind: "goods"; rows: GoodsRow[] };

export const GoodsTable = ({ rows }: { rows: GoodsRow[] }) => (
  <table className="ctr-goods">
    <thead><tr><th>Item</th><th className="q">Qty</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r.key} data-row={r.key}>{r.node}</tr>)}</tbody>
  </table>
);

/** The agreement as an ordered list of blocks. Clauses never split; the goods table splits by row. */
/**
 * Paragraphs listed in clause.amendedParas print red — the terms negotiated with this client, so
 * they can see what differs from the standard agreement. The flag lives on the clause rather than
 * as markers inside the text, so the clause editor shows clean prose with no symbols in it.
 */
const clauseParagraphs = (c: Clause, d: ContractDocument, lead: ReactNode): ReactNode[] => {
  const amended = new Set(c.amendedParas ?? []);
  return fillClause(c.body, d).split(/\n\n+/).map((para, i) => (
    <p key={i} style={{ whiteSpace: "pre-line" }}>
      {i === 0 && lead}
      {amended.has(i) ? <span className="ctr-amend">{para}</span> : para}
    </p>
  ));
};

export const contractBlocks = (d: ContractDocument): ContractBlock[] => {
  const m = contractMoney(d);
  const proj = projectLabel(d);
  const seller = sellerFor(d.vatCharged);
  const b = (key: string, node: ReactNode): ContractBlock => ({ key, kind: "block", node });
  return [
    b("title", <div className="ctr-title">
      <p className="ctr-eyebrow">{[proj, d.unitType].filter(Boolean).join(" · ")}</p>
      <h1 className="ctr-h1">Sales Agreement</h1>
      <div className="ctr-rule" />
    </div>),
    b("parties", <p>
      This Sales Agreement (the "Agreement") is entered into <b>{longDate(d.date)}</b> (the "Effective Date"), by and between <b>{seller.name}</b>, with an address of {seller.address} (the "Seller") and <b>{d.client || "—"}</b>, with an address of Unit {d.unit || "—"}, {proj || "—"}, {emirateOf(d)}, UAE, (the "Buyer"), also individually referred to as "Party", and collectively "the Parties."
    </p>),
    b("background", <>
      <h2 className="ctr-h2">Background</h2>
      <p>The Seller is the manufacturer/distributor of the following product(s):</p>
      <p className="ctr-indent">Home Furniture and Service;</p>
      <p>and</p>
      <p>The Buyer wishes to purchase the aforementioned product(s).</p>
      <p><b>THEREFORE, the Parties agree as follows:</b></p>
    </>),
    b("goods-intro", <p style={{ margin: "12px 0 0" }}><b>1. Sale of Goods.</b> The Seller shall make available for sale and the Buyer shall purchase (the "Goods"):</p>),
    { key: "goods", kind: "goods", rows: [
      ...d.sections.flatMap((s): GoodsRow[] => [
        { key: `s-${s.id}`, kind: "sec", node: <td className="sec" colSpan={2}>{s.title}</td> },
        ...s.items.map((i): GoodsRow => ({ key: `i-${i.id}`, kind: "item", node: <><td>{i.item}</td><td className="q">{i.qty}</td></> })),
      ]),
      { key: "sum-total", kind: "sum", node: <><td className="sum">Total</td><td className="q sum"><span className="ctr-fig">{aedWhole(m.subtotal)}</span></td></> },
      { key: "sum-vat", kind: "sum", node: <><td className="sum">VAT (5%)</td><td className="q sum"><span className="ctr-fig">{d.vatCharged ? aedWhole(m.vat) : "Waived"}</span></td></> },
    ] },
    // Bank details follow who signs — the company's WIO account or the individual's Mashreq one —
    // unless this contract names another of our accounts (a client paying in EUR).
    b("bank", <div className="ctr-bank" style={{ marginBottom: 12 }}>
      {bankRows(d).map(([label, value]) => <div key={label}><span className="ctr-label">{label}</span><b>{value}</b></div>)}
    </div>),
    ...d.clauses.map((c, i): ContractBlock => {
      const n = i + 2;
      if (c.key === "price") {
        return b(c.id, <div className="ctr-clause ctr-pay ctr-small">
          {clauseParagraphs(c, d, <><b>{n}. {c.title}.</b> {priceSentence(d)} {paymentSentence(d)} </>)}
          <div className="ctr-strip">
            <div><span className="ctr-label">Total incl. VAT</span><b>{aedWhole(m.total)}</b></div>
            <div><span className="ctr-label">{m.dep}% on signing</span><b>{aedWhole(m.depA)}</b></div>
            {m.del > 0 && <div><span className="ctr-label">{m.del}% {middleWhen(d)}</span><b>{aedWhole(m.delA)}</b></div>}
            <div><span className="ctr-label">{m.bal}% on handover</span><b>{aedWhole(m.balA)}</b></div>
          </div>
        </div>);
      }
      return b(c.id, <div className="ctr-clause ctr-small">{clauseParagraphs(c, d, <><b>{n}. {c.title}.</b> </>)}</div>);
    }),
    b("sign", <div className="ctr-sign">
      <p>{SIGNATURE_COPY.sig}</p>
      <div className="ctr-sign-grid">
        {[[SIGNATURE_COPY.buyer, d.client], [SIGNATURE_COPY.seller, seller.name]].map(([h, name]) => (
          <div key={h}>
            <h3>{h}</h3>
            <div className="ctr-line"><span>{SIGNATURE_COPY.signed}</span><span /></div>
            <div className="ctr-line"><span>{SIGNATURE_COPY.name}</span><span>{name}</span></div>
            <div className="ctr-line"><span>{SIGNATURE_COPY.date}</span><span /></div>
          </div>
        ))}
      </div>
    </div>),
  ];
};

/* ---------------- the agreement as fixed A4 pages (for the combined proposal + agreement) ---------------- */

type PagePart = { kind: "block"; i: number } | { kind: "goods"; rows: GoodsRow[] };
const PAGE_INNER_H = 1123 - 2 * 67; // A4 at 96 dpi minus the 0.7in margins

/**
 * The agreement laid out in code onto 794×1123 pages, for its own PDF and to share one print job
 * with the proposal's full-bleed pages: one @page rule (no margin) for the whole document, in every
 * browser. Blocks are measured off-screen once fonts are loaded, then packed.
 */
export const useContractPages = (d: ContractDocument) => {
  const blocks = contractBlocks(d);
  const ref = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<PagePart[][] | null>(null);
  const sig = JSON.stringify(d);
  useLayoutEffect(() => {
    let alive = true;
    const run = () => {
      const root = ref.current;
      if (!root || !alive) return;
      const hOf = (sel: string) => (root.querySelector(sel) as HTMLElement | null)?.getBoundingClientRect().height ?? 0;
      // Head keeps an 18px gap below it; the foot sits at the bottom (margin-top: auto). 4px to spare for rounding.
      const avail = PAGE_INNER_H - hOf("[data-m='head']") - 18 - hOf("[data-m='foot']") - 4;
      const tableExtra = hOf("[data-m='goods'] thead") + 18; // header row + table margins
      const out: PagePart[][] = [[]];
      let used = 0;
      const push = (part: PagePart, h: number) => {
        if (used > 0 && used + h > avail) { out.push([]); used = 0; }
        out[out.length - 1].push(part); used += h;
      };
      blocks.forEach((b, i) => {
        if (b.kind === "block") { push({ kind: "block", i }, hOf(`[data-m='b${i}']`)); return; }
        const rowH = b.rows.map((r) => hOf(`[data-m='goods'] [data-row='${r.key}']`));
        let k = 0;
        while (k < b.rows.length) {
          // Rows that go on this page: a room heading is never left last, the two totals stay together.
          let h = tableExtra, end = k;
          while (end < b.rows.length && used + h + rowH[end] <= avail) { h += rowH[end]; end++; }
          while (end > k && end < b.rows.length && (b.rows[end - 1].kind === "sec" || b.rows[end].kind === "sum" && b.rows[end - 1].kind === "sum")) end--;
          if (end === k) {
            if (used > 0) { out.push([]); used = 0; continue; }
            end = k + 1; h = tableExtra + rowH[k];
          }
          out[out.length - 1].push({ kind: "goods", rows: b.rows.slice(k, end) });
          used += h; k = end;
          if (k < b.rows.length) { out.push([]); used = 0; }
        }
      });
      setPages(out.filter((p) => p.length));
    };
    void (document.fonts?.ready ?? Promise.resolve()).then(run);
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig]);
  const measurer = (
    <div ref={ref} className="ctr ctr-measure" aria-hidden>
      <style>{CSS}</style>
      <div data-m="head"><Head d={d} /></div>
      <div data-m="foot"><Foot d={d} page="Page 10 of 10" /></div>
      {blocks.map((b, i) => b.kind === "block"
        ? <div key={b.key} data-m={`b${i}`} style={{ display: "flow-root" }}>{b.node}</div>
        : <div key={b.key} data-m="goods" style={{ display: "flow-root" }}><GoodsTable rows={b.rows} /></div>)}
    </div>
  );
  const render = (n: number, total: number) => pages && (
    <div className="ctr ctr-page">
      <style>{CSS}</style>
      <Head d={d} />
      <div className="ctr-page-body">
        {pages[n].map((part, j) => part.kind === "block"
          // pages can be one edit behind the blocks while they are re-measured (e.g. a clause just deleted)
          ? <div key={j} style={{ display: "flow-root" }}>{(blocks[part.i] as Extract<ContractBlock, { kind: "block" }> | undefined)?.node}</div>
          : <GoodsTable key={j} rows={part.rows} />)}
      </div>
      <Foot d={d} page={`Page ${n + 1} of ${total}`} />
    </div>
  );
  return { measurer, count: pages?.length ?? 0, ready: !!pages, render };
};


/**
 * The agreement on its own, previewed and printed as the same fixed A4 pages as the combined document.
 * The earlier flowing print relied on repeating table headers and position: fixed for the page head and
 * foot, which Safari doesn't repeat per page: from page 2 the header and footer ran over the text.
 */
const AgreementPages = ({ d, onReady }: { d: ContractDocument; onReady: (ready: boolean) => void }) => {
  const cp = useContractPages(d);
  useEffect(() => { onReady(cp.ready); }, [cp.ready, onReady]);
  return (
    <>
      <style>{PROPOSAL_CSS}</style>
      {cp.measurer}
      {cp.ready
        ? <PageStack pages={Array.from({ length: cp.count }, (_, n) => cp.render(n, cp.count))} />
        : <p className="p-6 text-sm text-muted-foreground">Preparing the pages…</p>}
    </>
  );
};

/* ---------------- proposal + agreement, one document ---------------- */

/** Divider between the agreement and the proposal it attaches. */
export const AppendixPage = ({ d }: { d: ContractDocument }) => (
  <div className="ctr ctr-page">
    <style>{CSS}</style>
    <Head d={d} />
    <div className="ctr-page-body" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <p className="ctr-eyebrow">Appendix</p>
      <h1 className="ctr-h1">Proposal</h1>
      <div className="ctr-rule" />
      <p style={{ marginTop: 18, maxWidth: 420 }}>The proposal presented to the Buyer{d.client ? `, ${d.client}` : ""}, attached to this Sales Agreement.</p>
    </div>
    <div className="ctr-foot"><span>{footerLeft(d.vatCharged)}</span><span>Appendix · Proposal</span></div>
  </div>
);

type CombinedLead = { id: string; name: string; sales_id: string | null; converted_project_id: string | null };

/**
 * The proposal followed by the agreement, as one document. The proposal is either the system's own
 * (laid out from its data) or a PDF/image sales uploaded to the lead's deal record — for deals whose
 * proposal was made outside the workspace. Uploading here files it under the lead's "Proposal" record.
 */
const CombinedView = ({ lead, systemProposal, uploaded, contract, onClose }: {
  lead: CombinedLead; systemProposal: ProposalRow | null; uploaded: ProjectFile[]; contract: ContractDocument; onClose: () => void;
}) => {
  const { member } = useWorkspace();
  const canUpload = member?.role === "gm" || (member?.role === "sales" && lead.sales_id === member.user_id);
  const upload = useUploadProjectFile();
  const [source, setSource] = useState<string>(systemProposal ? "system" : uploaded[0]?.id ?? "");
  const [skipDup, setSkipDup] = useState(false);
  const file = uploaded.find((f) => f.id === source);
  const useSystem = source === "system" && !!systemProposal;
  // newest upload becomes the source as soon as it lands
  const [awaiting, setAwaiting] = useState<string | null>(null);
  useEffect(() => {
    if (awaiting && uploaded[0] && uploaded[0].file_name === awaiting) { setSource(uploaded[0].id); setAwaiting(null); }
  }, [awaiting, uploaded]);

  const doc = systemProposal?.doc;
  const sysPaths = useSystem && doc
    ? [doc.cover.hero, doc.floorPlan.path, ...doc.moodBoard.map((m) => m.path), ...doc.pages.flatMap((p) => p.images.map((i) => i.path))]
        .filter((p): p is string => !!p && !p.toLowerCase().endsWith(".pdf") && !isCatalogPath(p))
    : [];
  const paths = file ? [file.storage_path] : sysPaths;
  const { data: urls } = useSignedUrls(paths);
  const url = (p: string | null | undefined) => (p ? (isCatalogPath(p) ? p : urls?.get(p)) : undefined);
  // A proposal with several prices goes into the signed document with exactly one: sales must say which.
  // A workspace proposal whose accepted option is recorded starts on that one; otherwise nothing is preselected.
  const acceptedIdx = useSystem && doc && systemProposal?.accepted_option ? systemProposal.accepted_option.index : null;
  const [choice, setChoice] = useState<number | null>(null);
  useEffect(() => { setChoice(acceptedIdx); }, [source, acceptedIdx]);
  const up = useUploadedPages(file ? url(file.storage_path) : undefined, file?.file_name, file ? choice : null);
  const subtotal = Number(contract.subtotal) || 0;
  const priceOptions = useSystem && doc
    ? doc.investment.options.map((o, i) => ({ name: o.label || `Option ${i + 1}`, desc: o.desc, amount: Number(o.amount) || null }))
    : file ? up.options.map((o) => ({ name: `Option ${o.letter}`, desc: "", amount: o.amount })) : [];
  const needChoice = priceOptions.length > 1 && (choice == null || !priceOptions[choice]);
  const chosen = choice != null ? priceOptions[choice] : null;
  const printDoc = useSystem && doc && chosen && doc.investment.options.length > 1
    ? { ...doc, investment: { ...doc.investment, options: [doc.investment.options[choice!]] } } : doc;
  const cp = useContractPages(contract);
  const agreement = cp.ready ? Array.from({ length: cp.count }, (_, n) => cp.render(n, cp.count)) : [];
  const proposalPages = useSystem && printDoc
    ? proposalSheetNodes(printDoc, url, skipDup ? (s) => s.kind === "items" || s.kind === "invest" : undefined)
    : file ? up.pages : [];
  const proposalReady = useSystem ? (!sysPaths.length || !!urls) : file ? up.status === "ready" : false;
  const ready = cp.ready && proposalReady && !needChoice;

  const onPick = (f: File | undefined) => {
    if (!f || !member) return;
    if (!/\.pdf$/i.test(f.name) && !f.type.startsWith("image/")) { toast.error("Upload the proposal as a PDF or an image"); return; }
    upload.mutate({ projectId: lead.converted_project_id, leadId: lead.id, file: f, category: SALES_PROPOSAL, by: member.user_id }, {
      onSuccess: () => { setAwaiting(f.name.slice(0, 200)); toast.success("Proposal uploaded to the lead's deal record"); },
      onError: (e) => toast.error(errMsg(e, "Could not upload the proposal")),
    });
  };

  return (
    <div className="space-y-4">
      <button type="button" onClick={onClose} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to the contract</button>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h2 className="font-heading text-2xl uppercase tracking-wide break-words">Proposal + agreement · {lead.name}</h2>
          <p className="text-sm text-muted-foreground">
            One document for the client to read and sign: the sales agreement{cp.ready ? ` (${cp.count} page${cp.count === 1 ? "" : "s"})` : ""} first, then the proposal as an appendix. Unsaved contract edits are included.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Proposal:</span>
            {(systemProposal || uploaded.length > 0) && (
              <select className="h-9 rounded-[var(--radius)] border border-input bg-background px-2 text-sm" value={source} onChange={(e) => setSource(e.target.value)} aria-label="Which proposal">
                {systemProposal && <option value="system">Proposal V{systemProposal.version} (made in the workspace){systemProposal.doc.finalAt ? "" : " — not finalised"}</option>}
                {uploaded.map((f) => <option key={f.id} value={f.id}>Uploaded · {f.file_name} · {shortDate(f.created_at)}</option>)}
              </select>
            )}
            {canUpload && (
              <label className={cn("inline-flex h-9 cursor-pointer items-center rounded-[var(--radius)] border border-input px-3 text-sm hover:bg-accent", upload.isPending && "pointer-events-none opacity-60")}>
                <Upload className="mr-1 h-3.5 w-3.5" />{upload.isPending ? "Uploading…" : "Upload proposal PDF"}
                <input type="file" accept="application/pdf,image/*" className="sr-only" onChange={(e) => { onPick(e.target.files?.[0]); e.target.value = ""; }} />
              </label>
            )}
          </div>
          {useSystem && (
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={skipDup} onCheckedChange={(v) => setSkipDup(v === true)} />
              Leave out the proposal's item list and investment pages — the agreement lists the goods and the price
            </label>
          )}
          {file && up.status === "loading" && <p className="text-sm text-muted-foreground">Reading {file.file_name}…</p>}
          {file && up.status === "error" && <p className="text-sm text-destructive">Couldn't read {file.file_name}: {up.error}. Try saving it as a PDF again and re-uploading.</p>}
          {priceOptions.length > 1 && (
            <div className={cn("space-y-2 rounded-[var(--radius)] border p-3", needChoice ? "border-warning/60 bg-warning/10" : "border-border")}>
              <p className="text-sm font-medium">This proposal has {priceOptions.length} prices. Which one is stated in the final document?</p>
              <div className="flex flex-wrap gap-2">
                {priceOptions.map((o, i) => {
                  const matches = o.amount != null && Math.round(o.amount) === Math.round(subtotal);
                  return (
                    <Button key={i} size="sm" variant={choice === i ? "default" : "outline"} onClick={() => setChoice(i)} className="h-auto whitespace-normal py-1.5 text-left">
                      <span>
                        <span className="block">{o.name}{o.amount != null ? ` — ${aedWhole(o.amount)} excl. VAT` : ""}</span>
                        {(o.desc || matches) && <span className="block text-[11px] opacity-80">{[o.desc, matches ? "matches the agreement" : ""].filter(Boolean).join(" · ")}</span>}
                      </span>
                    </Button>
                  );
                })}
              </div>
              {needChoice
                ? <p className="text-xs text-muted-foreground">Only the chosen price is kept on the proposal pages. Save as PDF unlocks once you choose.</p>
                : chosen?.amount != null && Math.round(chosen.amount) !== Math.round(subtotal) && (
                  <p className="text-sm text-warning">{chosen.name} is {aedWhole(chosen.amount)} excl. VAT, but the agreement's subtotal is {aedWhole(subtotal)}. Make them match before the client signs.</p>
                )}
            </div>
          )}
          {file && up.status === "ready" && isPdf(file.file_name) && <p className="text-xs text-muted-foreground">{up.pages.length} page{up.pages.length === 1 ? "" : "s"} from the uploaded PDF, printed as pictures of the pages.</p>}
          {!systemProposal && !uploaded.length && <p className="text-sm text-warning">No proposal yet — upload the PDF you sent the client.</p>}
        </div>
        <Button disabled={!ready} onClick={() => printAs(docFileName("Proposal and Agreement", contract.client || lead.name, contract.building))}>{ready ? "Save as PDF / Print" : needChoice ? "Choose the price first" : "Preparing…"}</Button>
      </div>
      <style>{PROPOSAL_CSS}</style>
      {cp.measurer}
      {/* The agreement leads; the proposal follows as its appendix, behind a divider page. */}
      <PageStack pages={[...agreement, ...(proposalPages.length ? [<AppendixPage key="appendix" d={contract} />, ...proposalPages] : [])]} />
    </div>
  );
};

/* ---------------- editor ---------------- */

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <details open className="rounded-[var(--radius)] border border-border bg-card">
    <summary className="cursor-pointer select-none px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{title}</summary>
    <div className="space-y-3 border-t border-border p-3">{children}</div>
  </details>
);
const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block space-y-1"><span className="text-xs text-muted-foreground">{label}</span>{children}</label>
);
const sel = "h-9 w-full rounded-[var(--radius)] border border-input bg-background px-2 text-sm";

type Confirm = { title: string; body: string; run: () => void } | null;

export const CONTRACT_TONE: Record<ContractStatus, string> = {
  Draft: "border-border text-muted-foreground", Issued: "bg-secondary/30 text-foreground border-transparent", Signed: "bg-primary/10 text-primary border-transparent",
};

const ContractDoc = () => {
  const { leadId } = useParams();
  const { member } = useWorkspace();
  const { data: lead, isLoading } = useLead(leadId);
  const { data: members = [] } = useMembers();
  const { data: brief, isLoading: bLoading } = useBrief(leadId);
  const { data: proposals = [], isLoading: pLoading } = useLeadProposals(leadId);
  const { data: contracts = [], isLoading: cLoading, error: cError } = useLeadContracts(leadId);
  const { data: briefGroups = [], isLoading: gLoading } = useProposalItems(leadId, brief?.ffe ?? null);
  const create = useCreateContract();
  const save = useSaveContract();
  // Item changes on the agreement go back through FF&E → designer → GM, like a proposal's.
  // These MUST stay above the early returns below — hooks after a conditional return crash the page.
  const syncFfe = useSyncFfeFromContract();
  const [syncPlan, setSyncPlan] = useState<FfeSyncPlan | null>(null);
  const { data: costing } = useCosting(leadId ? leadOwner(leadId) : undefined, false);
  const [draft, setDraft] = useState<ContractDocument | null>(null);
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [signOpen, setSignOpen] = useState(false);
  const [handover, setHandover] = useState("");
  const sign = useSignContract();
  const navigate = useNavigate();
  const { data: dealFiles = [] } = useLeadDealFiles(leadId);
  const [params] = useSearchParams();
  const [combined, setCombined] = useState(params.get("combined") === "1");
  const [pagesReady, setPagesReady] = useState(false);
  // The GM re-quoted after item changes: a draft contract takes the new price for its option and the FF&E items
  // the GM priced, without a button. An issued one waits for sales (it has gone to the client).
  const followedQuote = useRef<string | null>(null);
  useEffect(() => {
    const c = contracts[0];
    if (!c || !lead || !member || draft || c.status !== "Draft" || !costing || costing.status !== "Quoted") return;
    if (!(member.role === "gm" || lead.sales_id === member.user_id)) return;
    const own = proposals.find((p) => p.id === c.proposal_id);
    if (costing.version <= (c.doc.quoteVersion ?? own?.doc.quoteVersion ?? 0)) return;
    const opt = costing.options.find((o) => o.label === c.doc.optionLabel) ?? (costing.options.length === 1 ? costing.options[0] : null);
    const key = `${c.id}:${costing.version}`;
    if (!opt || followedQuote.current === key || save.isPending) return;
    followedQuote.current = key;
    const doc = { ...contractFromProposal(c.doc, { itemList: briefGroups.length ? briefGroups : sectionsAsGroups(c.doc.sections), investment: { down: c.doc.deposit } }, { label: opt.label, amount: Number(opt.amount) || 0 }), quoteVersion: costing.version };
    save.mutate({ id: c.id, leadId: lead.id, doc }, {
      onSuccess: () => toast.success(`New GM price applied: ${opt.label} ${aedWhole(Number(opt.amount) || 0)} (quotation V${costing.version})`),
      onError: (e) => { followedQuote.current = null; toast.error(errMsg(e, "Could not apply the GM's new price")); },
    });
  }, [contracts, lead, member, draft, costing, proposals, briefGroups, save]);

  const accepted = proposals.find((p) => p.status === "Accepted");
  const back = accepted
    ? <Link to={`/workspace/proposals/${leadId}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Proposal</Link>
    : <Link to={`/workspace/leads/${leadId}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Lead</Link>;
  if (isLoading || pLoading || cLoading || bLoading || gLoading) return <div className="space-y-4">{back}<p className="text-muted-foreground">Loading…</p></div>;
  if (!lead || !member || member.role === "designer") return <div className="space-y-4">{back}<p className="text-muted-foreground">You don't have access to this contract.</p></div>;
  if (cError) return <div className="space-y-4">{back}<p className="text-destructive">{(cError as Error).message}</p></div>;

  const canEdit = member.role === "gm" || lead.sales_id === member.user_id;
  const row = contracts[0];

  if (!row) {
    // Route A: an accepted proposal exists → price locked to the accepted quote option.
    const fromProposal = async () => {
      if (!accepted) return;
      const opts = accepted.doc.investment.options;
      const opt = accepted.accepted_option ?? (opts.length === 1 ? { label: opts[0].label, amount: Number(opts[0].amount) } : null);
      if (!opt) { toast.error("Can't generate the contract — record which quote option the client accepted on the proposal."); return; }
      const doc = buildContract({
        lead, unit: null, option: opt, vat: accepted.doc.investment.vat, down: accepted.doc.investment.down, groups: accepted.doc.itemList,
      });
      try { await create.mutateAsync({ leadId: lead.id, proposalId: accepted.id, doc, by: member.user_id, version: 1 }); toast.success("Contract created"); }
      catch (e) { toast.error(errMsg(e, "Could not create the contract")); }
    };
    // Route B: direct from the lead — items from the brief (or the unit template), subtotal left for sales to type.
    const direct = async () => {
      const doc = buildContract({ lead, unit: null, option: null, vat: 5, down: 80, groups: briefGroups });
      if (!doc.sections.length) doc.sections = templateFor(doc.unitType);
      try { await create.mutateAsync({ leadId: lead.id, proposalId: null, doc, by: member.user_id, version: 1 }); toast.success("Direct contract created — enter the subtotal"); }
      catch (e) { toast.error(errMsg(e, "Could not create the contract")); }
    };
    return (
      <div className="space-y-4">
        {back}
        <h2 className="font-heading text-2xl uppercase tracking-wide">Contract · {lead.name}</h2>
        <div className="space-y-3 rounded-[var(--radius)] border border-dashed border-border p-8 text-center">
          {accepted ? (
            <p className="text-sm text-muted-foreground">Generated from accepted proposal V{accepted.version}{accepted.accepted_option ? ` · ${accepted.accepted_option.label}` : ""} — the price is the GM's quoted option.</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Direct contract — no proposal or GM quotation. Client details come from the lead, items from {briefGroups.length ? "the requirement brief" : `the standard ${lead.unit_type || "2 Bedroom"} list`}; you type the subtotal.
            </p>
          )}
          {canEdit ? (
            <Button onClick={accepted ? fromProposal : direct} disabled={create.isPending}>{create.isPending ? "Generating…" : "Generate contract"}</Button>
          ) : <p className="text-sm text-muted-foreground">Only the lead's sales owner or the GM can generate the contract.</p>}
        </div>
      </div>
    );
  }

  const isDirect = row.source === "direct";
  // The contract was made from one proposal; a newer one may have replaced it (a re-quote, item changes).
  const ownProposal = proposals.find((p) => p.id === row.proposal_id) ?? null;
  const latest = proposals[0] ?? null; // newest version first
  const newerAccepted = !isDirect && accepted && ownProposal && accepted.id !== ownProposal.id && accepted.version > ownProposal.version ? accepted : null;
  const newerPending = !isDirect && !newerAccepted && latest && ownProposal && latest.version > ownProposal.version && latest.status !== "Rejected" ? latest : null;
  const updateFromProposal = async () => {
    if (!newerAccepted) return;
    const opts = newerAccepted.doc.investment.options;
    const opt = newerAccepted.accepted_option ?? (opts.length === 1 ? { label: opts[0].label, amount: Number(opts[0].amount) } : null);
    if (!opt) { toast.error(`Record which option the client accepted on proposal V${newerAccepted.version} first.`); return; }
    const doc = contractFromProposal(draft ?? row.doc, newerAccepted.doc, opt);
    try {
      await save.mutateAsync({ id: row.id, leadId: lead.id, doc, proposalId: newerAccepted.id });
      setDraft(null);
      toast.success(`Contract updated from proposal V${newerAccepted.version} — ${aedWhole(doc.subtotal)}`);
    } catch (e) { toast.error(errMsg(e, "Could not update the contract")); }
  };
  const d = draft ?? row.doc;
  const editable = canEdit && row.status !== "Signed";
  const change = (p: Partial<ContractDocument>) => setDraft({ ...d, ...p });
  const m = contractMoney(d);
  const setSec = (i: number, p: Partial<CSection>) => change({ sections: d.sections.map((s, j) => (j === i ? { ...s, ...p } : s)) });
  const moveSec = (i: number, dir: -1 | 1) => {
    const s = [...d.sections]; const j = i + dir; if (j < 0 || j >= s.length) return;
    [s[i], s[j]] = [s[j], s[i]]; change({ sections: s });
  };
  // Saved item changes go to the FF&E list → designer (costs) → GM (new price). Shown first: removals delete FF&E rows.
  const checkItems = async (quiet: boolean) => {
    try {
      const plan = await syncFfe.mutateAsync({ contractId: row.id, leadId: lead.id, dry: true });
      if (plan.n_added || plan.n_removed || plan.n_changed) setSyncPlan(plan);
      else if (!quiet) toast.info("The FF&E list already matches this agreement.");
    } catch (e) { toast.error(errMsg(e, "Could not check the FF&E list")); }
  };
  const applySync = async () => {
    try {
      await syncFfe.mutateAsync({ contractId: row.id, leadId: lead.id, dry: false });
      setSyncPlan(null);
      toast.success("Sent to the designer to check the costs — then the GM sets the new price. It appears here automatically.");
    } catch (e) { toast.error(errMsg(e, "Could not send the changes")); }
  };
  const persist = async () => {
    const itemsMoved = !!draft && itemListDiff(sectionsAsGroups(row.doc.sections), sectionsAsGroups(d.sections)).differs;
    try { await save.mutateAsync({ id: row.id, leadId: lead.id, doc: d }); setDraft(null); toast.success("Contract saved"); }
    catch (e) { toast.error(errMsg(e, "Could not save")); return; }
    if (itemsMoved && briefGroups.length && row.status !== "Signed") await checkItems(true);
  };
  const setStatus = async (status: ContractStatus) => {
    // Every other client-facing price comes from the GM; a direct contract's doesn't, so the GM hears when one goes out.
    const notify = isDirect && status === "Issued"
      ? members.filter((x) => x.role === "gm" && x.active && x.user_id !== member.user_id)
          .map((x) => ({ user_id: x.user_id, title: `Direct contract issued · ${lead.name} · ${aedWhole(m.total)}`, body: "Price set by sales — no GM quotation." }))
      : undefined;
    try { await save.mutateAsync({ id: row.id, leadId: lead.id, status, doc: draft ?? undefined, notify }); setDraft(null); toast.success(`Marked ${status}`); }
    catch (e) { toast.error(errMsg(e, "Failed")); }
  };
  const print = () => {
    if (!pagesReady) return;
    const missing = preflight(d);
    const file = docFileName("Sales Agreement", d.client || lead.name, d.building);
    if (missing.length) setConfirm({ title: "Some details are missing", body: `Missing: ${missing.join(", ")}. Print anyway?`, run: () => window.setTimeout(() => printAs(file), 200) });
    else printAs(file);
  };
  const doSign = async () => {
    if (!handover) { toast.error("Enter the handover date — a contract can't be marked signed without it."); return; }
    try {
      const r = await sign.mutateAsync({ id: row.id, leadId: lead.id, handover, doc: draft ?? undefined });
      setDraft(null); setSignOpen(false);
      toast.success("Signed — project created, designer and coordinator notified");
      if (r.code) navigate(`/workspace/projects/${r.code}`);
    } catch (e) { toast.error(errMsg(e, "Could not mark signed")); }
  };
  const dis = !editable;
  // Item changes are being costed: the price on this agreement is not final until the GM re-quotes.
  const costingOpen = !!costing && (costing.status === "Returned" || costing.status === "Submitted") && row.status !== "Signed";
  const itemsDrift = row.status !== "Signed" && !costingOpen && briefGroups.length > 0 && itemListDiff(sectionsAsGroups(d.sections), briefGroups).differs;
  // The contract's own proposal, else the accepted one, else the latest finalised one.
  const sourceProposal = proposals.find((p) => p.id === row.proposal_id) ?? accepted ?? proposals.find((p) => p.doc.finalAt) ?? null;
  // The editor's preview is unmounted while the combined view is open: its print rules would fight the combined document's.
  const uploadedProposals = dealFiles.filter((f) => f.category === SALES_PROPOSAL);
  if (combined) return <CombinedView lead={lead} systemProposal={sourceProposal} uploaded={uploadedProposals} contract={d} onClose={() => setCombined(false)} />;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          {back}
          <h2 className="font-heading text-2xl uppercase tracking-wide break-words">Contract · {lead.name}</h2>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className={`inline-flex rounded-full border px-2.5 py-0.5 ${CONTRACT_TONE[row.status]}`}>{row.status}</span>
            <span>V{row.version}</span>
            {isDirect
              ? <span className="inline-flex rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-foreground">Direct contract · no GM quotation</span>
              : d.optionLabel && <span>· {d.optionLabel}</span>}
            {draft && <span>· unsaved changes</span>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {canEdit && row.status === "Draft" && <Button variant="outline" disabled={costingOpen}
            title={costingOpen ? "Wait for the GM's new price for the changed items" : undefined} onClick={() => setStatus("Issued")}>Mark issued</Button>}
          {canEdit && row.status === "Issued" && <Button variant="outline" onClick={() => { setHandover(lead.target_date ?? ""); setSignOpen(true); }}>Mark signed</Button>}
          {editable && <Button variant="outline" disabled={!draft || save.isPending} onClick={persist}>Save</Button>}
          <Button onClick={print} disabled={!pagesReady}>{pagesReady ? "Save as PDF / Print" : "Preparing…"}</Button>
          <Button variant="outline" title="The proposal followed by this agreement, as one PDF for the client to sign"
            onClick={() => setCombined(true)}>
            Proposal + agreement
          </Button>
          {canEdit && row.status === "Issued" && <p className="basis-full text-xs text-muted-foreground">Marking this signed will re-take the item list from the current FF&amp;E list.</p>}
        </div>
      </div>

      {costingOpen && (
        <p className="rounded-[var(--radius)] border border-warning/60 bg-warning/10 px-3 py-3 text-sm">
          {costing?.status === "Returned"
            ? "The item changes are with the designer, who is checking the costs of the added and removed items. "
            : "The designer has sent the item list to the GM for the new price. "}
          Don't issue or send this agreement yet: the GM's new price and the final items appear here automatically.
        </p>
      )}
      {itemsDrift && canEdit && (
        <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-warning/60 bg-warning/10 px-3 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>This agreement's items differ from the FF&amp;E list. If you changed them for the client, send the changes to the designer to check the costs — the GM then sets the new price.</p>
          <Button className="shrink-0" disabled={syncFfe.isPending || !!draft} title={draft ? "Save first" : undefined} onClick={() => void checkItems(false)}>Send changes to designer</Button>
        </div>
      )}
      <Dialog open={!!syncPlan} onOpenChange={(o) => !o && setSyncPlan(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Send the item changes to the designer?</DialogTitle>
            <DialogDescription>The FF&amp;E list will match this agreement. The designer checks the costs, then the GM sets the new price — it comes back to this agreement automatically.</DialogDescription>
          </DialogHeader>
          {syncPlan && (
            <div className="space-y-3 text-sm">
              {syncPlan.added.length > 0 && <div><p className="font-medium">Added ({syncPlan.added.length})</p><ul className="list-disc pl-5">{syncPlan.added.map((x, i) => <li key={i}>{x.room} · {x.item} ×{x.qty}</li>)}</ul></div>}
              {syncPlan.removed.length > 0 && <div><p className="font-medium text-destructive">Removed from the FF&amp;E list ({syncPlan.removed.length})</p><ul className="list-disc pl-5">{syncPlan.removed.map((x, i) => <li key={i}>{x.room} · {x.item}{x.had_supplier || x.had_cost ? " — the designer's supplier/cost for it is deleted" : ""}</li>)}</ul></div>}
              {syncPlan.changed.length > 0 && <div><p className="font-medium">Quantity changed ({syncPlan.changed.length})</p><ul className="list-disc pl-5">{syncPlan.changed.map((x, i) => <li key={i}>{x.room} · {x.item}: {x.from} → {x.to}</li>)}</ul></div>}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSyncPlan(null)}>Not now</Button>
            <Button disabled={syncFfe.isPending} onClick={() => void applySync()}>{syncFfe.isPending ? "Sending…" : "Send to designer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {newerAccepted && row.status !== "Signed" && (
        <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-warning/60 bg-warning/10 px-3 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>This contract was made from proposal V{ownProposal?.version} ({aedWhole(Number(row.doc.subtotal) || 0)}). The client has since accepted <b>V{newerAccepted.version}</b>{newerAccepted.accepted_option ? ` · ${newerAccepted.accepted_option.label} ${aedWhole(Number(newerAccepted.accepted_option.amount) || 0)}` : ""} — update the price and items from it.{row.status === "Issued" && " It has already been issued: send the client the updated copy."}</p>
          {canEdit && <Button className="shrink-0" disabled={save.isPending} onClick={() => void updateFromProposal()}>Update from V{newerAccepted.version}</Button>}
        </div>
      )}
      {newerPending && row.status !== "Signed" && (
        <p className="rounded-[var(--radius)] border border-warning/60 bg-warning/10 px-3 py-3 text-sm">
          This contract is from proposal V{ownProposal?.version} ({aedWhole(Number(row.doc.subtotal) || 0)}). Proposal <b>V{newerPending.version}</b> ({newerPending.status}{newerPending.total != null ? ` · ${aedWhole(Number(newerPending.total))}` : ""}) is newer: finalise it, mark it sent and record the client's acceptance on the proposal — then update this contract from it here.
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="space-y-3">
          <Section title="Parties & property">
            {/* Who signs decides VAT; stored as the existing vatCharged flag. */}
            <div role="radiogroup" aria-label="Signing party" className="grid gap-2">
              {([
                { v: true, label: "Signed with a company", note: "Seller Aziza Home L.L.C-FZ · VAT 5% charged · bank details included" },
                { v: false, label: "Signed with an individual", note: "Seller Ruiqing Xu · VAT waived · bank details omitted" },
              ] as const).map((o) => (
                <button key={o.label} type="button" role="radio" aria-checked={d.vatCharged === o.v} disabled={dis}
                  onClick={() => change({ vatCharged: o.v })}
                  className={cn("rounded-[var(--radius)] border px-3 py-2 text-left transition-colors disabled:opacity-60",
                    d.vatCharged === o.v ? "border-primary bg-primary/10" : "border-border hover:border-primary/60")}>
                  <span className="block text-sm font-medium text-foreground">{o.label}</span>
                  <span className="block text-xs text-muted-foreground">{o.note}</span>
                </button>
              ))}
            </div>
            {d.vatCharged && (
              <Field label="Bank account the Buyer pays into">
                <select
                  className="h-9 w-full rounded-[var(--radius)] border border-input bg-background px-2 text-sm"
                  disabled={dis}
                  value={bankChoiceOf(d)}
                  onChange={(e) => change({ bank: e.target.value === "standard" ? null : (e.target.value as "euro" | "chf") })}
                >
                  {BANK_CHOICES.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
                </select>
              </Field>
            )}
            <Field label="Client name"><Input disabled={dis} value={d.client} onChange={(e) => change({ client: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Unit no."><Input disabled={dis} value={d.unit} placeholder="e.g. 4609 — also the driver's delivery address" onChange={(e) => change({ unit: e.target.value })} /></Field>
              <Field label="Building"><Input disabled={dis} value={d.building} onChange={(e) => change({ building: e.target.value })} /></Field>
            </div>
            <Field label="Project"><Input disabled={dis} value={d.project} onChange={(e) => change({ project: e.target.value })} /></Field>
            <Field label="Emirate — printed as the Buyer's address">
              <select className={sel} disabled={dis} value={emirateOf(d)} onChange={(e) => change({ emirate: e.target.value })}>
                {EMIRATES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Unit type">
                <select className={sel} disabled={dis} value={d.unitType} onChange={(e) => change({ unitType: e.target.value })}>
                  {!CONTRACT_UNIT_TYPES.includes(d.unitType) && <option value={d.unitType}>{d.unitType || "—"}</option>}
                  {CONTRACT_UNIT_TYPES.map((u) => <option key={u}>{u}</option>)}
                </select>
              </Field>
              <Field label="Use">
                <select className={sel} disabled={dis} value={d.useType} onChange={(e) => change({ useType: e.target.value })}>
                  {USE_TYPES.map((u) => <option key={u}>{u}</option>)}
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Effective date"><Input type="date" disabled={dis} value={d.date} onChange={(e) => change({ date: e.target.value })} /></Field>
              <Field label="Delivery (business days)"><Input disabled={dis} value={d.deliveryDays} onChange={(e) => change({ deliveryDays: e.target.value })} /></Field>
            </div>
          </Section>

          <Section title="Price & payments">
            <Field label={isDirect ? "Subtotal ex-VAT (AED)" : "Subtotal ex-VAT (AED) — locked to GM quote"}>
              <Input type="number" min={0} placeholder="Enter the price" readOnly={!isDirect} disabled={dis || !isDirect} value={d.subtotal || ""} onChange={(e) => change({ subtotal: Number(e.target.value) })} />
            </Field>
            <p className="text-xs text-muted-foreground">{d.vatCharged ? "VAT 5% charged · bank details included" : "VAT waived · bank details omitted"} — set by who signs, under Parties & property.</p>
            <div className="grid grid-cols-3 gap-2">
              <Field label="Deposit %"><Input type="number" min={0} max={100} disabled={dis} value={d.deposit}
                onChange={(e) => { const dep = Math.min(100, Math.max(0, Number(e.target.value) || 0)); change({ deposit: dep, delivery: Math.min(d.delivery, 100 - dep) }); }} /></Field>
              <Field label="Delivery %"><Input type="number" min={0} max={100 - m.dep} disabled={dis} value={d.delivery}
                onChange={(e) => change({ delivery: Math.min(100 - m.dep, Math.max(0, Number(e.target.value) || 0)) })} /></Field>
              {m.del > 0 && (
                <Field label="Middle instalment due">
                  <Input disabled={dis} value={d.deliveryWhen ?? ""} placeholder="on delivery"
                    onChange={(e) => change({ deliveryWhen: e.target.value })} />
                </Field>
              )}
              <Field label="Handover %"><Input readOnly disabled value={m.bal} aria-label="Handover percent (remainder)" /></Field>
            </div>
            <p className="text-xs text-muted-foreground tabular-nums">Total {aedWhole(m.total)} = {aedWhole(m.depA)} + {aedWhole(m.delA)} + {aedWhole(m.balA)}</p>
          </Section>

          <Section title="Goods (item table)">
            {d.itemsSyncedAt && <p className="text-xs text-muted-foreground">Item list taken from the FF&amp;E list when the contract was signed — {shortDate(d.itemsSyncedAt)}.</p>}
            {d.sections.map((s, i) => (
              <div key={s.id} className="space-y-2 rounded-[var(--radius)] border border-border p-2">
                <div className="flex items-center gap-1">
                  <Input disabled={dis} value={s.title} aria-label="Section name" onChange={(e) => setSec(i, { title: e.target.value })} />
                  <Button type="button" size="icon" variant="ghost" disabled={dis || i === 0} onClick={() => moveSec(i, -1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></Button>
                  <Button type="button" size="icon" variant="ghost" disabled={dis || i === d.sections.length - 1} onClick={() => moveSec(i, 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></Button>
                  <Button type="button" size="icon" variant="ghost" disabled={dis} aria-label="Delete section"
                    onClick={() => setConfirm({ title: `Delete "${s.title}"?`, body: `Removes the section and its ${s.items.length} item(s).`, run: () => change({ sections: d.sections.filter((_, j) => j !== i) }) })}><Trash2 className="h-4 w-4" /></Button>
                </div>
                {s.items.map((it, k) => (
                  <div key={it.id} className="flex items-center gap-1">
                    <Input disabled={dis} value={it.item} placeholder="Item" aria-label="Item"
                      onChange={(e) => setSec(i, { items: s.items.map((x, j) => (j === k ? { ...x, item: e.target.value } : x)) })} />
                    <Input disabled={dis} value={it.qty} className="w-16" aria-label="Qty"
                      onChange={(e) => setSec(i, { items: s.items.map((x, j) => (j === k ? { ...x, qty: e.target.value } : x)) })} />
                    <Button type="button" size="icon" variant="ghost" disabled={dis} aria-label="Delete item" onClick={() => setSec(i, { items: s.items.filter((_, j) => j !== k) })}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button type="button" size="sm" variant="ghost" disabled={dis} onClick={() => setSec(i, { items: [...s.items, newItem()] })}><Plus className="mr-1 h-3 w-3" /> Add item</Button>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" disabled={dis} onClick={() => change({ sections: [...d.sections, makeSection("New section", [{ item: "", qty: "1" }])] })}><Plus className="mr-1 h-3 w-3" /> Add section</Button>
              <select className={`${sel} w-auto`} disabled={dis} value="" aria-label="Add category"
                onChange={(e) => { const c = CATEGORIES.find((x) => x.title === e.target.value); if (c) change({ sections: [...d.sections, makeSection(c.title, c.items())] }); }}>
                <option value="">+ Add category…</option>
                {CATEGORIES.map((c) => <option key={c.title}>{c.title}</option>)}
              </select>
            </div>
            <Button type="button" size="sm" variant="ghost" disabled={dis}
              onClick={() => setConfirm({ title: `Reload standard list for ${d.unitType || "2 Bedroom"}?`, body: "This replaces the whole item table, including any edits.", run: () => change({ sections: templateFor(d.unitType) }) })}>
              <RotateCcw className="mr-1 h-3 w-3" /> Reload standard list for {d.unitType || "2 Bedroom"}
            </Button>
          </Section>

          <Section title="Clauses">
            <p className="text-xs text-muted-foreground">{"{deliveryDays}"} and {"{balancePct}"} are filled in when printed. Clause 3 is preceded by the generated price and payment sentences.</p>
            {d.clauses.map((c, i) => (
              <div key={c.id} className="space-y-1 rounded-[var(--radius)] border border-border p-2">
                <div className="flex items-center gap-1">
                  <span className="w-6 text-sm tabular-nums">{i + 2}.</span>
                  <Input disabled={dis} value={c.title} aria-label="Clause title" onChange={(e) => change({ clauses: d.clauses.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)) })} />
                  {!c.key && <Button type="button" size="icon" variant="ghost" disabled={dis} aria-label="Delete clause" onClick={() => change({ clauses: d.clauses.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4" /></Button>}
                </div>
                <Textarea disabled={dis} rows={4} value={c.body} aria-label="Clause text" onChange={(e) => change({ clauses: d.clauses.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)) })} />
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" disabled={dis} onClick={() => change({ clauses: [...d.clauses, newClause()] })}><Plus className="mr-1 h-3 w-3" /> Add clause</Button>
              <Button type="button" size="sm" variant="ghost" disabled={dis}
                onClick={() => setConfirm({ title: "Reset clauses to the standard wording?", body: "Every clause title and text returns to the standard; added clauses are removed.", run: () => change({ clauses: standardClauses() }) })}>
                <RotateCcw className="mr-1 h-3 w-3" /> Reset
              </Button>
            </div>
          </Section>
        </aside>

        <div className="overflow-x-auto rounded-[var(--radius)] bg-muted/20">
          <AgreementPages d={d} onReady={setPagesReady} />
        </div>
      </div>

      <Dialog open={signOpen} onOpenChange={setSignOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark signed · {lead.name}</DialogTitle>
            <DialogDescription>
              Signing creates the project, moves the lead to Won and hands its FF&E list to procurement. The designer gets four drawings due in 2 days; the coordinator gets the FF&E list and this handover date.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label htmlFor="sign-handover">Handover date (required)</Label>
            <Input id="sign-handover" type="date" value={handover} onChange={(e) => setHandover(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSignOpen(false)}>Cancel</Button>
            <Button onClick={doSign} disabled={sign.isPending}>{sign.isPending ? "Signing…" : "Mark signed"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirm?.title}</AlertDialogTitle>
            <AlertDialogDescription>{confirm?.body}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { confirm?.run(); setConfirm(null); }}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ContractDoc;
