import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { verifyToken, isWithin24h } from "../../lib/booking-token";

const OWNER = "termin@moondesignz.eu";

/* ── Attachments ─────────────────────────────────── */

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
  if (!data.access_token) throw new Error(`Zoom Token fehlgeschlagen: ${data.reason}`);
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
  if (!res.ok) throw new Error(`Zoom Fehler: ${data.message}`);
  return data;
}

/* ── Email helpers ───────────────────────────────── */

const LOGO   = "cid:email-logo";
const BANNER = "cid:email-banner";

async function sendEmail(to: string, subject: string, html: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "moondesignz <noreply@moondesignz.eu>",
      reply_to: "support@moondesignz.eu",
      to,
      subject,
      html,
      attachments: emailAttachments(),
    }),
  });
  if (!res.ok) console.error("Resend Fehler:", JSON.stringify(await res.json()));
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

function headerHtml(badgeColor: string, badgeText: string) {
  return `
  <tr><td style="line-height:0;border-radius:20px 20px 0 0;overflow:hidden;">
    <img src="${BANNER}" width="580" alt="" style="width:100%;display:block;border-radius:20px 20px 0 0;" />
  </td></tr>
  <tr><td style="background:#ffffff;padding:18px 32px;border-bottom:1px solid #f0f0f0;">
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td><img src="${LOGO}" width="34" height="34" style="border-radius:8px;vertical-align:middle;margin-right:10px;display:inline-block;" /><span style="color:#111;font-size:16px;font-weight:800;letter-spacing:-0.4px;vertical-align:middle;">moondesignz</span></td>
      <td align="right"><span style="background:${badgeColor};color:#fff;font-size:11px;font-weight:700;padding:5px 14px;border-radius:100px;">${badgeText}</span></td>
    </tr></table>
  </td></tr>`;
}

function footerHtml() {
  return `
  <tr><td style="background:#f9f9f9;border:1px solid #f0f0f0;border-top:none;border-radius:0 0 20px 20px;padding:18px 32px;text-align:center;">
    <p style="margin:0 0 3px;font-size:12px;font-weight:800;color:#999;">moondesignz</p>
    <p style="margin:0 0 10px;font-size:11px;color:#bbb;">Webdesign Frankfurt · KI-gestützte Websites</p>
    <p style="margin:0;font-size:11px;color:#ccc;line-height:1.5;">Diese E-Mail wurde automatisch versendet.<br>Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#aaa;">support@moondesignz.eu</a></p>
  </td></tr>`;
}

function detailCell(label: string, value: string) {
  return `<td style="padding:14px 16px;vertical-align:top;width:50%;">
    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">${label}</p>
    <p style="margin:0;font-size:14px;font-weight:700;color:#111;">${value}</p>
  </td>`;
}

function detailGrid(pairs: [string, string][]) {
  const rows: string[] = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const right = pairs[i + 1]
      ? detailCell(pairs[i + 1][0], pairs[i + 1][1])
      : `<td style="width:50%;"></td>`;
    rows.push(`<tr style="border-bottom:1px solid #f0f0f0;">${detailCell(pairs[i][0], pairs[i][1])}${right}</tr>`);
  }
  return `<table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:24px;">${rows.join("")}</table>`;
}

function ctaButton(href: string, label: string) {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;"><tr><td align="center">
    <a href="${href}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;border-radius:100px;padding:15px 38px;font-size:14px;font-weight:800;letter-spacing:-0.2px;box-shadow:0 4px 20px rgba(0,0,0,0.15);">${label}</a>
  </td></tr></table>`;
}

function reasonBox(reason: string) {
  return `<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:14px 18px;margin-bottom:20px;">
    <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#ea580c;text-transform:uppercase;letter-spacing:1px;">Begründung</p>
    <p style="margin:0;font-size:13px;color:#7c2d12;line-height:1.6;">${reason}</p>
  </div>`;
}

function wrap(content: string) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 20px 48px;"><tr><td align="center">
<table width="580" cellpadding="0" cellspacing="0" style="max-width:580px;width:100%;">
  ${content}
</table></td></tr></table></body></html>`;
}

/* ── Cancel email templates ──────────────────────── */

function cancelConfirmEmail(name: string, date: string, time: string, reason: string, isOwner: boolean): string {
  const fd = formatDate(date);
  const actor = isOwner ? "Du (moondesignz)" : name;
  return wrap(`
  ${headerHtml("#ef4444", "❌ Termin storniert")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">Stornierung bestätigt ✓</p>
    <p style="margin:0 0 24px;font-size:15px;color:#666;line-height:1.65;">${actor} hat den folgenden Termin erfolgreich storniert.</p>
    ${detailGrid([["Datum", fd], ["Uhrzeit", `${time} Uhr`], ["Status", "Storniert"], ["Storniert von", actor]])}
    ${reasonBox(reason)}
    <p style="margin:0;font-size:13px;color:#888;line-height:1.6;">Du kannst jederzeit einen neuen Termin buchen.<br>Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#555;font-weight:600;">support@moondesignz.eu</a></p>
  </td></tr>
  ${footerHtml()}`);
}

function cancelNotifyEmail(name: string, email: string, date: string, time: string, reason: string, cancelledByOwner: boolean, notifyOwner: boolean): string {
  const fd = formatDate(date);
  const actor = cancelledByOwner ? "moondesignz" : name;
  const headline = notifyOwner
    ? `${name} hat den Termin storniert`
    : "Dein Termin wurde storniert";
  return wrap(`
  ${headerHtml("#ef4444", "❌ Termin storniert")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">${headline}</p>
    <p style="margin:0 0 24px;font-size:15px;color:#666;line-height:1.65;">Der Termin am <strong>${fd}</strong> um <strong>${time} Uhr</strong> wurde von <strong>${actor}</strong> storniert.</p>
    ${notifyOwner
      ? detailGrid([["Name", name], ["E-Mail", email], ["Datum", fd], ["Uhrzeit", `${time} Uhr`]])
      : detailGrid([["Datum", fd], ["Uhrzeit", `${time} Uhr`]])}
    ${reasonBox(reason)}
    ${notifyOwner ? "" : `<p style="margin:0;font-size:13px;color:#888;line-height:1.6;">Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#555;font-weight:600;">support@moondesignz.eu</a></p>`}
  </td></tr>
  ${footerHtml()}`);
}

/* ── Reschedule email templates ──────────────────── */

function rescheduleConfirmEmail(
  name: string, oldDate: string, oldTime: string,
  newDate: string, newTime: string, reason: string,
  joinUrl: string, isOwner: boolean
): string {
  const actor = isOwner ? "Du (moondesignz)" : name;
  return wrap(`
  ${headerHtml("#6366f1", "🔄 Termin verschoben")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">Verschiebung bestätigt ✓</p>
    <p style="margin:0 0 24px;font-size:15px;color:#666;line-height:1.65;">${actor} hat den Termin erfolgreich verschoben.</p>
    <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Alter Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#22c55e;text-transform:uppercase;letter-spacing:1px;">Neuer Termin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    ${reasonBox(reason)}
    ${ctaButton(joinUrl, isOwner ? "🎥 Meeting als Host starten →" : "🎥 Zoom Meeting beitreten →")}
    <p style="margin:14px 0 0;text-align:center;font-size:12px;color:#bbb;">Link: <a href="${joinUrl}" style="color:#888;">${joinUrl}</a></p>
  </td></tr>
  ${footerHtml()}`);
}

function rescheduleNotifyEmail(
  name: string, email: string, oldDate: string, oldTime: string,
  newDate: string, newTime: string, reason: string,
  joinUrl: string, startUrl: string, movedByOwner: boolean, notifyOwner: boolean
): string {
  const actor = movedByOwner ? "moondesignz" : name;
  const headline = notifyOwner
    ? `${name} hat den Termin verschoben`
    : "Dein Termin wurde verschoben";
  const url = notifyOwner ? startUrl : joinUrl;
  const btnLabel = notifyOwner ? "🎥 Als Host starten →" : "🎥 Zoom Meeting beitreten →";
  return wrap(`
  ${headerHtml("#6366f1", "🔄 Termin verschoben")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">${headline}</p>
    <p style="margin:0 0 24px;font-size:15px;color:#666;line-height:1.65;"><strong>${actor}</strong> hat den Termin verschoben.</p>
    ${notifyOwner ? detailGrid([["Name", name], ["E-Mail", email]]) : ""}
    <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Alter Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#22c55e;text-transform:uppercase;letter-spacing:1px;">Neuer Termin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    ${reasonBox(reason)}
    ${ctaButton(url, btnLabel)}
    <p style="margin:14px 0 0;text-align:center;font-size:12px;color:#bbb;">Link: <a href="${url}" style="color:#888;">${url}</a></p>
  </td></tr>
  ${footerHtml()}`);
}

/* ── POST handler ────────────────────────────────── */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, action, reason, newDate, newTime } = body as {
      token: string;
      action: "cancel" | "reschedule";
      reason: string;
      newDate?: string;
      newTime?: string;
    };

    if (!token || !action || !reason?.trim()) {
      return NextResponse.json({ error: "Fehlende Felder" }, { status: 400 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Ungültiger oder abgelaufener Link" }, { status: 400 });
    }

    const { name, email, date, time, role } = payload;

    if (isWithin24h(date, time)) {
      return NextResponse.json({
        error: "Der Termin ist in weniger als 24 Stunden. Bitte kontaktiere uns direkt unter support@moondesignz.eu",
      }, { status: 400 });
    }

    const isOwner = role === "owner";

    if (action === "cancel") {
      /* Confirmation to person who cancelled */
      await sendEmail(
        isOwner ? OWNER : email,
        `❌ Termin storniert – ${formatDate(date)} um ${time} Uhr`,
        cancelConfirmEmail(name, date, time, reason, isOwner)
      );
      /* Notification to the other party */
      await sendEmail(
        isOwner ? email : OWNER,
        isOwner ? `❌ Termin storniert: ${name}` : `❌ Dein Termin wurde storniert`,
        cancelNotifyEmail(name, email, date, time, reason, isOwner, !isOwner)
      );
      return NextResponse.json({ success: true, action: "cancel" });
    }

    if (action === "reschedule") {
      if (!newDate || !newTime) {
        return NextResponse.json({ error: "Neues Datum und Uhrzeit erforderlich" }, { status: 400 });
      }
      /* Create new Zoom meeting */
      const zoomToken = await getZoomToken();
      const meeting   = await createZoomMeeting(zoomToken, name, `${newDate}T${newTime}:00`);

      if (!meeting.join_url) {
        return NextResponse.json({ error: "Zoom Meeting konnte nicht erstellt werden" }, { status: 500 });
      }

      /* Confirmation to person who rescheduled */
      const confirmerUrl = isOwner ? meeting.start_url : meeting.join_url;
      await sendEmail(
        isOwner ? OWNER : email,
        `🔄 Termin verschoben – ${formatDate(newDate)} um ${newTime} Uhr`,
        rescheduleConfirmEmail(name, date, time, newDate, newTime, reason, confirmerUrl, isOwner)
      );
      /* Notification to the other party */
      await sendEmail(
        isOwner ? email : OWNER,
        isOwner ? `🔄 Termin verschoben: ${name}` : `🔄 Dein Termin wurde verschoben`,
        rescheduleNotifyEmail(name, email, date, time, newDate, newTime, reason, meeting.join_url, meeting.start_url, isOwner, !isOwner)
      );
      return NextResponse.json({ success: true, action: "reschedule", newDate, newTime });
    }

    return NextResponse.json({ error: "Unbekannte Aktion" }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    console.error("Termin-Verwaltung Fehler:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
