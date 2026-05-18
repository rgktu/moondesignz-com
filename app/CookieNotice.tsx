"use client";

import { useEffect, useState } from "react";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("moondesignz-cookie-notice") !== "ok");
  }, []);

  const close = () => {
    localStorage.setItem("moondesignz-cookie-notice", "ok");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{ position: "fixed", left: 20, right: 20, bottom: 20, zIndex: 100, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ maxWidth: 760, width: "100%", background: "#111", color: "#fff", borderRadius: 18, padding: "18px 20px", boxShadow: "0 18px 60px rgba(0,0,0,0.28)", display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center", pointerEvents: "auto" }}>
        <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", fontSize: 13, lineHeight: 1.55 }}>
          Diese Website verwendet keine Analyse- oder Marketing-Cookies. Angaben aus dem Kontakt- und Buchungsformular werden ausschließlich zur Bearbeitung deiner Anfrage genutzt. Mehr dazu in der <a href="/datenschutz" style={{ color: "#fff", fontWeight: 800, textDecoration: "underline" }}>Datenschutzerklärung</a>.
        </p>
        <button onClick={close} style={{ background: "#fff", color: "#111", border: "none", borderRadius: 100, padding: "11px 18px", fontSize: 13, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>
          Verstanden
        </button>
      </div>
    </div>
  );
}
