import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
import { Resend } from "https://esm.sh/resend@4.0.0";

/**
 * The morning follow-up email. One message per salesperson listing their own leads that need
 * chasing, and one summary to the GM — the same ws_lead_attention() the workspace shows, so the
 * email and the screen can never disagree.
 *
 * Called by pg_cron (ws-lead-digest) at 04:00 UTC = 08:00 Dubai. Public endpoint, so it refuses to
 * run twice in a day: lead_digest_runs holds one row per day and the insert is the lock.
 */

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const FROM = "Aziza Home <onboarding@resend.dev>";
const APP = "https://www.azizahomes.com/workspace";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

type Row = {
  lead_id: string; ref: string; lead_name: string; owner: string;
  reason: string; detail: string; due: string | null; days: number;
};

const LABEL: Record<string, string> = {
  follow_up: "Follow-up due",
  new_uncontacted: "New, not contacted",
  proposal_silent: "Proposal unanswered",
  no_next_step: "No next step",
  quiet: "Gone quiet",
};
const RANK: Record<string, number> = { follow_up: 0, new_uncontacted: 1, proposal_silent: 2, no_next_step: 3, quiet: 4 };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const listHtml = (rows: Row[]) => {
  const sorted = [...rows].sort((a, b) => (RANK[a.reason] ?? 9) - (RANK[b.reason] ?? 9) || b.days - a.days);
  return sorted
    .map((r) => `
      <tr>
        <td style="padding:6px 10px 6px 0;white-space:nowrap;color:#8a7f72;font-size:12px;">${esc(LABEL[r.reason] ?? r.reason)}</td>
        <td style="padding:6px 10px 6px 0;">
          <a href="${APP}/leads/${r.lead_id}" style="color:#4a3f35;text-decoration:underline;">${esc(r.lead_name)}</a>
          <span style="color:#a89d90;font-size:12px;"> ${esc(r.ref)}</span>
        </td>
        <td style="padding:6px 0;color:#6b6157;font-size:13px;">${esc(r.detail)}</td>
      </tr>`)
    .join("");
};

const wrap = (title: string, intro: string, body: string) => `
  <div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#4a3f35;max-width:640px;">
    <h2 style="font-weight:500;letter-spacing:.04em;text-transform:uppercase;font-size:16px;">${esc(title)}</h2>
    <p style="color:#6b6157;font-size:14px;">${esc(intro)}</p>
    <table style="border-collapse:collapse;width:100%;font-size:14px;">${body}</table>
    <p style="margin-top:20px;font-size:13px;">
      <a href="${APP}/leads?tab=attention" style="color:#4a3f35;">Open the list in the workspace</a>
    </p>
  </div>`;

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  const admin = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } },
  );

  try {
    const body = await req.json().catch(() => ({}));
    const force = body?.force === true;
    const day = new Date().toISOString().slice(0, 10);

    // One row per day is the lock: a public endpoint must not be able to send twice.
    if (!force) {
      const { error } = await admin.from("lead_digest_runs").insert({ day });
      if (error) {
        return new Response(JSON.stringify({ skipped: "already sent today", day }), {
          status: 200, headers: { ...cors, "Content-Type": "application/json" },
        });
      }
    }

    const { data: rows, error: rowErr } = await admin.rpc("ws_lead_attention");
    if (rowErr) throw new Error(rowErr.message);
    const all = (rows ?? []) as Row[];

    const { data: members, error: memErr } = await admin
      .from("workspace_members").select("user_id, full_name, email, role").eq("active", true);
    if (memErr) throw new Error(memErr.message);

    const byOwner = new Map<string, Row[]>();
    for (const r of all) byOwner.set(r.owner, [...(byOwner.get(r.owner) ?? []), r]);

    const sent: string[] = [];
    const failed: string[] = [];

    for (const m of members ?? []) {
      const mine = byOwner.get(m.user_id) ?? [];
      if (!mine.length || !m.email) continue;
      const overdue = mine.filter((r) => r.reason === "follow_up").length;
      try {
        await resend.emails.send({
          from: FROM,
          to: [m.email],
          subject: `${mine.length} lead${mine.length === 1 ? "" : "s"} need you today${overdue ? ` — ${overdue} follow-up${overdue === 1 ? "" : "s"} due` : ""}`,
          html: wrap(
            `Good morning${m.full_name ? `, ${m.full_name.split(" ")[0]}` : ""}`,
            "These are yours today, worst first.",
            listHtml(mine),
          ),
        });
        sent.push(m.email);
      } catch (e) {
        failed.push(`${m.email}: ${e instanceof Error ? e.message : "send failed"}`);
      }
    }

    // The GM gets the shape of it, not every line.
    const gms = (members ?? []).filter((m) => m.role === "gm" && m.email);
    if (gms.length && all.length) {
      const perPerson = (members ?? [])
        .filter((m) => (byOwner.get(m.user_id) ?? []).length)
        .map((m) => {
          const mine = byOwner.get(m.user_id) ?? [];
          const od = mine.filter((r) => r.reason === "follow_up").length;
          return `<tr><td style="padding:6px 10px 6px 0;">${esc(m.full_name ?? "—")}</td>
            <td style="padding:6px 10px 6px 0;">${mine.length} to chase</td>
            <td style="padding:6px 0;color:${od ? "#b4443c" : "#6b6157"};">${od} follow-up${od === 1 ? "" : "s"} overdue or due</td></tr>`;
        })
        .join("");
      for (const g of gms) {
        try {
          await resend.emails.send({
            from: FROM,
            to: [g.email as string],
            subject: `Pipeline this morning — ${all.length} leads need chasing`,
            html: wrap("Pipeline this morning", "Where the team stands today.", perPerson),
          });
          sent.push(g.email as string);
        } catch (e) {
          failed.push(`${g.email}: ${e instanceof Error ? e.message : "send failed"}`);
        }
      }
    }

    await admin.from("lead_digest_runs").upsert({
      day, sent_at: new Date().toISOString(), emails: sent.length,
      detail: failed.length ? `failed: ${failed.join("; ")}` : null,
    });

    return new Response(JSON.stringify({ day, leads: all.length, sent: sent.length, failed }), {
      status: 200, headers: { ...cors, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("lead-digest", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "failed" }), {
      status: 500, headers: { ...cors, "Content-Type": "application/json" },
    });
  }
});
