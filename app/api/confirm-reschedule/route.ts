import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { verifyApprovalToken, createToken, createApprovalToken, isWithin24h } from "../../lib/booking-token";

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

function manageButtons(manageUrl: string) {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-top:1px solid #f0f0f0;padding-top:20px;">
    <tr><td>
      <p style="margin:0 0 12px;font-size:12px;font-weight:700;color:#bbb;text-transform:uppercase;letter-spacing:1px;text-align:center;">Termin verwalten</p>
      <table width="100%" cellpadding="0" cellspacing="0"><tr>
        <td align="center" style="padding-right:6px;">
          <a href="${manageUrl}" style="display:inline-block;background:#f5f5f5;color:#555;text-decoration:none;border:1.5px solid #e5e5e5;border-radius:100px;padding:13px 24px;font-size:13px;font-weight:700;">🔄 Verschieben</a>
        </td>
        <td align="center" style="padding-left:6px;">
          <a href="${manageUrl}" style="display:inline-block;background:#fff5f5;color:#dc2626;text-decoration:none;border:1.5px solid #fecaca;border-radius:100px;padding:13px 24px;font-size:13px;font-weight:700;">✕ Stornieren</a>
        </td>
      </tr></table>
      <p style="margin:10px 0 0;font-size:12px;color:#ddd;text-align:center;">Nur bis 24 Stunden vor dem Termin möglich</p>
    </td></tr>
  </table>`;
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

/* ── Email templates ─────────────────────────────── */

function approveConfirmEmail(name: string, email: string, oldDate: string, oldTime: string, newDate: string, newTime: string, joinUrl: string, startUrl: string, approvedByOwner: boolean, manageUrl: string): string {
  const url = approvedByOwner ? startUrl : joinUrl;
  const btnLabel = approvedByOwner ? "🎥 Als Host starten →" : "🎥 Zoom Meeting beitreten →";
  const headline = approvedByOwner ? "Verschiebung bestätigt ✓" : "Deine Verschiebung wurde genehmigt! ✓";
  const subtext = approvedByOwner
    ? `Du hast die Verschiebung von ${name} genehmigt.`
    : "Dein Verschiebungsantrag wurde genehmigt.";
  return wrap(`
  ${headerHtml("#22c55e", "✅ Verschoben & bestätigt")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${subtext}</p>
    ${approvedByOwner ? detailGrid([["Name", name], ["E-Mail", email]]) : ""}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Alter Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#22c55e;text-transform:uppercase;letter-spacing:1px;">Neuer Termin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    ${ctaButton(url, btnLabel)}
    <p style="margin:10px 0 24px;text-align:center;font-size:12px;color:#bbb;">Link: <a href="${url}" style="color:#888;">${url}</a></p>
    ${manageButtons(manageUrl)}
  </td></tr>
  ${footerHtml()}`);
}

function declineNotifyEmail(name: string, oldDate: string, oldTime: string, newDate: string, newTime: string, declinedByOwner: boolean, manageUrl: string): string {
  const declinedBy = declinedByOwner ? "moondesignz" : name;
  const headline = declinedByOwner ? "Dein Verschiebungsantrag wurde abgelehnt" : `${name} hat die Verschiebung abgelehnt`;
  return wrap(`
  ${headerHtml("#ef4444", "❌ Verschiebung abgelehnt")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;"><strong>${declinedBy}</strong> hat den Verschiebungsantrag abgelehnt. Dein ursprünglicher Termin bleibt bestehen.</p>
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#22c55e;text-transform:uppercase;letter-spacing:1px;">Dein bestehender Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Abgelehnter Wunschtermin</p>
    ${detailGrid([["Datum", formatDate(newDate)], ["Uhrzeit", `${newTime} Uhr`]])}
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:16px 20px;margin-bottom:24px;">
      <p style="margin:0;font-size:14px;color:#1d4ed8;line-height:1.6;">Du kannst deinen Termin unten trotzdem noch verschieben oder stornieren (solange &gt;24h vor dem Termin).</p>
    </div>
    ${manageButtons(manageUrl)}
  </td></tr>
  ${footerHtml()}`);
}

function declineConfirmEmail(name: string, oldDate: string, oldTime: string, declinedByOwner: boolean, manageUrl: string): string {
  const headline = declinedByOwner ? "Verschiebung abgelehnt" : `Du hast die Verschiebung abgelehnt`;
  return wrap(`
  ${headerHtml("#ef4444", "❌ Verschiebung abgelehnt")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${declinedByOwner ? `Du hast den Verschiebungsantrag von ${name} abgelehnt.` : "Du hast den Verschiebungsantrag abgelehnt. Der ursprüngliche Termin bleibt bestehen."}</p>
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#22c55e;text-transform:uppercase;letter-spacing:1px;">Bestehender Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    ${manageButtons(manageUrl)}
  </td></tr>
  ${footerHtml()}`);
}

/* ── Counter-proposal email templates ───────────── */

function counterProposalRequestEmail(
  name: string, email: string, oldDate: string, oldTime: string,
  counterDate: string, counterTime: string, counterReason: string,
  proposedByOwner: boolean, approveUrl: string, declineUrl: string
): string {
  const headline = proposedByOwner
    ? "moondesignz schlägt einen neuen Termin vor"
    : `${name} schlägt einen Alternativtermin vor`;
  const subtext = proposedByOwner
    ? "moondesignz hat deinen Vorschlag abgelehnt und einen Gegenvorschlag gemacht."
    : "Dein Kunde hat deinen Vorschlag abgelehnt und einen Gegenvorschlag gemacht.";
  return wrap(`
  ${headerHtml("#6366f1", "🔄 Gegenvorschlag")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">${headline}</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${subtext} Stimmst du zu?</p>
    ${!proposedByOwner ? detailGrid([["Name", name], ["E-Mail", email]]) : ""}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Aktueller Termin</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:1px;">Gegenvorschlag</p>
    ${detailGrid([["Datum", formatDate(counterDate)], ["Uhrzeit", `${counterTime} Uhr`]])}
    ${reasonBox(counterReason)}
    ${ctaButton(approveUrl, "✓ Gegenvorschlag genehmigen", "#22c55e")}
    ${ctaButton(declineUrl, "✕ Ablehnen / Weiteren Vorschlag machen", "#fff", "#dc2626").replace("box-shadow:0 4px 20px rgba(0,0,0,0.12)", "border:1.5px solid #fecaca")}
  </td></tr>
  ${footerHtml()}`);
}

function counterProposalAwaitingEmail(
  name: string, oldDate: string, oldTime: string,
  counterDate: string, counterTime: string, counterReason: string,
  proposedByOwner: boolean
): string {
  const otherParty = proposedByOwner ? name : "moondesignz";
  return wrap(`
  ${headerHtml("#f59e0b", "⏳ Gegenvorschlag gesendet")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.6px;">Dein Gegenvorschlag wurde gesendet</p>
    <p style="margin:0 0 28px;font-size:16px;color:#666;line-height:1.65;">${otherParty} wird per E-Mail benachrichtigt und kann deinen Vorschlag annehmen oder erneut einen Gegenvorschlag machen.</p>
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;">Aktueller Termin (bleibt bis Bestätigung)</p>
    ${detailGrid([["Datum", formatDate(oldDate)], ["Uhrzeit", `${oldTime} Uhr`]])}
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:1px;">Dein Gegenvorschlag</p>
    ${detailGrid([["Datum", formatDate(counterDate)], ["Uhrzeit", `${counterTime} Uhr`]])}
    ${reasonBox(counterReason)}
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:16px 20px;">
      <p style="margin:0;font-size:14px;color:#92400e;line-height:1.65;">⚠️ Dein bestehender Termin gilt weiterhin, bis die Gegenseite zustimmt.</p>
    </div>
  </td></tr>
  ${footerHtml()}`);
}

/* ── POST handler ────────────────────────────────── */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as {
      token: string;
      counterDate?: string;
      counterTime?: string;
      counterReason?: string;
    };
    const { token, counterDate, counterTime, counterReason } = body;

    if (!token) {
      return NextResponse.json({ error: "Kein Token" }, { status: 400 });
    }

    const payload = verifyApprovalToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Ungültiger oder abgelaufener Link" }, { status: 400 });
    }

    const { name, email, oldDate, oldTime, newDate, newTime, reason, requestedBy, decision } = payload;

    if (isWithin24h(oldDate, oldTime)) {
      return NextResponse.json({
        error: "Der Termin ist in weniger als 24 Stunden. Bitte kontaktiere uns direkt unter support@moondesignz.eu",
      }, { status: 400 });
    }

    const appUrl = process.env.APP_URL ?? "https://moondesignz.eu";
    const ownerApprovedOrDeclined = requestedBy === "customer";

    if (decision === "approve") {
      const zoomToken = await getZoomToken();
      const meeting   = await createZoomMeeting(zoomToken, name, `${newDate}T${newTime}:00`);
      if (!meeting.join_url) {
        return NextResponse.json({ error: "Zoom Meeting konnte nicht erstellt werden" }, { status: 500 });
      }

      const customerToken = createToken({ name, email, date: newDate, time: newTime, role: "customer" });
      const ownerToken    = createToken({ name, email, date: newDate, time: newTime, role: "owner" });
      const customerManageUrl = `${appUrl}/manage-booking?token=${customerToken}`;
      const ownerManageUrl    = `${appUrl}/manage-booking?token=${ownerToken}`;

      /* Confirmation to approver */
      await sendEmail(
        ownerApprovedOrDeclined ? OWNER : email,
        `✅ Verschiebung bestätigt – ${formatDate(newDate)} um ${newTime} Uhr`,
        approveConfirmEmail(name, email, oldDate, oldTime, newDate, newTime, meeting.join_url, meeting.start_url, ownerApprovedOrDeclined, ownerApprovedOrDeclined ? ownerManageUrl : customerManageUrl)
      );
      /* Notification to requester */
      await sendEmail(
        ownerApprovedOrDeclined ? email : OWNER,
        `✅ Dein Verschiebungsantrag wurde genehmigt – ${formatDate(newDate)} um ${newTime} Uhr`,
        approveConfirmEmail(name, email, oldDate, oldTime, newDate, newTime, meeting.join_url, meeting.start_url, !ownerApprovedOrDeclined, ownerApprovedOrDeclined ? customerManageUrl : ownerManageUrl)
      );

      return NextResponse.json({ success: true, decision: "approve", newDate, newTime });
    }

    if (decision === "decline") {
      const customerToken = createToken({ name, email, date: oldDate, time: oldTime, role: "customer" });
      const ownerToken    = createToken({ name, email, date: oldDate, time: oldTime, role: "owner" });
      const customerManageUrl = `${appUrl}/manage-booking?token=${customerToken}`;
      const ownerManageUrl    = `${appUrl}/manage-booking?token=${ownerToken}`;

      /* ── Decline WITH counter-proposal ── */
      if (counterDate && counterTime && counterReason?.trim()) {
        /* The decliner becomes the new requestedBy for the counter-proposal */
        const newRequestedBy: "customer" | "owner" = ownerApprovedOrDeclined ? "owner" : "customer";

        const approveToken = createApprovalToken({
          name, email, oldDate, oldTime,
          newDate: counterDate, newTime: counterTime,
          reason: counterReason, requestedBy: newRequestedBy, decision: "approve",
        });
        const newDeclineToken = createApprovalToken({
          name, email, oldDate, oldTime,
          newDate: counterDate, newTime: counterTime,
          reason: counterReason, requestedBy: newRequestedBy, decision: "decline",
        });

        const approveUrl    = `${appUrl}/confirm-reschedule?token=${approveToken}`;
        const newDeclineUrl = `${appUrl}/confirm-reschedule?token=${newDeclineToken}`;

        /* Send counter-proposal to original requester (now the approver) */
        await sendEmail(
          requestedBy === "customer" ? email : OWNER,
          `🔄 Gegenvorschlag: ${newRequestedBy === "owner" ? "moondesignz" : name} schlägt ${formatDate(counterDate)} um ${counterTime} Uhr vor`,
          counterProposalRequestEmail(name, email, oldDate, oldTime, counterDate, counterTime, counterReason, ownerApprovedOrDeclined, approveUrl, newDeclineUrl)
        );
        /* Send awaiting confirmation to the counter-proposer */
        await sendEmail(
          newRequestedBy === "owner" ? OWNER : email,
          `⏳ Gegenvorschlag gesendet – warte auf Bestätigung`,
          counterProposalAwaitingEmail(name, oldDate, oldTime, counterDate, counterTime, counterReason, ownerApprovedOrDeclined)
        );

        return NextResponse.json({ success: true, decision: "counter-proposal" });
      }

      /* ── Plain decline (no counter) ── */
      await sendEmail(
        requestedBy === "customer" ? email : OWNER,
        `❌ Dein Verschiebungsantrag wurde abgelehnt`,
        declineNotifyEmail(name, oldDate, oldTime, newDate, newTime, ownerApprovedOrDeclined, requestedBy === "customer" ? customerManageUrl : ownerManageUrl)
      );
      await sendEmail(
        ownerApprovedOrDeclined ? OWNER : email,
        `❌ Verschiebung abgelehnt – bestehender Termin bleibt`,
        declineConfirmEmail(name, oldDate, oldTime, ownerApprovedOrDeclined, ownerApprovedOrDeclined ? ownerManageUrl : customerManageUrl)
      );

      return NextResponse.json({ success: true, decision: "decline" });
    }

    return NextResponse.json({ error: "Unbekannte Entscheidung" }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    console.error("Bestätigungsfehler:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
