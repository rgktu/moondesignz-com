"use client";

import { useState } from "react";

interface Props {
  token: string;
  name: string;
  email: string;
  date: string;
  time: string;
  role: "customer" | "owner";
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  const months = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  return `${parseInt(d)}. ${months[parseInt(m) - 1]} ${y}`;
}

export default function ManageBookingClient({ token, name, date, time, role }: Props) {
  const [view, setView]       = useState<"home" | "cancel" | "reschedule">("home");
  const [reason, setReason]   = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState<{ ok: boolean; message: string } | null>(null);

  const isOwner = role === "owner";
  const fd      = formatDate(date);

  async function submit(action: "cancel" | "reschedule") {
    if (!reason.trim()) return;
    if (action === "reschedule" && (!newDate || !newTime)) return;
    setLoading(true);
    try {
      const res  = await fetch("/api/manage-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action, reason, newDate: newDate || undefined, newTime: newTime || undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Fehler aufgetreten" });
      } else {
        const msg = action === "cancel"
          ? "Termin erfolgreich storniert. Du erhältst gleich eine Bestätigungs-E-Mail."
          : `Dein Verschiebungsantrag wurde gesendet. Die andere Partei muss zustimmen – du erhältst eine E-Mail sobald eine Entscheidung getroffen wurde.`;
        setResult({ ok: true, message: msg });
      }
    } catch {
      setResult({ ok: false, message: "Netzwerkfehler – bitte versuche es erneut." });
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px", border: "1.5px solid #e5e5e5", borderRadius: 10,
    fontSize: 14, fontFamily: "inherit", color: "#111", background: "#fff",
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: 12, fontWeight: 700, color: "#555",
    textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 6,
  };
  const btnPrimary: React.CSSProperties = {
    background: "#111", color: "#fff", border: "none", borderRadius: 100,
    padding: "14px 28px", fontSize: 14, fontWeight: 800, cursor: "pointer",
    fontFamily: "inherit", opacity: loading ? 0.6 : 1,
  };
  const btnSecondary: React.CSSProperties = {
    background: "#fff", color: "#555", border: "1.5px solid #e5e5e5", borderRadius: 100,
    padding: "13px 26px", fontSize: 14, fontWeight: 700, cursor: "pointer",
    fontFamily: "inherit",
  };
  const btnDanger: React.CSSProperties = {
    background: "#fef2f2", color: "#dc2626", border: "1.5px solid #fecaca", borderRadius: 100,
    padding: "14px 28px", fontSize: 14, fontWeight: 800, cursor: "pointer",
    fontFamily: "inherit",
  };

  if (result) {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: result.ok ? "#f0fdf4" : "#fef2f2",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", fontSize: 28,
        }}>
          {result.ok ? "✓" : "✕"}
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: 22, fontWeight: 800, color: "#111", letterSpacing: -0.5 }}>
          {result.ok ? (view === "cancel" ? "Storniert!" : "Antrag gesendet!") : "Fehler"}
        </h2>
        <p style={{ margin: "0 0 28px", color: "#666", fontSize: 15, lineHeight: 1.65 }}>{result.message}</p>
        {!result.ok && (
          <button style={btnSecondary} onClick={() => { setResult(null); }}>Zurück</button>
        )}
        {result.ok && (
          <a href="/" style={{ ...btnPrimary, textDecoration: "none", display: "inline-block" }}>
            Zur Startseite
          </a>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Appointment details */}
      <div style={{ background: "#f9f9f9", borderRadius: 14, overflow: "hidden", marginBottom: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {[["Name", name], ["Datum", fd], ["Uhrzeit", `${time} Uhr`], ["Format", "Zoom Video-Call"]].map(([label, value], i, arr) => (
            <div key={label} style={{ padding: "14px 18px", borderBottom: i < arr.length - 2 ? "1px solid #f0f0f0" : "none", borderRight: i % 2 === 0 ? "1px solid #f0f0f0" : "none" }}>
              <p style={{ margin: "0 0 3px", fontSize: 10, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "1.2px" }}>{label}</p>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111" }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {view === "home" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: "0 0 4px", fontSize: 14, color: "#888", lineHeight: 1.6 }}>
            {isOwner
              ? "Du kannst diesen Termin stornieren oder auf einen anderen Zeitpunkt verschieben (nur bis 24 Stunden vorher möglich)."
              : "Du kannst deinen Termin stornieren oder auf einen anderen Zeitpunkt verschieben (nur bis 24 Stunden vorher möglich)."}
          </p>
          <button style={{ ...btnPrimary, textAlign: "center" }} onClick={() => setView("reschedule")}>
            🔄 Termin verschieben
          </button>
          <button style={btnDanger} onClick={() => setView("cancel")}>
            ✕ Termin stornieren
          </button>
          <p style={{ margin: "8px 0 0", fontSize: 12, color: "#bbb", textAlign: "center", lineHeight: 1.6 }}>
            Weniger als 24 Stunden? Schreib uns: <a href="mailto:support@moondesignz.eu" style={{ color: "#888" }}>support@moondesignz.eu</a>
          </p>
        </div>
      )}

      {view === "cancel" && (
        <div>
          <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 800, color: "#111", letterSpacing: -0.4 }}>Termin stornieren</h3>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Begründung *</label>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Bitte erkläre kurz, warum du stornieren möchtest…"
              rows={4}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={btnDanger} disabled={!reason.trim() || loading} onClick={() => submit("cancel")}>
              {loading ? "Wird gesendet…" : "Jetzt stornieren"}
            </button>
            <button style={btnSecondary} onClick={() => { setView("home"); setReason(""); }}>Abbrechen</button>
          </div>
        </div>
      )}

      {view === "reschedule" && (
        <div>
          <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 800, color: "#111", letterSpacing: -0.4 }}>Termin verschieben</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Neues Datum *</label>
              <input
                type="date"
                value={newDate}
                onChange={e => setNewDate(e.target.value)}
                min={new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString().slice(0, 10)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Neue Uhrzeit *</label>
              <input
                type="time"
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Begründung *</label>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Bitte erkläre kurz, warum du verschieben möchtest…"
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={btnPrimary}
              disabled={!reason.trim() || !newDate || !newTime || loading}
              onClick={() => submit("reschedule")}
            >
              {loading ? "Wird gesendet…" : "Termin verschieben"}
            </button>
            <button style={btnSecondary} onClick={() => { setView("home"); setReason(""); setNewDate(""); setNewTime(""); }}>Abbrechen</button>
          </div>
        </div>
      )}
    </div>
  );
}
