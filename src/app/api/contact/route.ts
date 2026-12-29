import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";



const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

// Best-effort per-instance rate limit (5 requests / 10 min / IP).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
    if (limited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await req.json();

    // Honeypot: bots fill hidden fields. Pretend success.
    if (str(body?.website, 200)) return NextResponse.json({ success: true });

    const name = str(body?.name, 120);
    const email = str(body?.email, 200);
    const company = str(body?.company, 160);
    const service = str(body?.service, 160);
    const message = str(body?.message, 5000);

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const subject = `New enquiry from ${name}${company ? ` — ${company}` : ""}`.replace(/[\r\n]+/g, " ");

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "OB Solutions Contact <onboarding@resend.dev>",
      to: "oussrock@gmail.com",
      replyTo: email,
      subject,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1e293b;">
          <div style="background:#1D4ED8;padding:24px 32px;border-radius:12px 12px 0 0;">
            <h1 style="color:white;margin:0;font-size:20px;">New Contact Request — OB Solutions</h1>
          </div>
          <div style="background:#f8fafc;padding:32px;border-radius:0 0 12px 12px;border:1px solid #e2e8f0;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#64748b;font-size:13px;width:130px;">Name</td><td style="padding:8px 0;font-weight:600;">${esc(name)}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Email</td><td style="padding:8px 0;"><a href="mailto:${esc(email)}" style="color:#1D4ED8;">${esc(email)}</a></td></tr>
              ${company ? `<tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Organisation</td><td style="padding:8px 0;">${esc(company)}</td></tr>` : ""}
              ${service ? `<tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Service</td><td style="padding:8px 0;">${esc(service)}</td></tr>` : ""}
            </table>
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
            <p style="color:#64748b;font-size:13px;margin:0 0 8px;">Message</p>
            <p style="background:white;padding:16px;border-radius:8px;border:1px solid #e2e8f0;line-height:1.7;margin:0;">${esc(message).replace(/\n/g, "<br/>")}</p>
            <p style="margin-top:24px;font-size:12px;color:#94a3b8;">Sent from the OB Solutions contact form</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
