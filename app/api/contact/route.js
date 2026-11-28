import { NextResponse } from "next/server";

// Receives contact / partner-application forms and forwards them to the n8n webhook (server-side only).
export async function POST(req) {
  let data;
  try { data = await req.json(); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  if (!data || typeof data !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (data.botcheck) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const fields = {};
  for (const [k, v] of Object.entries(data).slice(0, 30)) {
    if (typeof v === "string") fields[k.slice(0, 60)] = v.slice(0, 5000);
  }
  const email = fields.email || "";
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "invalid email" }, { status: 400 });
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "not configured" }, { status: 503 });
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, receivedAt: new Date().toISOString(), source: "zap-website" }) });
    if (!r.ok) throw new Error("n8n " + r.status);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
