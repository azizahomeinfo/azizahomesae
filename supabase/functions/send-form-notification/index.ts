import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// This function has no login (visitors call it), so nothing in the request may decide where the
// business email goes, and every value is escaped before it is put into the HTML.
const BUSINESS_EMAIL = "info@azizahomes.com";
const TABLES = {
  contact: "contact_messages",
  client_info: "client_submissions",
  intake: "intake_forms",
} as const;
type FormType = keyof typeof TABLES;

const MINUTE = 60_000;

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// deno-lint-ignore no-explicit-any
const clean = (v: unknown): any => {
  if (Array.isArray(v)) return v.slice(0, 30).map((x) => escapeHtml(String(x ?? "").slice(0, 200)));
  if (v === null || v === undefined) return undefined;
  return escapeHtml(String(v).slice(0, 2100));
};

const refuse = (error: string, status: number) =>
  new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });

// The key makes Resend send each email once per saved form, however often this function is called.
const sendOnce = async (key: string, mail: Record<string, unknown>): Promise<boolean> => {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from: "Aziza Home <onboarding@resend.dev>", ...mail }),
  });
  if (!r.ok) console.error(`Email ${key} refused:`, r.status, await r.text());
  return r.ok;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => null);
    const formType = body?.formType as FormType;
    const raw = body?.data;
    if (!Object.hasOwn(TABLES, formType ?? "") || !raw || typeof raw !== "object") {
      return refuse("Invalid request", 400);
    }
    const email = typeof raw.email === "string" ? raw.email.trim() : "";
    if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email) || email.length > 255) {
      return refuse("Invalid request", 400);
    }

    // Emails are only sent for a form that was really saved a moment ago (and once per
    // save, see sendOnce): without this anyone could use the function to send mail in Aziza's name.
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: saved, error: savedError } = await admin
      .from(TABLES[formType])
      .select("id, name, created_at")
      .eq("email", email)
      .gte("created_at", new Date(Date.now() - 5 * MINUTE).toISOString())
      // A visitor can set created_at, and a row dated ahead would otherwise always be the latest.
      .lte("created_at", new Date(Date.now() + MINUTE).toISOString())
      .order("created_at", { ascending: false })
      .limit(1);
    if (savedError) throw new Error(savedError.message);
    const latest = saved?.[0];
    if (!latest) return refuse("No matching form", 403);
    // One automatic reply an hour per address, so repeats cannot be used to flood someone's inbox.
    // Counted over all three forms and whatever the capitals; no answer means no reply.
    const pattern = email.replace(/[\\%_]/g, "\\$&");
    const recent = await Promise.all(Object.values(TABLES).map((t) =>
      admin.from(t).select("id", { count: "exact", head: true })
        .ilike("email", pattern)
        .gte("created_at", new Date(Date.now() - 60 * MINUTE).toISOString())
    ));
    const replyToClient = recent.every((x) => !x.error) &&
      recent.reduce((n, x) => n + (x.count ?? 0), 0) === 1;

    const data: Record<string, any> = Object.fromEntries(
      Object.entries(raw).slice(0, 40).map(([k, v]) => [k, clean(v)]),
    );
    // Subjects are plain text, not HTML, and must stay on one line.
    const plainName = String(latest.name).replace(/\s+/g, " ").slice(0, 100);
    data.name = escapeHtml(plainName);

    const savedAt = new Date(latest.created_at).toLocaleString("en-GB", { timeZone: "Asia/Dubai" }) + " (Dubai)";

    console.log(`Processing ${formType} form notification`);

    // The client emails hold nothing the visitor typed: the address may belong to someone else, and
    // free text would let a stranger write to them in Aziza's name.
    let notificationSubject = "";
    let notificationHtml = "";
    let clientSubject = "";
    let clientHtml = "";

    switch (formType) {
      case "contact":
        notificationSubject = `New Contact Form Submission from ${plainName}`;
        notificationHtml = `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
          <p><strong>Message:</strong></p>
          <p>${data.message}</p>
          <hr>
          <p><small>Submitted at: ${savedAt}</small></p>
        `;
        
        clientSubject = "Thank You for Contacting Aziza Home";
        clientHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2c3e50;">Thank You for Reaching Out!</h2>
            <p>Hello,</p>
            <p>We have received your message and appreciate you contacting Aziza Home.</p>
            <p><strong>One of our Business Development team members will contact you within 24-48 hours.</strong></p>
            <p>In the meantime, feel free to explore our portfolio and services on our website.</p>
            <p>If you have any urgent questions, you can reach us at:</p>
            <ul style="list-style: none; padding: 0;">
              <li>📧 Email: info@azizahomes.com</li>
              <li>📱 Phone: +971-55-977-9635</li>
              <li>💬 WhatsApp: <a href="https://wa.me/971559779635">Chat with us</a></li>
            </ul>
            <p>Best regards,<br><strong>The Aziza Home Team</strong></p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #888;">Aziza Home - Premium Furniture Packages in Dubai</p>
          </div>
        `;
        break;

      case "client_info":
        notificationSubject = `New Client Info Submission - ${plainName}`;
        notificationHtml = `
          <h2>New Client Information Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Purpose:</strong> ${data.purpose}</p>
          <hr>
          <p><small>Submitted at: ${savedAt}</small></p>
        `;
        
        clientSubject = "Your 2,000 AED Voucher - Aziza Home";
        clientHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2c3e50;">Welcome to Aziza Home! 🎉</h2>
            <p>Hello,</p>
            <p>Thank you for your interest in our furniture packages! We're excited to help you.</p>
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #d4af37;">🎁 Your 2,000 AED Discount Voucher</h3>
              <p>Details of your voucher will be shared with you via WhatsApp shortly.</p>
            </div>
            <p><strong>Our Business Development team will contact you within 24-48 hours</strong> to discuss your requirements and help you choose the perfect package.</p>
            <p>Contact us anytime:</p>
            <ul style="list-style: none; padding: 0;">
              <li>📧 Email: info@azizahomes.com</li>
              <li>📱 Phone: +971-55-977-9635</li>
              <li>💬 WhatsApp: <a href="https://wa.me/971559779635">Chat with us</a></li>
            </ul>
            <p>Best regards,<br><strong>The Aziza Home Team</strong></p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #888;">Aziza Home - Premium Furniture Packages in Dubai</p>
          </div>
        `;
        break;

      case "intake":
        notificationSubject = `New Design Project Inquiry from ${plainName}`;
        notificationHtml = `
          <h2>New Design Project Inquiry</h2>
          <h3>Contact Information</h3>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          
          <h3>Client Details</h3>
          <p><strong>Nationality:</strong> ${data.nationality || "Not provided"}</p>
          <p><strong>Residency:</strong> ${data.residency || "Not provided"}</p>
          
          <h3>Project Details</h3>
          <p><strong>Property Location:</strong> ${data.property_location}</p>
          <p><strong>Property Type:</strong> ${data.property_type}</p>
          <p><strong>Spaces to Furnish:</strong> ${data.spaces_to_furnish?.join(", ") || "Not specified"}</p>
          ${data.spaces_other ? `<p><strong>Other Spaces:</strong> ${data.spaces_other}</p>` : ""}
          <p><strong>Budget Range:</strong> ${data.budget_range || "Not provided"}</p>
          <p><strong>Move-in Date:</strong> ${data.move_in_date || "Not provided"}</p>
          
          <h3>Design Preferences</h3>
          <p><strong>Design Style:</strong> ${data.design_style?.join(", ") || "Not specified"}</p>
          ${data.style_other ? `<p><strong>Other Style:</strong> ${data.style_other}</p>` : ""}
          <p><strong>Color Palette:</strong> ${data.color_palette?.join(", ") || "Not specified"}</p>
          ${data.color_other ? `<p><strong>Other Colors:</strong> ${data.color_other}</p>` : ""}
          
          <h3>Additional Information</h3>
          <p>${data.additional_info || "None provided"}</p>
          
          <hr>
          <p><small>Submitted at: ${savedAt}</small></p>
        `;
        
        clientSubject = "Your Design Consultation Request - Aziza Home";
        clientHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2c3e50;">Thank You for Your Design Inquiry!</h2>
            <p>Hello,</p>
            <p>We're thrilled that you've chosen Aziza Home for your interior design project.</p>
            <p><strong>What happens next?</strong></p>
            <p>Our Business Development team will reach out to you within 24-48 hours to:</p>
            <ul>
              <li>✅ Discuss your project in detail</li>
              <li>✅ Schedule a consultation</li>
              <li>✅ Provide a customized proposal</li>
              <li>✅ Answer any questions you may have</li>
            </ul>
            <p>Need immediate assistance?</p>
            <ul style="list-style: none; padding: 0;">
              <li>📧 Email: info@azizahomes.com</li>
              <li>📱 Phone: +971-55-977-9635</li>
              <li>💬 WhatsApp: <a href="https://wa.me/971559779635">Chat with us</a></li>
            </ul>
            <p>We look forward to creating your dream space!</p>
            <p>Best regards,<br><strong>The Aziza Home Design Team</strong></p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #888;">Aziza Home - Premium Interior Design & Furniture Packages in Dubai</p>
          </div>
        `;
        break;

      default:
        throw new Error("Invalid form type");
    }

    const notified = await sendOnce(`${formType}-${latest.id}-business`, {
      to: [BUSINESS_EMAIL],
      reply_to: email,
      subject: notificationSubject,
      html: notificationHtml,
    });
    const replied = replyToClient && await sendOnce(`${formType}-${latest.id}-client`, {
      to: [email],
      subject: clientSubject,
      html: clientHtml,
    });

    return new Response(JSON.stringify({ notified, replied }), {
      status: notified ? 200 : 502,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-form-notification function:", error);
    return new Response(
      JSON.stringify({ error: "Could not send" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
