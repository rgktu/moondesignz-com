import { verifyApprovalToken, isWithin24h } from "../lib/booking-token";
import ConfirmClient from "./ConfirmClient";

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

function card(children: React.ReactNode) {
  return (
    <div style={{ minHeight: "100vh", background: "#f4f4f4", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "48px 20px 80px", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 520 }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 36 }}>
          <img src="/Moondesignz.png" alt="moondesignz Logo - Webdesign Frankfurt und guenstige Webseiten kaufen" title="moondesignz - Webseiten kaufen Frankfurt" style={{ width: 36, height: 36, borderRadius: 8, objectFit: "contain" }} />
          <span style={{ fontWeight: 800, fontSize: 16, color: "#111", letterSpacing: -0.4 }}>moondesignz</span>
        </a>
        <div style={{ background: "#fff", borderRadius: 20, padding: "36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default async function ConfirmReschedulePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return card(
      <>
        <p style={{ margin: "0 0 12px", fontSize: 28 }}>🔗</p>
        <h1 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111" }}>Kein Link gefunden</h1>
        <p style={{ margin: "0 0 24px", color: "#666", fontSize: 15, lineHeight: 1.65 }}>
          Bitte öffne den Link direkt aus deiner E-Mail.
        </p>
        <a href="/" style={{ color: "#888", fontSize: 13 }}>← Zur Startseite</a>
      </>
    );
  }

  const payload = verifyApprovalToken(token);

  if (!payload) {
    return card(
      <>
        <p style={{ margin: "0 0 12px", fontSize: 28 }}>⚠️</p>
        <h1 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111" }}>Ungültiger Link</h1>
        <p style={{ margin: "0 0 24px", color: "#666", fontSize: 15, lineHeight: 1.65 }}>
          Dieser Link ist ungültig. Bitte nutze den Link direkt aus deiner E-Mail.
        </p>
        <a href="mailto:support@moondesignz.eu" style={{ color: "#555", fontSize: 13, fontWeight: 600 }}>support@moondesignz.eu</a>
      </>
    );
  }

  if (isWithin24h(payload.oldDate, payload.oldTime)) {
    return card(
      <>
        <p style={{ margin: "0 0 12px", fontSize: 28 }}>⏰</p>
        <h1 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111" }}>Zu kurzfristig</h1>
        <p style={{ margin: "0 0 24px", color: "#666", fontSize: 15, lineHeight: 1.65 }}>
          Der Termin am <strong>{formatDate(payload.oldDate)}</strong> um <strong>{payload.oldTime} Uhr</strong> ist weniger als 24 Stunden entfernt. Änderungen sind nicht mehr möglich.
        </p>
        <p style={{ margin: 0, color: "#888", fontSize: 14 }}>
          Dringende Fragen: <a href="mailto:support@moondesignz.eu" style={{ color: "#555", fontWeight: 600 }}>support@moondesignz.eu</a>
        </p>
      </>
    );
  }

  const isApprove  = payload.decision === "approve";
  const byCustomer = payload.requestedBy === "customer";

  const headline = isApprove
    ? (byCustomer ? "Verschiebungsantrag genehmigen" : "Terminverschiebung genehmigen")
    : (byCustomer ? "Verschiebungsantrag annehmen oder ablehnen" : "Terminverschiebung annehmen oder ablehnen");

  const subtext = isApprove
    ? (byCustomer ? `${payload.name} möchte den Termin verschieben. Genehmigst du?` : "moondesignz möchte den Termin verschieben. Genehmigst du?")
    : (byCustomer ? `${payload.name} hat einen Termin vorgeschlagen. Du kannst zustimmen, ablehnen oder einen eigenen Alternativtermin vorschlagen.` : "moondesignz hat einen Termin vorgeschlagen. Du kannst zustimmen, ablehnen oder einen eigenen Alternativtermin vorschlagen.");

  return card(
    <>
      <h1 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: "#111", letterSpacing: -0.5 }}>{headline}</h1>
      <p style={{ margin: "0 0 28px", color: "#888", fontSize: 14 }}>{subtext}</p>
      <ConfirmClient
        token={token}
        name={payload.name}
        oldDate={payload.oldDate}
        oldTime={payload.oldTime}
        newDate={payload.newDate}
        newTime={payload.newTime}
        reason={payload.reason}
        requestedBy={payload.requestedBy}
        decision={payload.decision}
      />
    </>
  );
}
