import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

function readImageB64(filename: string): string {
  return fs.readFileSync(path.join(process.cwd(), "public", filename)).toString("base64");
}

function emailAttachments() {
  return [
    { content: readImageB64("Moondesignz.png"),  filename: "logo.png",   content_type: "image/png", content_id: "email-logo"   },
    { content: readImageB64("email-banner.png"), filename: "banner.png", content_type: "image/png", content_id: "email-banner" },
  ];
}

async function sendEmail(to: string, subject: string, html: string, required = false) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "moondesignz <noreply@moondesignz.eu>",
      reply_to: "support@moondesignz.eu",
      to,
      subject,
      html,
      attachments: emailAttachments(),
    }),
  });
  if (!res.ok) {
    const err = await res.json();
    if (required) throw new Error(`E-Mail konnte nicht gesendet werden: ${JSON.stringify(err)}`);
    console.error("Resend (optional):", JSON.stringify(err));
  }
}

const LOGO   = "cid:email-logo";
const BANNER = "cid:email-banner";

function wrap(content: string) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 20px 48px;"><tr><td align="center">
<table width="580" cellpadding="0" cellspacing="0" style="max-width:580px;width:100%;">
  ${content}
</table></td></tr></table></body></html>`;
}

function header(badgeColor: string, badgeText: string) {
  return `
  <tr><td style="line-height:0;border-radius:20px 20px 0 0;overflow:hidden;">
    <img src="${BANNER}" width="580" alt="" style="width:100%;display:block;border-radius:20px 20px 0 0;" />
  </td></tr>
  <tr><td style="background:#fff;padding:18px 32px;border-bottom:1px solid #f0f0f0;">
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

function footer() {
  return `<tr><td style="background:#f9f9f9;border:1px solid #f0f0f0;border-top:none;border-radius:0 0 20px 20px;padding:18px 32px;text-align:center;">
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

function confirmationEmail(name: string, message: string) {
  const safe = message.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return wrap(`
  ${header("#22c55e", "✓ Nachricht erhalten")}
  <tr><td style="background:#fff;padding:36px 32px 32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 8px;font-size:26px;font-weight:800;color:#111;letter-spacing:-0.8px;">Hey ${name}! 👋</p>
    <p style="margin:0 0 28px;font-size:15px;color:#666;line-height:1.65;">Danke für deine Nachricht! Ich habe sie erhalten und melde mich so schnell wie möglich bei dir.</p>
    <div style="background:#f9f9f9;border-radius:14px;padding:20px 24px;margin-bottom:24px;">
      <p style="margin:0 0 10px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">Deine Nachricht</p>
      <p style="margin:0;font-size:14px;color:#555;line-height:1.75;white-space:pre-wrap;">${safe}</p>
    </div>
    <div style="background:#f9f9f9;border-radius:14px;padding:18px 22px;">
      <p style="margin:0 0 12px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">Was passiert als Nächstes?</p>
      ${["Ich lese deine Nachricht sorgfältig", "Ich melde mich persönlich bei dir", "Wir besprechen dein Projekt"].map(t =>
        `<p style="margin:7px 0;font-size:13px;color:#555;"><span style="color:#22c55e;font-weight:900;">✓</span>&nbsp; ${t}</p>`
      ).join("")}
    </div>
  </td></tr>
  ${footer()}`);
}

function ownerEmail(name: string, email: string, message: string) {
  const safe = message.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return wrap(`
  ${header("#6366f1", "✉️ Neue Anfrage")}
  <tr><td style="background:#fff;padding:32px;border-left:1px solid #f0f0f0;border-right:1px solid #f0f0f0;">
    <p style="margin:0 0 6px;font-size:22px;font-weight:800;color:#111;letter-spacing:-0.5px;">Neue Kontaktanfrage</p>
    <p style="margin:0 0 24px;font-size:14px;color:#888;">Jemand hat dir eine Nachricht über das Kontaktformular geschickt.</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:14px;overflow:hidden;margin-bottom:12px;">
      ${detailRow("Name", name)}
      ${detailRow("E-Mail", email)}
      <tr><td style="padding:14px 20px;">
        <p style="margin:0 0 6px;font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1.2px;">Nachricht</p>
        <p style="margin:0;font-size:14px;color:#444;line-height:1.75;white-space:pre-wrap;">${safe}</p>
      </td></tr>
    </table>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
      <tr><td align="center">
        <a href="mailto:${email}?subject=Re:%20Deine%20Anfrage%20bei%20moondesignz" style="display:inline-block;background:#111;color:#fff;text-decoration:none;border-radius:100px;padding:15px 36px;font-size:14px;font-weight:800;box-shadow:0 4px 20px rgba(0,0,0,0.15);">
          ✉️ Direkt antworten an ${name} →
        </a>
      </td></tr>
    </table>
  </td></tr>
  ${footer()}`);
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Alle Felder ausfüllen" }, { status: 400 });
    }

    await sendEmail(
      email,
      `✅ Deine Nachricht bei moondesignz ist angekommen`,
      confirmationEmail(name, message)
    );

    await sendEmail(
      "info@moondesignz.eu",
      `✉️ Neue Kontaktanfrage von ${name}`,
      ownerEmail(name, email, message),
      true
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    console.error("Kontaktfehler:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
