import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { verifyToken, isWithin24h, createApprovalToken } from "../../lib/booking-token";

const OWNER = "termin@moondesignz.eu";
const LOGO   = "cid:email-logo";
const BANNER = "cid:email-banner";

function readImageB64(filename: string): string {
  return fs.readFileSync(path.join(process.cwd(), "public", filename)).toString("base64");
}

function emailAttachments() {
  return [
    { content: readImageB64("Moondesignz.png"),   filename: "logo.png",   content_type: "image/png", content_id: "email-logo"   },
    { content: readImageB64("email-banner.png"),  filename: "banner.png", content_type: "image/png", content_id: "email-banner" },
  ];
}

async function sendEmail(to: string, subject: string, html: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "moondesignz <noreply@moondesignz.eu>", reply_to: "support@moondesignz.eu", to, subject, html, attachments: emailAttachments() }),
  });
  if (!res.ok) console.error("Resend Fehler:", JSON.stringify(await res.json()));
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

/* ── Email building blocks ───────────────────────── */

function headerHtml(badgeColor: string, badgeText: string) {
  return `
  <tr><td style="line-height:0;border-radius:20px 20px 0 0;overflow:hidden;">
    <img src="${BANNER}" width="600" alt="" style="width:100%;display:block;border-radius:20px 20px 0 0;" />
  </td></tr>
  <tr><td style="background:#ffffff;padding:20px 32px;border-bottom:1px solid #f0f0f0;">
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td><img src="${LOGO}" width="36" height="36" style="border-radius:8px;vertical-align:middle;margin-right:10px;display:inline-block;" /><span style="color:#111;font-size:17px;font-weight:800;letter-spacing:-0.4px;vertical-align:middle;">moondesignz</span></td>
      <td align="right"><span style="background:${badgeColor};color:#fff;font-size:12px;font-weight:700;padding:6px 16px;border-radius:100px;">${badgeText}</span></td>
    </tr></table>
  </td></tr>`;
}

function footerHtml() {
  return `
  <tr><td style="background:#f9f9f9;border:1px solid #f0f0f0;border-top:none;border-radius:0 0 20px 20px;padding:20px 32px;text-align:center;">
    <p style="margin:0 0 4px;font-size:13px;font-weight:800;color:#999;">moondesignz</p>
    <p style="margin:0 0 10px;font-size:12px;color:#bbb;">Webdesign Frankfurt · KI-gestützte Websites</p>
    <p style="margin:0;font-size:12px;color:#ccc;line-height:1.6;">Diese E-Mail wurde automatisch versendet.<br>Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#aaa;">support@moondesignz.eu</a></p>
  </td></tr>`;
}

function detailCell(label: string, value: string) {
  return `<td style="padding:16px 18px;vertical-align:top;width:50%;">
    <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">${label}</p>
    <p style="margin:0;font-size:15px;font-weight:700;color:#111;">${value}</p>
  </td>`;
}

function detailGrid(pairs: [string, string][]) {
  const rows: string[] = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const right = pairs[i + 1] ? detailCell(pairs[i + 1][0], pairs[i + 1][1]) : `<td style="width:50%;"></td>`;
    rows.push(`<tr style="border-bottom:1px solid #f0f0f0;">${detailCell(pairs[i][0], pairs[i][1])}${right}</tr>`);
  }
  return `<table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:24px;">${rows.join("")}</table>`;
}

function ctaButton(href: string, label: string, bg = "#111", color = "#fff") {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;"><tr><td align="center">
    <a href="${href}" style="display:inline-block;background:${bg};color:${color};text-decoration:none;border-radius:100px;padding:16px 40px;font-size:15px;font-weight:800;letter-spacing:-0.2px;box-shadow:0 4px 20px rgba(0,0,0,0.12);">${label}</a>
  </td></tr></table>`;
}

function reasonBox(reason: string) {
  return `<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:16px 20px;margin-bottom:24px;">
    <p style="margin:0 0 5px;font-size:11px;font-weight:700;color:#ea580c;text-transform:uppercase;letter-spacing:1px;">Begründung</p>
    <p style="margin:0;font-size:14px;color:#7c2d12;line-height:1.65;">${reason}</p>
  </div>`;
}

function wrap(content: string) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:24px 8px 40px;"><tr><td align="center">
<table cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
  ${content}
</table></td></tr></table></body></html>`;
}

/* ── Cancel email templates ──────────────────────── */

function cancelConfirmEmail(name: string, date: string, time: string, reason: string, isOwner: boolean): string {
  const actor = isOwner ? "Du (moondesignz)" : name;
  return wrap(`
  ${headerHtml("#ef4444", "❌ Termin storniert")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">Stornierung bestätigt ✓</p>
    <p style="margin:0 0 24px;font-size:16px;color:#666;line-height:1.65;">${actor} hat den folgenden Termin storniert.</p>
    ${detailGrid([["Datum", formatDate(date)], ["Uhrzeit", `${time} Uhr`], ["Status", "Storniert"], ["Storniert von", actor]])}
    ${reasonBox(reason)}
    <p style="margin:0;font-size:14px;color:#888;line-height:1.6;">Du kannst jederzeit einen neuen Termin buchen.<br>Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#555;font-weight:600;">support@moondesignz.eu</a></p>
  </td></tr>
  ${footerHtml()}`);
}

function cancelNotifyEmail(name: string, email: string, date: string, time: string, reason: string, cancelledByOwner: boolean, notifyOwner: boolean): string {
  const actor    = cancelledByOwner ? "moondesignz" : name;
  const headline = notifyOwner ? `${name} hat den Termin storniert` : "Dein Termin wurde storniert";
  return wrap(`
  ${headerHtml("#ef4444", "❌ Termin storniert")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 24px;font-size:16px;color:#666;line-height:1.65;">Der Termin am <strong>${formatDate(date)}</strong> um <strong>${time} Uhr</strong> wurde von <strong>${actor}</strong> storniert.</p>
    ${notifyOwner
      ? detailGrid([["Name", name], ["E-Mail", email], ["Datum", formatDate(date)], ["Uhrzeit", `${time} Uhr`]])
      : detailGrid([["Datum", formatDate(date)], ["Uhrzeit", `${time} Uhr`]])}
    ${reasonBox(reason)}
    ${!notifyOwner ? `<p style="margin:0;font-size:14px;color:#888;line-height:1.6;">Bei Fragen: <a href="mailto:support@moondesignz.eu" style="color:#555;font-weight:600;">support@moondesignz.eu</a></p>` : ""}
  </td></tr>
  ${footerHtml()}`);
}

/* ── Reschedule request email templates ──────────── */

function rescheduleRequestToApproverEmail(
  name: string, email: string, oldDate: string, oldTime: string,
  newDate: string, newTime: string, reason: string,
  byCustomer: boolean, approveUrl: string, declineUrl: string
): string {
  const headline = byCustomer
    ? `${name} möchte den Termin verschieben`
    : "Terminverschiebung beantragt";
  const subtext = byCustomer
    ? "Dein Kunde hat eine Verschiebung beantragt. Stimmst du zu?"
    : "moondesignz möchte deinen Termin verschieben. Stimmst du zu?";
  return wrap(`
  ${headerHtml("#6366f1", "🔄 Verschiebungsantrag")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${subtext}</p>
    ${byCustomer ? detailGrid([["Name", name], ["E-Mail", email]]) : ""}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Aktueller Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:1px;">Gewünschter neuer Termin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    ${reasonBox(reason)}
    ${ctaButton(approveUrl, "✓ Verschiebung genehmigen", "#22c55e")}
    ${ctaButton(declineUrl, "✕ Ablehnen", "#fff", "#dc2626").replace("box-shadow:0 4px 20px rgba(0,0,0,0.12)", "border:1.5px solid #fecaca")}
  </td></tr>
  ${footerHtml()}`);
}

function rescheduleRequestAwaitingEmail(
  name: string, oldDate: string, oldTime: string,
  newDate: string, newTime: string, reason: string, isOwner: boolean
): string {
  const headline = isOwner
    ? "Verschiebungsantrag gesendet"
    : "Dein Verschiebungsantrag wurde gesendet";
  return wrap(`
  ${headerHtml("#f59e0b", "⏳ Warte auf Bestätigung")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${isOwner ? `${name} wird per E-Mail informiert und muss die Verschiebung bestätigen.` : "moondesignz wird per E-Mail informiert und muss die Verschiebung bestätigen."} Du erhältst eine E-Mail sobald eine Entscheidung getroffen wurde.</p>
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Aktueller Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:1px;">Dein Wunschtermin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    ${reasonBox(reason)}
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:16px 20px;">
      <p style="margin:0;font-size:14px;color:#92400e;line-height:1.65;">⚠️ Dein bestehender Termin gilt weiterhin, bis die Gegenseite zustimmt.</p>
    </div>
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

    /* ── Cancel ───── */
    if (action === "cancel") {
      await sendEmail(
        isOwner ? OWNER : email,
        `❌ Termin storniert – ${formatDate(date)} um ${time} Uhr`,
        cancelConfirmEmail(name, date, time, reason, isOwner)
      );
      await sendEmail(
        isOwner ? email : OWNER,
        isOwner ? `❌ Termin storniert: ${name}` : `❌ Dein Termin wurde storniert`,
        cancelNotifyEmail(name, email, date, time, reason, isOwner, !isOwner)
      );
      return NextResponse.json({ success: true, action: "cancel" });
    }

    /* ── Reschedule → send approval request ──── */
    if (action === "reschedule") {
      if (!newDate || !newTime) {
        return NextResponse.json({ error: "Neues Datum und Uhrzeit erforderlich" }, { status: 400 });
      }

      const appUrl = process.env.APP_URL ?? "https://moondesignz.eu";

      const approveToken = createApprovalToken({
        name, email, oldDate: date, oldTime: time, newDate, newTime,
        reason, requestedBy: role, decision: "approve",
      });
      const declineToken = createApprovalToken({
        name, email, oldDate: date, oldTime: time, newDate, newTime,
        reason, requestedBy: role, decision: "decline",
      });

      const approveUrl = `${appUrl}/confirm-reschedule?token=${approveToken}`;
      const declineUrl = `${appUrl}/confirm-reschedule?token=${declineToken}`;

      /* Send approval request to the OTHER party */
      await sendEmail(
        isOwner ? email : OWNER,
        isOwner ? `🔄 Terminverschiebung: moondesignz möchte verschieben` : `🔄 Verschiebungsantrag von ${name}`,
        rescheduleRequestToApproverEmail(name, email, date, time, newDate, newTime, reason, !isOwner, approveUrl, declineUrl)
      );

      /* Send "awaiting" notification to the requester */
      await sendEmail(
        isOwner ? OWNER : email,
        `⏳ Verschiebungsantrag gesendet – warte auf Bestätigung`,
        rescheduleRequestAwaitingEmail(name, date, time, newDate, newTime, reason, isOwner)
      );

      return NextResponse.json({ success: true, action: "reschedule-pending" });
    }

    return NextResponse.json({ error: "Unbekannte Aktion" }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    console.error("Termin-Verwaltung Fehler:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
