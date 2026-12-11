import { NextResponse } from "next/server";

const DEFAULT_WEB3FORMS_KEY = "2560a11b-0545-405b-8d7a-5f9ed088c434";
const TARGET_EMAIL = "zeal.aspiration.partner@gmail.com";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildStructuredFields(fields) {
  const isPartner = Boolean(fields.property_name || fields.page === "partnerships");
  const topic = fields.category || fields.service || (isPartner ? "Business Partnership Application" : "General Inquiry");
  const senderName = fields.name || fields.contact_name || "Website Visitor";
  const email = fields.email || "";

  const ordered = {};
  if (isPartner) {
    ordered["Inquiry Type"] = "Business Partnership Application";
    if (fields.property_name) ordered["Property / Company"] = fields.property_name;
    if (fields.property_type) ordered["Property Type"] = fields.property_type;
    if (fields.location) ordered["Location"] = fields.location;
    if (fields.number_of_rooms) ordered["Number of Rooms"] = fields.number_of_rooms;
    if (fields.room_types) ordered["Room Types"] = fields.room_types;
    if (fields.rate_range) ordered["Nightly Rate Range"] = fields.rate_range;
    if (fields.preferred_model) ordered["Preferred Model"] = fields.preferred_model;
    if (fields.contact_name) ordered["Contact Person"] = fields.contact_name;
    ordered["Email Address"] = email;
    if (fields.phone) ordered["Phone / LINE / WhatsApp"] = fields.phone;
    if (fields.message) ordered["Additional Notes"] = fields.message;
  } else {
    ordered["Inquiry Topic"] = topic;
    ordered["Client Name / Company"] = senderName;
    ordered["Email Address"] = email;
    if (fields.phone) ordered["Phone / WhatsApp"] = fields.phone;
    ordered["Message"] = fields.message || "";
  }

  const subject = `[ZAP Inquiry] ${topic} — ${senderName}`;
  return { ordered, subject, topic, senderName, email };
}

function buildBrandedHtml({ ordered, subject, senderName, email }) {
  const rows = Object.entries(ordered)
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #f3e4e6;width:34%;font-size:13px;font-weight:700;color:#7f1d1d;vertical-align:top;background:#fffafa;">${escapeHtml(label)}</td>
          <td style="padding:12px 16px;border-bottom:1px solid #f3e4e6;font-size:14px;color:#1f2937;line-height:1.6;white-space:pre-wrap;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  return `<!doctype html>
<html>
<body style="margin:0;padding:24px 12px;background:#f7f5f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans JP',Arial,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #f2d5da;box-shadow:0 8px 24px rgba(127,29,29,0.06);">
    <tr>
      <td style="background:#c8102e;padding:20px 28px;color:#ffffff;">
        <div style="font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;opacity:0.9;">ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.35;font-weight:800;color:#ffffff;">New Website Inquiry</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #f3e4e6;border-radius:10px;overflow:hidden;border-collapse:separate;">
          ${rows}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:4px 28px 24px;">
        <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent("Re: " + subject)}" style="display:inline-block;background:#c8102e;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:999px;">Reply to ${escapeHtml(senderName)} →</a>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Receives contact / partner-application forms and delivers cleanly formatted inquiries to zeal.aspiration.partner@gmail.com.
export async function POST(req) {
  let data;
  try {
    const contentType = req.headers.get("content-type") || "";
    const raw = await req.text();
    data = contentType.includes("application/x-www-form-urlencoded")
      ? Object.fromEntries(new URLSearchParams(raw))
      : JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  if (!data || typeof data !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (data.botcheck) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const fields = {};
  for (const [k, v] of Object.entries(data).slice(0, 30)) {
    if (k === "access_key" || k === "botcheck" || k === "from_name" || k === "subject") continue;
    if (typeof v === "string") fields[k.slice(0, 60)] = v.trim().slice(0, 5000);
  }
  const email = fields.email || "";
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "invalid email" }, { status: 400 });

  const built = buildStructuredFields(fields);
  const resendKey = process.env.RESEND_API_KEY;
  const n8nUrl = process.env.N8N_WEBHOOK_URL;

  try {
    let delivered = false;

    // If Resend is configured, deliver full ZAP-branded HTML email directly
    if (resendKey) {
      const fromAddress = process.env.RESEND_FROM_EMAIL || "ZAP Partner Asia <onboarding@resend.dev>";
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [TARGET_EMAIL],
          reply_to: email,
          subject: built.subject,
          html: buildBrandedHtml(built),
        }),
      });
      delivered = resendRes.ok;
    }

    // Web3Forms remains as a working fallback when no Resend key is configured.
    if (!delivered) {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_KEY,
          subject: built.subject,
          from_name: "ZAP Partner Asia | Inquiry Desk",
          replyto: email,
          ...built.ordered,
        }),
      });
      const web3Json = await web3Res.json().catch(() => ({}));
      delivered = web3Res.ok && web3Json.success !== false;
      if (!delivered) throw new Error(web3Json.message || "web3forms " + web3Res.status);
    }

    // Optional n8n mirror
    if (n8nUrl) {
      fetch(n8nUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, receivedAt: new Date().toISOString(), source: "zap-website" }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
