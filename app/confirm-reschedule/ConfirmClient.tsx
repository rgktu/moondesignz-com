"use client";

import { useState } from "react";

interface Props {
  token: string;
  name: string;
  oldDate: string;
  oldTime: string;
  newDate: string;
  newTime: string;
  reason: string;
  requestedBy: "customer" | "owner";
  decision: "approve" | "decline";
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

export default function ConfirmClient({ token, name, oldDate, oldTime, newDate, newTime, reason, requestedBy, decision }: Props) {
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState<{ ok: boolean; message: string } | null>(null);
  const [done, setDone]       = useState(false);

  const isApprove  = decision === "approve";
  const byCustomer = requestedBy === "customer";

  async function handleConfirm() {
    setLoading(true);
    try {
      const res  = await fetch("/api/confirm-reschedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Fehler aufgetreten" });
      } else {
        setDone(true);
        const msg = isApprove
          ? `Verschiebung genehmigt! ${byCustomer ? "Der Kunde" : "moondesignz"} erhält eine Bestätigung mit dem neuen Zoom-Link.`
          : `Verschiebung abgelehnt. ${byCustomer ? "Der Kunde" : "moondesignz"} wird benachrichtigt – der ursprüngliche Termin bleibt bestehen.`;
        setResult({ ok: true, message: msg });
      }
    } catch {
      setResult({ ok: false, message: "Netzwerkfehler – bitte versuche es erneut." });
    } finally {
      setLoading(false);
    }
  }

  const btnPrimary: React.CSSProperties = {
    background: isApprove ? "#111" : "#dc2626",
    color: "#fff", border: "none", borderRadius: 100,
    padding: "15px 32px", fontSize: 15, fontWeight: 800,
    cursor: loading ? "not-allowed" : "pointer",
    fontFamily: "inherit", opacity: loading ? 0.6 : 1,
  };
  const btnSecondary: React.CSSProperties = {
    background: "#f5f5f5", color: "#555", border: "1.5px solid #e5e5e5",
    borderRadius: 100, padding: "14px 28px", fontSize: 14, fontWeight: 700,
    cursor: "pointer", fontFamily: "inherit",
  };

  if (result) {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: 68, height: 68, borderRadius: "50%",
          background: result.ok ? "#f0fdf4" : "#fef2f2",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", fontSize: 30,
          color: result.ok ? "#22c55e" : "#dc2626",
        }}>
          {result.ok ? "✓" : "✕"}
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111", letterSpacing: -0.5 }}>
          {result.ok ? (done ? (isApprove ? "Genehmigt!" : "Abgelehnt!") : "Fertig") : "Fehler"}
        </h2>
        <p style={{ margin: "0 0 28px", color: "#666", fontSize: 15, lineHeight: 1.65 }}>{result.message}</p>
        {!result.ok && <button style={btnSecondary} onClick={() => setResult(null)}>Zurück</button>}
        {result.ok && (
          <a href="/" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "14px 28px", fontSize: 14, fontWeight: 800, textDecoration: "none", display: "inline-block" }}>
            Zur Startseite
          </a>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Request details */}
      <div style={{ marginBottom: 24 }}>
        <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1px" }}>
          Anfragender
        </p>
        <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>
          {byCustomer ? name : "moondesignz (du)"}
        </p>
      </div>

      <div style={{ background: "#f9f9f9", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {[
            ["Alter Termin", formatDate(oldDate)],
            ["Alte Uhrzeit", `${oldTime} Uhr`],
            ["Neuer Termin", formatDate(newDate)],
            ["Neue Uhrzeit", `${newTime} Uhr`],
          ].map(([label, value], i, arr) => (
            <div key={label} style={{ padding: "14px 18px", borderBottom: i < arr.length - 2 ? "1px solid #f0f0f0" : "none", borderRight: i % 2 === 0 ? "1px solid #f0f0f0" : "none" }}>
              <p style={{ margin: "0 0 3px", fontSize: 10, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1.2px" }}>{label}</p>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: i >= 2 ? "#22c55e" : "#111" }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "14px 18px", marginBottom: 28 }}>
        <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#ea580c", textTransform: "uppercase", letterSpacing: "1px" }}>Begründung</p>
        <p style={{ margin: 0, fontSize: 14, color: "#7c2d12", lineHeight: 1.65 }}>{reason}</p>
      </div>

      <div style={{ background: isApprove ? "#f0fdf4" : "#fef2f2", border: `1px solid ${isApprove ? "#bbf7d0" : "#fecaca"}`, borderRadius: 12, padding: "14px 18px", marginBottom: 28 }}>
        <p style={{ margin: 0, fontSize: 14, color: isApprove ? "#166534" : "#991b1b", lineHeight: 1.65 }}>
          {isApprove
            ? "✓ Du genehmigst die Verschiebung. Ein neues Zoom-Meeting wird erstellt und beide Parteien erhalten eine Bestätigung."
            : "✕ Du lehnst die Verschiebung ab. Der ursprüngliche Termin bleibt unverändert bestehen."}
        </p>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button style={btnPrimary} disabled={loading} onClick={handleConfirm}>
          {loading ? "Wird verarbeitet…" : isApprove ? "✓ Jetzt genehmigen" : "✕ Jetzt ablehnen"}
        </button>
      </div>
    </div>
  );
}
