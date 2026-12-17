import { type CSSProperties, useState, type ReactNode } from "react";
import logo from "@/assets/aziza-logo.png";
import { shortDate } from "./format";
import {
  investEyebrow, layoutSheets, money, priceLines,
  type DocImage, type ItemGroup, type ProposalDocument, type Sheet,
} from "./proposalModel";

/**
 * The client document. Every page is a fixed 794 × 1123 px box (A4 at 96 dpi).
 * Colours are the document's own palette — it is printed and shared, so it does
 * not follow the workspace theme.
 */
export const PAGE_W = 794;
export const PAGE_H = 1123;
export const PREVIEW_SCALE = 0.72;

export const PROPOSAL_CSS = `
/* The client document paints its own palette and must never be repainted by the viewer's machine.
   Without these, Chrome's auto dark mode and Windows high-contrast invert the cream page to near
   black — the cover reads as a black rectangle (Stella, 2026-11-16). color-scheme opts out of the
   algorithmic dark pass; forced-color-adjust keeps the palette under forced colours; the print
   variants keep both true on paper. None of them change how it looks on a normal screen. */
.ppd, .ppd * { color-scheme: only light; forced-color-adjust: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.ppd { --pp-bg: hsl(38 65% 98%); --pp-ink: hsl(30 15% 15%); --pp-olive: hsl(68 16% 22%);
  --pp-muted: hsl(30 12% 30%); --pp-label: hsl(30 12% 35%); --pp-line: hsl(32 18% 58% / 0.45); --pp-line-soft: hsl(32 18% 58% / 0.3);
  --pp-line-strong: hsl(32 18% 58% / 0.6); --pp-field: hsl(32 30% 95%); --pp-card: hsl(0 0% 100%); }
.ppd-field { background: var(--pp-field); }
.ppd-page { position: relative; overflow: hidden; width: ${PAGE_W}px; height: ${PAGE_H}px; background: var(--pp-bg); color: var(--pp-ink);
  font-family: 'Montserrat', sans-serif; box-sizing: border-box; display: flex; flex-direction: column; }
.ppd-page * { box-sizing: border-box; }
.ppd-serif { font-family: 'Cormorant Garamond', serif; font-weight: 600; text-transform: uppercase; margin: 0; }
.ppd-eyebrow { font-size: 11.5px; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--pp-olive); margin: 0 0 12px; flex-shrink: 0; }
.ppd-foot { position: absolute; left: 56px; right: 56px; bottom: 28px; display: flex; justify-content: space-between;
  font-size: 9px; font-weight: 500; letter-spacing: 0.26em; text-transform: uppercase; color: var(--pp-label); }
.ppd-note { position: absolute; left: 56px; right: 56px; bottom: 50px; font-size: 9.5px; line-height: 1.5; font-style: italic; text-align: center; color: var(--pp-label); margin: 0; }
.ppd-img { width: 100%; height: 100%; object-fit: contain; display: block; }
.ppd-grow { flex: 1 1 auto; min-height: 0; }
.ppd-colgrid { display: grid; column-gap: 0; align-items: stretch; }
.ppd-col { min-width: 0; padding: 0 14px; border-left: 1px solid var(--pp-line-soft); }
.ppd-col:first-child { padding-left: 0; border-left: none; }
.ppd-col:last-child { padding-right: 0; }
.ppd-group { break-inside: avoid; page-break-inside: avoid; margin-bottom: 14px; }
.ppd-group h4 { font-size: calc(10px * var(--pp-item-scale, 1)); font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: var(--pp-olive);
  margin: 0 0 4px; padding-bottom: 5px; border-bottom: 1px solid var(--pp-line); }
/* --pp-item-scale is the sales-chosen item-list type size (ITEM_FONTS); 1 = the measured default. */
.ppd-row { display: flex; justify-content: space-between; gap: 8px; font-size: calc(11px * var(--pp-item-scale, 1)); line-height: 1.3; padding: 3px 0; }
/* Measured in Chrome against a 710px column: normal holds ~104 weight, dense ~116. */
.ppd-dense .ppd-row { font-size: calc(10.5px * var(--pp-item-scale, 1)); line-height: 1.22; padding: 2px 0; }
.ppd-dense .ppd-group { margin-bottom: 10px; }
.ppd-dense .ppd-group h4 { margin: 0 0 3px; padding-bottom: 4px; }
.ppd-dense .ppd-col { padding: 0 11px; }
.ppd-row b { font-weight: 600; }
.ppd-card { background: var(--pp-card); border: 1px solid var(--pp-line); padding: 24px 26px; }
.ppd-line { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; padding: 5px 0; color: var(--pp-muted); }
.ppd-line span:last-child { white-space: nowrap; }
.ppd-table .r { white-space: nowrap; }
.ppd-line.total { font-size: 14px; font-weight: 600; color: var(--pp-ink); border-top: 1px solid var(--pp-line-strong); margin-top: 6px; padding-top: 10px; }
.ppd-table { display: grid; grid-template-columns: 1.6fr repeat(4, 1fr); column-gap: 12px; }
/* The package table shares the item-list page, so it takes the same type size (--pp-item-scale).
   It is the only user of .ppd-table, and the standalone investment page uses cards, so nothing else
   moves. Its growth costs the page about one weight unit, well inside the 4-7% headroom the caps
   already leave (Veronica, 2026-11-06: "same size as the item list"). */
.ppd-table > div { padding: 8px 0; border-bottom: 1px solid var(--pp-line-soft); font-size: calc(11px * var(--pp-item-scale, 1)); }
.ppd-table .th { font-size: calc(9px * var(--pp-item-scale, 1)); letter-spacing: 0.18em; text-transform: uppercase; color: var(--pp-olive); font-weight: 600; }
.ppd-table .r { text-align: right; }
@media print {
  @page { size: 210mm 297mm; margin: 0; }
  html, body { background: #fff !important; height: auto !important; min-height: 0 !important; }
  body * { visibility: hidden !important; }
  [data-print-root], [data-print-root] * { visibility: visible !important; }
  /* Invisible is not enough: the editor and the rest of the workspace still took up height and came
     out as blank pages after the document. Everything that neither holds nor is the document is
     removed from layout, and the document's ancestors stop adding padding, gaps or min-heights. */
  body *:not([data-print-root]):not([data-print-root] *):not(:has([data-print-root])) { display: none !important; }
  body *:has([data-print-root]) { display: block !important; position: static !important; padding: 0 !important; margin: 0 !important;
    min-height: 0 !important; height: auto !important; overflow: visible !important; border: 0 !important; box-shadow: none !important;
    transform: none !important; gap: 0 !important; background: none !important; }
  [data-print-root] { position: static !important; padding: 0 !important; margin: 0 !important;
    gap: 0 !important; background: none !important; overflow: visible !important; width: ${PAGE_W}px !important; display: block !important; }
  /* One sheet per page, cut to exactly A4: the 1123px page is half a pixel taller than 297mm, which
     otherwise drifts down the document and can push a last sliver onto an extra page. */
  [data-print-slot] { width: auto !important; height: 297mm !important; overflow: hidden !important; margin: 0 !important; box-shadow: none !important;
    break-after: page; page-break-after: always; break-inside: avoid; }
  [data-print-slot]:last-child { break-after: auto; page-break-after: auto; }
  [data-print-scale] { transform: none !important; }
  .ppd-page { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}`;

type Url = (p: string | null | undefined) => string | undefined;

const Foot = ({ client, n }: { client: string; n: number }) => (
  <div className="ppd-foot"><span>Aziza Home · Proposal for {client}</span><span>{String(n).padStart(2, "0")}</span></div>
);

const Cover = ({ doc, url }: { doc: ProposalDocument; url: Url }) => {
  const c = doc.cover;
  // A signed storage URL lives an hour; a cover printed from a tab left open longer used to fail
  // silently. Fall back to the plain page rather than a half-painted one.
  const [heroFailed, setHeroFailed] = useState(false);
  const hero = url(c.hero ?? doc.moodBoard[0]?.path);
  const meta: [string, string][] = [
    ["Location", c.location || "—"], ["Date", c.date ? shortDate(c.date) : "—"], ["Validity", c.validity || "—"], ["Scope", c.scope || "—"],
  ];
  return (
    <div className="ppd-page">
      {/* The cover is deliberately full-bleed and cropped at the client's request. */}
      {hero && !heroFailed && <img src={hero} alt="" onError={() => setHeroFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
        /* Horizontal anchor is per cover (MOOD_HERO_X crops past a mood board's printed room name); vertical stays at 42%. */
        objectPosition: `${Math.round((c.heroX ?? 0.5) * 100)}% 42%` }} />}
      {/* The fade starts at 56%, not 30%: the picture should fill the cover and stop just above the
          title block. Earlier the photograph was washed out from a third of the way down. */}
      {/* THE FADE NEVER COVERS THE PICTURE. It used to be one gradient over the whole cover, with its
          first stops transparent — and a renderer that interpolates a transparent stop without
          premultiplying fades it through opaque BLACK, printing the top of the cover as a black
          rectangle while the photograph underneath was perfectly fine. Naming the colour instead of
          `transparent` fixed that for Chrome (2026-11-23) but Stella's cover came back black on
          2026-11-30, so the structure is the fix now rather than the syntax: nothing is painted over
          the top 56% at all, so no renderer can blacken it. The fade lives in its own 24% band and the
          rest is a solid block with no alpha anywhere. Legacy hsla() for the widest renderer support. */}
      {hero && !heroFailed && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: "56%", height: "24%",
            background: "linear-gradient(to bottom, hsla(38, 65%, 98%, 0) 0%, hsla(38, 65%, 98%, 0.88) 67%, hsla(38, 65%, 98%, 1) 100%)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "80%", bottom: 0, background: "hsl(38, 65%, 98%)" }} />
        </>
      )}
      <img src={logo} alt="Aziza Home" style={{ position: "absolute", top: 62, left: 70, width: 147, height: 147, objectFit: "contain" }} />
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 58 }}>
        <p className="ppd-eyebrow">Interior design proposal</p>
        <h1 className="ppd-serif" style={{ fontSize: 64, lineHeight: 1.02, letterSpacing: "0.02em" }}>Proposal for<br />{c.client}</h1>
        {c.intro && <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: 600, margin: "22px 0 0", color: "var(--pp-muted)" }}>{c.intro}</p>}
        <div style={{ marginTop: 40, paddingTop: 22, borderTop: "1px solid var(--pp-line)", display: "grid", gridTemplateColumns: "1.65fr 0.9fr 0.9fr 1.2fr", gap: 18 }}>
          {meta.map(([k, v]) => (
            <div key={k}>
              <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--pp-label)", margin: "0 0 6px" }}>{k}</p>
              <p style={{ fontSize: 13, fontWeight: 500, margin: 0 }}>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FloorPage = ({ doc, url, n }: { doc: ProposalDocument; url: Url; n: number }) => {
  const f = doc.floorPlan;
  const src = f.path && !f.path.toLowerCase().endsWith(".pdf") ? url(f.path) : undefined;
  return (
    <div className="ppd-page" style={{ padding: "56px 56px 80px" }}>
      <p className="ppd-eyebrow">The apartment</p>
      <h2 className="ppd-serif" style={{ fontSize: 44, letterSpacing: "0.04em", lineHeight: 1.05 }}>Floor plan</h2>
      {f.text && <p style={{ fontSize: 13, lineHeight: 1.75, whiteSpace: "pre-line", margin: "14px 0 0", color: "var(--pp-muted)" }}>{f.text}</p>}
      <div className="ppd-grow" style={{ marginTop: 24, background: "var(--pp-card)", border: "1px solid var(--pp-line)", padding: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {src ? <img src={src} alt="Floor plan" style={{ display: "block", maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", minHeight: 0, minWidth: 0 }} /> : (
          <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--pp-label)", margin: 0 }}>Floor plan to be added by the designer</p>
        )}
      </div>
      <Foot client={doc.cover.client} n={n} />
    </div>
  );
};

/*
 * Page 794 × 1123 with 56 px side padding gives 682 px of media width. The media grid flexes into
 * the exact height left after the clamped heading and description. An 88 px bottom inset leaves a
 * safety gap above a two-line availability note.
 */
export const AREA_FRAME_W = PAGE_W - 112;
export const AREA_MEDIA_GAP = 14;

/** Description clamp limits per image count, and a rough overflow estimate for the editor's warning.
 *  Chars per line ≈ frame width 682 / (13 px font × ~0.5 avg glyph width) ≈ 105. */
export const DESC_CLAMP = { one: 8, two: 2 } as const;
const DESC_CHARS_PER_LINE = 105;
export const descClampLines = (images: number) => (images > 1 ? DESC_CLAMP.two : DESC_CLAMP.one);
/** Estimated characters beyond the clamp (0 when it fits). Rough by design — the warning only needs to be close. */
export const descOverflowChars = (desc: string, images: number) =>
  Math.max(0, desc.length - descClampLines(images) * DESC_CHARS_PER_LINE);

const clamp = (lines: number) => ({ display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical" as const, overflow: "hidden" });

/** Every area image is shown whole: the picture is sized by max-width/max-height against an explicit pixel slot, so its box is exactly the picture's shape and it cannot overflow or be cropped. */
const FramedImage = ({ src, alt, onRatio }: { src: string | null; alt: string; onRatio?: (r: number) => void }) => {
  const [failed, setFailed] = useState(false);
  const slot = { width: "100%", flex: "1 1 auto", minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center" } as const;
  if (!src || failed) return (
    <div className="ppd-field" style={slot}>
      <span style={{ fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--pp-label)" }}>{alt}</span>
    </div>
  );
  return (
    <div style={slot}>
      <img src={src} alt={alt} onError={() => setFailed(true)}
        onLoad={(e) => { const i = e.currentTarget; if (i.naturalHeight) onRatio?.(i.naturalWidth / i.naturalHeight); }}
        style={{ display: "block", maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectPosition: "center" }} />
    </div>
  );
};

/** Grid shape for a page holding `count` pictures; row heights come from the page's remaining space. */
export const areaGrid = (count: number) => {
  const columns = count >= 4 ? 2 : 1;
  const rows = Math.max(1, Math.ceil(count / columns));
  const w = Math.floor((AREA_FRAME_W - AREA_MEDIA_GAP * (columns - 1)) / columns);
  return { columns, rows, w };
};

const AreaPage = ({ s, doc, url, n }: { s: Extract<Sheet, { kind: "area" }>; doc: ProposalDocument; url: Url; n: number }) => {
  const multi = s.images.length > 1;
  /**
   * Two pictures stacked is right for two landscapes, and wrong for anything portrait: a tall render
   * in a wide, half-height slot shrinks to a stamp with empty margins either side. The document does
   * not record each picture's shape, so we learn it when the browser loads it and put a pair side by
   * side as soon as one of them is portrait (Veronica, 2026-11-06: "lay out all the pics in a better
   * way" — Karl's rooms each pair a portrait with a landscape).
   */
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const noteRatio = (path: string, r: number) =>
    setRatios((prev) => (Math.abs((prev[path] ?? 0) - r) < 0.01 ? prev : { ...prev, [path]: r }));
  // Stored shape first (DocImage.w/h), measured shape as the fallback for older documents.
  const portrait = (i: DocImage) => (i.w && i.h ? i.w < i.h : (ratios[i.path] ?? 99) < 0.95);
  const { columns, rows, w } = s.images.length === 2 && s.images.every(portrait)
    ? { columns: 2, rows: 1, w: Math.floor((AREA_FRAME_W - AREA_MEDIA_GAP) / 2) }
    : areaGrid(s.images.length);
  return (
    <div className="ppd-page" style={{ padding: "52px 56px 88px" }}>
      <p className="ppd-eyebrow">{s.eyebrow}</p>
      {/* flexShrink 0: these are flex items beside the picture grid, and without it the grid's demand for
          height squeezed the paragraph below its own text — the clamp's overflow then sliced the last line
          in half, which is what reached the client (Veronica, 2026-11-05, three renders on one page).
          Measured: the box fell to 32.6px against 44.2px of text. The pictures give way instead. */}
      <h2 className="ppd-serif" style={{ flexShrink: 0, fontSize: 40, letterSpacing: "0.04em", lineHeight: 1.05, ...clamp(multi ? 1 : 2) }}>{s.title}</h2>
      {s.desc && <p style={{ flexShrink: 0, fontSize: 13, lineHeight: 1.7, margin: "12px 0 0", color: "var(--pp-muted)", ...clamp(descClampLines(s.images.length)) }}>{s.desc}</p>}
      <div className="ppd-grow" style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: multi ? 12 : 22 }}>
        <div style={{ width: "100%", height: "100%", display: "grid", gridTemplateColumns: `repeat(${columns}, ${w}px)`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`, gap: AREA_MEDIA_GAP }}>
        {s.images.map((img: DocImage) => (
          <div key={img.path} style={{ minHeight: 0, display: "flex", flexDirection: "column" }}>
            {/* Captions are deliberately not printed because the room name is already in the artwork. */}
            <FramedImage src={url(img.path) || null} alt={img.caption ?? s.title} onRatio={(r) => noteRatio(img.path, r)} />
          </div>
        ))}
        </div>
      </div>
      {doc.imagesNote?.trim() && <p className="ppd-note">{doc.imagesNote.trim()}</p>}
      <Foot client={doc.cover.client} n={n} />
    </div>
  );
};

const InvestTable = ({ doc }: { doc: ProposalDocument }) => {
  const inv = doc.investment;
  return (
    <div style={{ marginTop: 18 }}>
      <p className="ppd-eyebrow" style={{ marginBottom: 6 }}>Your investment · {investEyebrow(inv.options.length, doc.pkg?.units)}</p>
      <div className="ppd-table">
        <div className="th">Package</div><div className="th r">VAT {inv.vat}%</div><div className="th r">Total incl. VAT</div>
        <div className="th r">On signing {inv.down}%</div><div className="th r">On handover {100 - inv.down}%</div>
        {inv.options.map((o, i) => {
          const p = priceLines(Number(o.amount) || 0, inv.vat, inv.down);
          return [
            <div key={`l${i}`}><div style={{ fontWeight: 600 }}>{o.label}</div><div style={{ fontSize: "calc(10px * var(--pp-item-scale, 1))", color: "var(--pp-muted)" }}>{money(p.base)} excl. VAT</div></div>,
            <div key={`v${i}`} className="r">{money(p.vat)}</div>,
            <div key={`t${i}`} className="r" style={{ fontWeight: 600 }}>{money(p.total)}</div>,
            <div key={`d${i}`} className="r">{money(p.down)}</div>,
            <div key={`b${i}`} className="r">{money(p.balance)}</div>,
          ];
        })}
      </div>
      {inv.terms && <p style={{ fontSize: "calc(10px * var(--pp-item-scale, 1))", lineHeight: 1.6, color: "var(--pp-muted)", margin: "10px 0 0" }}>{inv.terms}</p>}
    </div>
  );
};

/**
 * Item-list columns are laid out here, not by CSS multi-column: Safari's print engine re-flows
 * `column-count` + `column-fill: balance` differently from the screen (groups split or pushed off the
 * page), so the PDF did not match the preview. Explicit columns print exactly as they are shown.
 * Heights are estimated in row units from text length; a group that does not fit is split with a
 * "continued" heading, never leaving a heading with fewer than two rows under it.
 */
type ColGroup = { room: string; cont: boolean; items: ItemGroup["items"]; note?: string | null };
export const splitColumns = (groups: ItemGroup[], cols: number): ColGroup[][] => {
  const itemChars = cols >= 4 ? 21 : 29;   // characters per line of an item name at that column width
  const headChars = cols >= 4 ? 15 : 21;   // headings are letter-spaced capitals
  const rowCost = (it: ItemGroup["items"][number]) => Math.max(1, Math.ceil(it.item.length / itemChars));
  const headCost = (room: string, cont: boolean) => 1.1 + 0.6 * Math.ceil((room.length + (cont ? 12 : 0)) / headChars);
  // A note prints smaller than a row but still takes height; charge it to the column that carries it,
  // or the group below is pushed off the sheet.
  const noteCost = (note: string | null | undefined, cont: boolean) =>
    !note?.trim() || cont ? 0 : 0.5 + 0.85 * Math.ceil(note.trim().length / (itemChars + 6));
  const total = groups.reduce((n, g) => n + headCost(g.room, false) + noteCost(g.note, false)
    + g.items.reduce((m, it) => m + rowCost(it), 0), 0);
  const target = total / cols;
  const out: ColGroup[][] = [[]];
  let used = 0;
  for (const g of groups) {
    let rest = g.items;
    let cont = false;
    while (rest.length) {
      const last = out.length === cols;
      const head = headCost(g.room, cont) + noteCost(g.note, cont);
      let take = 0, h = head;
      if (last) take = rest.length;
      else while (take < rest.length && used + h + rowCost(rest[take]) <= target + 0.75) { h += rowCost(rest[take]); take++; }
      // A short group moves to the next column whole; a long one only splits with at least three rows
      // on this side. Otherwise the group (or its continuation) starts the next column.
      const splitOk = take >= 3 && rest.length > 8;
      if (!last && take < rest.length && !splitOk && out[out.length - 1].length > 0) { out.push([]); used = 0; continue; }
      if (!last && take === 0) take = Math.min(rest.length, 3);
      // Never strand fewer than three rows at the top of the next column.
      while (!last && take < rest.length && rest.length - take < 3 && take > 3) take--;
      out[out.length - 1].push({ room: g.room, cont, items: rest.slice(0, take), note: cont ? null : g.note });
      used += head + rest.slice(0, take).reduce((m, it) => m + rowCost(it), 0);
      rest = rest.slice(take);
      cont = true;
      if (rest.length && !last) { out.push([]); used = 0; }
    }
  }
  while (out.length < cols) out.push([]);
  return out;
};

const ItemsPage = ({ s, doc, n }: { s: Extract<Sheet, { kind: "items" }>; doc: ProposalDocument; n: number }) => (
  <div className={`ppd-page${s.dense ? " ppd-dense" : ""}`}
       style={{ padding: "56px 56px 84px", ["--pp-item-scale" as string]: s.scale } as CSSProperties}>
    <div style={{ paddingBottom: 18, borderBottom: "1px solid var(--pp-line)", marginBottom: 22 }}>
      <p className="ppd-eyebrow">Everything included</p>
      <h2 className="ppd-serif" style={{ fontSize: 36, letterSpacing: "0.04em", lineHeight: 1.05 }}>{s.title}</h2>
    </div>
    {/* Heavier than the rows beneath it on purpose: this is the line the client must not skim past.
        Its height is reserved by ITEMS_NOTE_WEIGHT so it cannot push rows off the sheet. */}
    {s.note && s.notePos !== "bottom" && (
      <p style={{ margin: "-6px 0 18px", fontSize: 11.5, lineHeight: 1.5, fontWeight: 700, color: "var(--pp-ink)" }}>{s.note}</p>
    )}
    <div className="ppd-colgrid" style={{ flex: "1 1 auto", minHeight: 0, gridTemplateColumns: `repeat(${s.withInvest ? 4 : 3}, minmax(0, 1fr))` }}>
      {splitColumns(s.groups, s.withInvest ? 4 : 3).map((col, c) => (
        <div key={c} className="ppd-col">
          {col.map((g, k) => (
            <div key={`${g.room}-${k}`} className="ppd-group">
              <h4>{g.room}{g.cont ? " · continued" : ""}</h4>
              {/* A note about THIS section, under its heading — the client reads it where it applies. */}
              {g.note?.trim() && (
                <p style={{ margin: "-1px 0 5px", fontSize: "calc(9.6px * var(--pp-item-scale, 1))",
                            lineHeight: 1.35, fontStyle: "italic", color: "var(--pp-muted)" }}>{g.note.trim()}</p>
              )}
              {g.items.map((it, j) => <div key={j} className="ppd-row"><span>{it.item}</span><b>{it.qty}</b></div>)}
            </div>
          ))}
        </div>
      ))}
    </div>
    {/* A note ABOUT the list sits under it, above the price block — the client reads the rows, then the
        caveat. Same weight as the top variant: ITEMS_NOTE_WEIGHT already reserved its height. */}
    {s.note && s.notePos === "bottom" && (
      <p style={{ margin: "16px 0 0", paddingTop: 12, borderTop: "1px solid var(--pp-line)", fontSize: 11.5, lineHeight: 1.5, fontWeight: 700, color: "var(--pp-ink)" }}>{s.note}</p>
    )}
    {s.withInvest && <InvestTable doc={doc} />}
    <Foot client={doc.cover.client} n={n} />
  </div>
);

const InvestPage = ({ doc, n }: { doc: ProposalDocument; n: number }) => {
  const inv = doc.investment;
  return (
    <div className="ppd-page" style={{ padding: "48px 56px 80px" }}>
      <p className="ppd-eyebrow">{investEyebrow(inv.options.length, doc.pkg?.units)}</p>
      <h2 className="ppd-serif" style={{ fontSize: 40, letterSpacing: "0.04em", lineHeight: 1.05 }}>Your investment</h2>
      <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: inv.options.length > 1 ? "1fr 1fr" : "1fr", gap: 18 }}>
        {inv.options.map((o, i) => {
          const p = priceLines(Number(o.amount) || 0, inv.vat, inv.down);
          return (
            <div key={i} className="ppd-card">
              <p style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--pp-olive)", fontWeight: 600, margin: "0 0 12px" }}>{o.label}</p>
              <div className="ppd-line"><span>{o.desc || "Package"}</span><span>{money(p.base)}</span></div>
              <div className="ppd-line"><span>VAT ({inv.vat}%)</span><span>{money(p.vat)}</span></div>
              <div className="ppd-line total"><span>Total incl. VAT</span><span>{money(p.total)}</span></div>
              <div className="ppd-line"><span>Downpayment on signing ({inv.down}%)</span><span>{money(p.down)}</span></div>
              <div className="ppd-line"><span>Balance on handover ({100 - inv.down}%)</span><span>{money(p.balance)}</span></div>
            </div>
          );
        })}
      </div>
      {inv.terms && <p style={{ marginTop: "auto", fontSize: 11, lineHeight: 1.7, color: "var(--pp-muted)" }}>{inv.terms}</p>}
      <Foot client={doc.cover.client} n={n} />
    </div>
  );
};

const renderSheet = (s: Sheet, doc: ProposalDocument, url: Url, n: number) => {
  switch (s.kind) {
    case "cover": return <Cover doc={doc} url={url} />;
    case "floor": return <FloorPage doc={doc} url={url} n={n} />;
    case "area": return <AreaPage s={s} doc={doc} url={url} n={n} />;
    case "items": return <ItemsPage s={s} doc={doc} n={n} />;
    case "invest": return <InvestPage doc={doc} n={n} />;
  }
};

/** Pages stacked in the grey field, scaled for preview; print shows them 1:1, one per A4 sheet. */
/** The proposal's sheets as page nodes, numbered from 1. */
export const proposalSheetNodes = (doc: ProposalDocument, url: Url, skip?: (s: Sheet) => boolean): ReactNode[] =>
  layoutSheets(doc).sheets.filter((s) => !skip?.(s)).map((s, i) => renderSheet(s, doc, url, i + 1));

/** `after`: more full 794×1123 pages printed in the same run (the agreement, in the combined document). */
export const ProposalPages = ({ doc, url, scale = PREVIEW_SCALE, after = [], skip }: { doc: ProposalDocument; url: Url; scale?: number; after?: ReactNode[]; skip?: (s: Sheet) => boolean }) =>
  <PageStack pages={[...proposalSheetNodes(doc, url, skip), ...after]} scale={scale} />;

/** Any list of 794×1123 page nodes, stacked for preview and printed one per A4 sheet. */
export const PageStack = ({ pages: all, scale = PREVIEW_SCALE }: { pages: ReactNode[]; scale?: number }) => {
  return (
    <div className="ppd ppd-field flex flex-col items-center gap-6 p-6" data-print-root>
      {all.map((page, i) => (
        <div key={i} data-print-slot style={{ width: PAGE_W * scale, height: PAGE_H * scale, flex: "none", boxShadow: "0 1px 6px hsl(30 15% 15% / 0.12)" }}>
          <div data-print-scale style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: PAGE_W, height: PAGE_H }}>
            {page}
          </div>
        </div>
      ))}
    </div>
  );
};
