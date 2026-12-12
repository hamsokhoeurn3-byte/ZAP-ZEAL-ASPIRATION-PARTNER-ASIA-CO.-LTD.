import { NextResponse } from "next/server";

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
  if (data.botcheck) return NextResponse.json({ ok: true });

  const fields = {};
  for (const [key, value] of Object.entries(data).slice(0, 30)) {
    if (key === "access_key" || key === "botcheck") continue;
    if (typeof value === "string") fields[key.slice(0, 60)] = value.trim().slice(0, 5000);
  }
  if (!/^\S+@\S+\.\S+$/.test(fields.email || "")) {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }

  const n8nUrl = process.env.N8N_WEBHOOK_URL;
  if (!n8nUrl) return NextResponse.json({ ok: true });

  try {
    const n8nRes = await fetch(n8nUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, receivedAt: new Date().toISOString(), source: "zap-website" }),
    });
    if (!n8nRes.ok) {
      console.error(`[contact] n8n mirror returned ${n8nRes.status}`);
      return NextResponse.json({ error: "mirror unavailable" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    console.error("[contact] n8n mirror request failed");
    return NextResponse.json({ error: "mirror unavailable" }, { status: 502 });
  }
}
