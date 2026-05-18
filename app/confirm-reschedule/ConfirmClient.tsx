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
  const [loading, setLoading]         = useState(false);
  const [result, setResult]           = useState<{ ok: boolean; message: string; type?: string } | null>(null);
  const [showCounter, setShowCounter] = useState(false);
  const [counterDate, setCounterDate] = useState("");
  const [counterTime, setCounterTime] = useState("");
  const [counterReason, setCounterReason] = useState("");

  const isApprove  = decision === "approve";
  const byCustomer = requestedBy === "customer";

  /* min date = day after tomorrow (needs to be >24h from now) */
  const minDate = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString().slice(0, 10);

  async function handleAction(withCounter: boolean) {
    if (withCounter && (!counterDate || !counterTime || !counterReason.trim())) return;
    setLoading(true);
    try {
      const res = await fetch("/api/confirm-reschedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          ...(withCounter ? { counterDate, counterTime, counterReason } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Fehler aufgetreten" });
      } else {
        let msg: string;
        let type = "done";
        if (isApprove) {
          msg = `Verschiebung genehmigt! ${byCustomer ? "Der Kunde" : "moondesignz"} erhält eine Bestätigung mit dem neuen Zoom-Link.`;
        } else if (withCounter) {
          msg = `Gegenvorschlag gesendet! ${byCustomer ? "moondesignz" : "Der Kunde"} wird per E-Mail benachrichtigt und kann zustimmen oder erneut ablehnen.`;
          type = "counter";
        } else {
          msg = `Verschiebung abgelehnt. ${byCustomer ? "Der Kunde" : "moondesignz"} wird benachrichtigt – der ursprüngliche Termin bleibt bestehen.`;
        }
        setResult({ ok: true, message: msg, type });
      }
    } catch {
      setResult({ ok: false, message: "Netzwerkfehler – bitte versuche es erneut." });
    } finally {
      setLoading(false);
    }
  }

  /* ── Styles ── */
  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px", border: "1.5px solid #e5e5e5",
    borderRadius: 10, fontSize: 15, fontFamily: "inherit",
    color: "#111", background: "#fff", outline: "none", boxSizing: "border-box",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: 12, fontWeight: 700, color: "#555",
    textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 6,
  };
  const btnPrimary = (bg: string): React.CSSProperties => ({
    background: bg, color: "#fff", border: "none", borderRadius: 100,
    padding: "15px 30px", fontSize: 15, fontWeight: 800,
    cursor: loading ? "not-allowed" : "pointer",
    fontFamily: "inherit", opacity: loading ? 0.6 : 1,
  });
  const btnSecondary: React.CSSProperties = {
    background: "#f5f5f5", color: "#555", border: "1.5px solid #e5e5e5",
    borderRadius: 100, padding: "14px 26px", fontSize: 14, fontWeight: 700,
    cursor: "pointer", fontFamily: "inherit",
  };

  /* ── Result screen ── */
  if (result) {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: 68, height: 68, borderRadius: "50%",
          background: result.ok ? (result.type === "counter" ? "#eff6ff" : "#f0fdf4") : "#fef2f2",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", fontSize: 30,
          color: result.ok ? (result.type === "counter" ? "#3b82f6" : "#22c55e") : "#dc2626",
        }}>
          {result.ok ? (result.type === "counter" ? "🔄" : "✓") : "✕"}
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111", letterSpacing: -0.5 }}>
          {result.ok
            ? (isApprove ? "Genehmigt!" : result.type === "counter" ? "Gegenvorschlag gesendet!" : "Abgelehnt!")
            : "Fehler"}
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

  /* ── Appointment detail grid ── */
  const DetailGrid = () => (
    <div style={{ background: "#f9f9f9", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {([
          ["Alter Termin", formatDate(oldDate)],
          ["Alte Uhrzeit", `${oldTime} Uhr`],
          ["Vorgeschlagener Termin", formatDate(newDate)],
          ["Vorgeschlagene Uhrzeit", `${newTime} Uhr`],
        ] as [string, string][]).map(([label, value], i, arr) => (
          <div key={label} style={{ padding: "14px 18px", borderBottom: i < arr.length - 2 ? "1px solid #f0f0f0" : "none", borderRight: i % 2 === 0 ? "1px solid #f0f0f0" : "none" }}>
            <p style={{ margin: "0 0 3px", fontSize: 10, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1.2px" }}>{label}</p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: i >= 2 ? "#6366f1" : "#111" }}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const ReasonBox = () => (
    <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "14px 18px", marginBottom: 24 }}>
      <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 700, color: "#ea580c", textTransform: "uppercase", letterSpacing: "1px" }}>Begründung der Anfrage</p>
      <p style={{ margin: 0, fontSize: 14, color: "#7c2d12", lineHeight: 1.65 }}>{reason}</p>
    </div>
  );

  /* ── APPROVE view ── */
  if (isApprove) {
    return (
      <div>
        <div style={{ marginBottom: 20 }}>
          <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1px" }}>Angefragt von</p>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>{byCustomer ? name : "moondesignz"}</p>
        </div>
        <DetailGrid />
        <ReasonBox />
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "14px 18px", marginBottom: 24 }}>
          <p style={{ margin: 0, fontSize: 14, color: "#166534", lineHeight: 1.65 }}>
            ✓ Du genehmigst die Verschiebung. Ein neues Zoom-Meeting wird erstellt und beide Parteien erhalten eine Bestätigung per E-Mail.
          </p>
        </div>
        <button style={btnPrimary("#22c55e")} disabled={loading} onClick={() => handleAction(false)}>
          {loading ? "Wird verarbeitet…" : "✓ Jetzt genehmigen"}
        </button>
      </div>
    );
  }

  /* ── DECLINE view (with optional counter-proposal) ── */
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1px" }}>Angefragt von</p>
        <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>{byCustomer ? name : "moondesignz"}</p>
      </div>
      <DetailGrid />
      <ReasonBox />

      {!showCounter ? (
        /* ── Default decline options ── */
        <>
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: "14px 18px", marginBottom: 24 }}>
            <p style={{ margin: 0, fontSize: 14, color: "#991b1b", lineHeight: 1.65 }}>
              ✕ Du lehnst den Verschiebungsvorschlag ab. Der ursprüngliche Termin am <strong>{formatDate(oldDate)} um {oldTime} Uhr</strong> bleibt bestehen.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button style={btnPrimary("#dc2626")} disabled={loading} onClick={() => handleAction(false)}>
              {loading ? "Wird verarbeitet…" : "✕ Ablehnen"}
            </button>
            <button
              style={{ ...btnSecondary, background: "#eff6ff", color: "#3b82f6", borderColor: "#bfdbfe" }}
              onClick={() => setShowCounter(true)}
            >
              🔄 Ablehnen & eigenen Alternativtermin vorschlagen
            </button>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 12, color: "#bbb", textAlign: "center", lineHeight: 1.6 }}>
            Mit "Alternativtermin vorschlagen" kannst du den Vorschlag ablehnen und gleichzeitig einen eigenen Wunschtermin einreichen.
          </p>
        </>
      ) : (
        /* ── Counter-proposal form ── */
        <>
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "14px 18px", marginBottom: 20 }}>
            <p style={{ margin: 0, fontSize: 14, color: "#1d4ed8", lineHeight: 1.65 }}>
              🔄 Du lehnst den Vorschlag ab und machst einen eigenen Terminvorschlag. {byCustomer ? "moondesignz" : "Der Kunde"} kann dann zustimmen oder einen weiteren Gegenvorschlag machen.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Dein Wunschdatum *</label>
              <input
                type="date"
                value={counterDate}
                min={minDate}
                onChange={e => setCounterDate(e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Wunschuhrzeit *</label>
              <input
                type="time"
                value={counterTime}
                onChange={e => setCounterTime(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Begründung / Kommentar *</label>
            <textarea
              value={counterReason}
              onChange={e => setCounterReason(e.target.value)}
              placeholder="Erkläre kurz, warum dieser Termin besser passt…"
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              style={btnPrimary("#3b82f6")}
              disabled={!counterDate || !counterTime || !counterReason.trim() || loading}
              onClick={() => handleAction(true)}
            >
              {loading ? "Wird gesendet…" : "🔄 Gegenvorschlag senden"}
            </button>
            <button
              style={btnSecondary}
              onClick={() => { setShowCounter(false); setCounterDate(""); setCounterTime(""); setCounterReason(""); }}
            >
              Zurück
            </button>
          </div>
        </>
      )}
    </div>
  );
}
