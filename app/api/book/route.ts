import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const LOGO   = "cid:email-logo";
const BANNER = "cid:email-banner";
const OWNER  = "termin@moondesignz.eu";

function readImageB64(filename: string): string {
  return fs.readFileSync(path.join(process.cwd(), "public", filename)).toString("base64");
}

function emailAttachments() {
  return [
    { content: readImageB64("Moondesignz.png"),   filename: "logo.png",   content_type: "image/png", content_id: "email-logo"   },
    { content: readImageB64("email-banner.png"),  filename: "banner.png", content_type: "image/png", content_id: "email-banner" },
  ];
}

/* ── Zoom ─────────────────────────────────────────── */

async function getZoomToken(): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`
  ).toString("base64");
  const res = await fetch(
    `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${process.env.ZOOM_ACCOUNT_ID}`,
    { method: "POST", headers: { Authorization: `Basic ${credentials}` } }
  );
  const data = await res.json();
  if (!data.access_token) {
    throw new Error(`Zoom Token fehlgeschlagen: ${data.reason ?? JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function createZoomMeeting(token: string, name: string, startTime: string) {
  const res = await fetch("https://api.zoom.us/v2/users/me/meetings", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      topic: `Erstgespräch – ${name} × moondesignz`,
      type: 2,
      start_time: startTime,
      duration: 20,
      timezone: "Europe/Vienna",
      settings: { host_video: true, participant_video: true, waiting_room: true, join_before_host: false },
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Zoom Meeting Fehler ${res.status}: ${data.message ?? JSON.stringify(data)}`);
  return data;
}

/* ── Resend ───────────────────────────────────────── */

async function sendEmail(to: string, subject: string, html: string, scheduledAt?: string) {
  const body: Record<string, unknown> = {
    from: "moondesignz <noreply@moondesignz.eu>",
    reply_to: "support@moondesignz.eu",
    to,
    subject,
    html,
    attachments: emailAttachments(),
  };
  if (scheduledAt) body.scheduled_at = scheduledAt;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json();
    console.error("Resend Fehler:", JSON.stringify(err));
  }
}

/* ── Helpers ─────────────────────────────────────── */

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

/* Vienna is UTC+2 in May (CEST). Returns ISO string for Resend scheduled_at. */
function viennaToISO(date: string, time: string, offsetMinutes = 0): string {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi]    = time.split(":").map(Number);
  const utcMs = Date.UTC(y, mo - 1, d, h - 2, mi, 0) + offsetMinutes * 60 * 1000;
  return new Date(utcMs).toISOString();
}

/* ── Email templates (light design) ─────────────── */

function headerHtml(badgeColor: string, badgeText: string) {
  return `
  <tr><td style="line-height:0;border-radius:20px 20px 0 0;overflow:hidden;">
    <img src="${BANNER}" width="580" alt="" style="width:100%;display:block;border-radius:20px 20px 0 0;" />
  </td></tr>
  <tr><td style="background:#ffffff;padding:18px 32px;border-bottom:1px solid #f0f0f0;">
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="vertical-align:middle;">
        <img src="${LOGO}" width="34" height="34" style="border-radius:8px;vertical-align:middle;margin-right:10px;display:inline-block;" />
        <span style="color:#111;font-size:16px;font-weight:800;letter-spacing:-0.4px;vertical-align:middle;">moondesignz</span>
      </td>
      <td align="right">
        <span style="background:${badgeColor};color:#fff;font-size:11px;font-weight:700;padding:5px 14px;border-radius:100px;">${badgeText}</span>
      </td>
    </tr></table>
  </td></tr>`;
}

function footerHtml() {
  return `
  <tr><td style="background:#f9f9f9;border:1px solid #f0f0f0;border-top:none;border-radius:0 0 20px 20px;padding:18px 32px;text-align:center;">
    <p style="margin:0 0 3px;font-size:12px;font-weight:800;color:#999;">moondesignz</p>
    <p style="margin:0 0 10px;font-size:11px;color:#bbb;">Webdesign Frankfurt · KI-gestützte Websites</p>
    <p style="margin:0;font-size:11px;color:#ccc;line-height:1.5;">Diese E-Mail wurde automatisch versendet – bitte nicht direkt antworten.<br>Bei Fragen schreib uns an <a href="mailto:support@moondesignz.eu" style="color:#aaa;text-decoration:none;">support@moondesignz.eu</a></p>
  </td></tr>`;
}

function detailRow(label: string, value: string, last = false) {
  const border = last ? "" : "border-bottom:1px solid #f0f0f0;";
  return `<tr><td style="padding:14px 20px;${border}">
    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">${label}</p>
    <p style="margin:0;font-size:14px;font-weight:700;color:#111;">${value}</p>
  </td></tr>`;
}

function ctaButton(href: string, label: string) {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
    <tr><td align="center">
      <a href="${href}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;border-radius:100px;padding:15px 38px;font-size:14px;font-weight:800;letter-spacing:-0.2px;box-shadow:0 4px 20px rgba(0,0,0,0.15);">${label}</a>
    </td></tr>
  </table>`;
}

function ghostButton(href: string, label: string) {
  return `<table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center">
      <a href="${href}" style="display:inline-block;background:#fff;color:#555;text-decoration:none;border:1.5px solid #e5e5e5;border-radius:100px;padding:13px 32px;font-size:13px;font-weight:600;">${label}</a>
    </td></tr>
  </table>`;
}

function wrap(content: string) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 20px 48px;"><tr><td align="center">
<table width="580" cellpadding="0" cellspacing="0" style="max-width:580px;width:100%;">
  ${content}
</table></td></tr></table></body></html>`;
}

/* Customer: immediate confirmation (no Zoom link) */
function customerConfirmEmail(name: string, date: string, time: string): string {
  const fd = formatDate(date);
  return wrap(`
  ${headerHtml("#22c55e", "✓ Termin bestätigt")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:26px;font-weight:800;color:#111;letter-spacing:-0.8px;">Hey ${name}! 👋</p>
    <p style="margin:0 0 28px;font-size:15px;color:#666;line-height:1.65;">Dein Erstgespräch ist gebucht. Ich freue mich auf unser Gespräch!</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:22px;">
      ${detailRow("Datum", fd)}
      ${detailRow("Uhrzeit", `${time} Uhr`)}
      ${detailRow("Dauer", "20 Minuten")}
      ${detailRow("Format", "Zoom Video-Call", true)}
    </table>
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:16px 20px;margin-bottom:28px;">
      <p style="margin:0;font-size:13px;color:#1d4ed8;line-height:1.6;">
        📩 Du erhältst den <strong>Zoom-Link</strong> automatisch <strong>1 Stunde vor dem Termin</strong> per E-Mail – und nochmal wenn der Call startet.
      </p>
    </div>
    <div style="background:#f9f9f9;border-radius:14px;padding:18px 22px;">
      <p style="margin:0 0 12px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">Was wir besprechen</p>
      ${["Deine Ziele &amp; Marktposition", "Website-Analyse", "Nächste Schritte"].map(t =>
        `<p style="margin:7px 0;font-size:13px;color:#555;"><span style="color:#22c55e;font-weight:900;">✓</span>&nbsp; ${t}</p>`
      ).join("")}
    </div>
  </td></tr>
  ${footerHtml()}`);
}

/* Customer: reminder (1h before or at start) */
function customerReminderEmail(name: string, date: string, time: string, joinUrl: string, type: "1h" | "now"): string {
  const fd = formatDate(date);
  const isNow = type === "now";
  return wrap(`
  ${headerHtml(isNow ? "#22c55e" : "#f59e0b", isNow ? "🟢 Call startet jetzt" : "⏰ Erinnerung")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.7px;">${isNow ? "Dein Call startet jetzt! 🚀" : "Noch 1 Stunde bis zu deinem Call ⏰"}</p>
    <p style="margin:0 0 28px;font-size:15px;color:#666;line-height:1.65;">${isNow ? "Dein Zoom-Meeting ist bereit. Klick unten um beizutreten." : `Um ${time} Uhr geht es los – hier ist dein Zoom-Link.`}</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:28px;">
      ${detailRow("Datum", fd)}
      ${detailRow("Uhrzeit", `${time} Uhr`, true)}
    </table>
    ${ctaButton(joinUrl, "🎥 Zoom Meeting beitreten →")}
    <p style="margin:14px 0 0;text-align:center;font-size:12px;color:#bbb;">
      Link: <a href="${joinUrl}" style="color:#888;">${joinUrl}</a>
    </p>
  </td></tr>
  ${footerHtml()}`);
}

/* Owner: immediate booking notification */
function ownerBookingEmail(name: string, email: string, date: string, time: string, startUrl: string, joinUrl: string): string {
  const fd = formatDate(date);
  return wrap(`
  ${headerHtml("#6366f1", "📅 Neue Buchung")}
  <tr><td style="background:#fff;padding:32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 6px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">Neuer Termin eingegangen</p>
    <p style="margin:0 0 24px;font-size:14px;color:#888;">Jemand hat ein kostenloses Erstgespräch gebucht.</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:22px;">
      ${detailRow("Name", name)}
      ${detailRow("E-Mail", email)}
      ${detailRow("Datum", fd)}
      ${detailRow("Uhrzeit", `${time} Uhr`, true)}
    </table>
    ${ctaButton(startUrl, "🎥 Meeting als Host starten →")}
    ${ghostButton(`mailto:${email}?subject=Re:%20Dein%20Termin%20bei%20moondesignz`, `✉️ Antworten an ${name}`)}
  </td></tr>
  ${footerHtml()}`);
}

/* Owner: reminder */
function ownerReminderEmail(name: string, email: string, date: string, time: string, startUrl: string, type: "1h" | "now"): string {
  const fd = formatDate(date);
  const isNow = type === "now";
  return wrap(`
  ${headerHtml(isNow ? "#22c55e" : "#f59e0b", isNow ? "🟢 Jetzt" : "⏰ Erinnerung")}
  <tr><td style="background:#fff;padding:32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 6px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">${isNow ? "Dein Call startet jetzt! 🚀" : "Termin in 1 Stunde ⏰"}</p>
    <p style="margin:0 0 22px;font-size:14px;color:#888;">Gespräch mit <strong style="color:#111;">${name}</strong> (${email})</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:22px;">
      ${detailRow("Datum", fd)}
      ${detailRow("Uhrzeit", `${time} Uhr`, true)}
    </table>
    ${ctaButton(startUrl, "🎥 Als Host starten →")}
  </td></tr>
  ${footerHtml()}`);
}

/* ── POST handler ────────────────────────────────── */

export async function POST(request: NextRequest) {
  try {
    const { name, email, date, time } = await request.json();
    if (!name || !email || !date || !time) {
      return NextResponse.json({ error: "Alle Felder ausfüllen" }, { status: 400 });
    }

    const token   = await getZoomToken();
    const meeting = await createZoomMeeting(token, name, `${date}T${time}:00`);

    if (!meeting.join_url) {
      return NextResponse.json({ error: "Zoom Meeting konnte nicht erstellt werden" }, { status: 500 });
    }

    const at1h  = viennaToISO(date, time, -60); // 1 hour before
    const atNow = viennaToISO(date, time, 0);   // at start

    /* Immediate confirmations */
    await sendEmail(email,   `✅ Termin bestätigt – ${time} Uhr, ${formatDate(date)}`, customerConfirmEmail(name, date, time));
    await sendEmail(OWNER,   `📅 Neue Buchung: ${name} – ${formatDate(date)} um ${time} Uhr`, ownerBookingEmail(name, email, date, time, meeting.start_url, meeting.join_url));

    /* Scheduled reminders – 1 hour before */
    await sendEmail(email,  `⏰ In 1 Stunde: Dein Gespräch mit moondesignz`, customerReminderEmail(name, date, time, meeting.join_url, "1h"), at1h);
    await sendEmail(OWNER,  `⏰ Termin in 1 Stunde: ${name}`, ownerReminderEmail(name, email, date, time, meeting.start_url, "1h"), at1h);

    /* Scheduled reminders – at start */
    await sendEmail(email,  `🟢 Dein Zoom-Call startet jetzt!`, customerReminderEmail(name, date, time, meeting.join_url, "now"), atNow);
    await sendEmail(OWNER,  `🟢 Call startet jetzt: ${name}`, ownerReminderEmail(name, email, date, time, meeting.start_url, "now"), atNow);

    return NextResponse.json({ success: true, joinUrl: meeting.join_url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    console.error("Buchungsfehler:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
