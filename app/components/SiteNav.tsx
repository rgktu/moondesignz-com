"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { label: "Leistungen",    href: "/leistungen" },
  { label: "Referenzen",    href: "/referenzen" },
  { label: "Über mich",     href: "/ueber-mich" },
  { label: "Kontakt",       href: "/kontakt" },
  { label: "Erstgespräch",  href: "/#termin" },
];

export default function SiteNav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  const linkStyle = (label: string): React.CSSProperties => ({
    fontSize: 14,
    color: active === label ? "#111" : "#555",
    fontWeight: active === label ? 700 : 500,
    textDecoration: "none",
  });

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(244,244,244,0.88)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0,0,0,0.06)",
      padding: "0 24px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 17, letterSpacing: -0.5, textDecoration: "none", color: "#111" }}>
          <img src="/Moondesignz.png" alt="moondesignz Logo" style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain" }} />
          moondesignz
        </Link>

        {/* Desktop */}
        <div className="mob-hide" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {LINKS.map((l) => (
            <Link key={l.label} href={l.href} style={linkStyle(l.label)}>{l.label}</Link>
          ))}
        </div>
        <Link href="/#termin" className="mob-hide" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "12px 22px", fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
          💬 Termin buchen
        </Link>

        {/* Hamburger */}
        <button className="mob-hamburger" onClick={() => setOpen(!open)}
          style={{ background: open ? "#111" : "#fff", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 10, width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
          <span style={{ fontSize: 18, color: open ? "#fff" : "#111", lineHeight: 1 }}>{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "10px 14px 16px", display: "flex", flexDirection: "column", gap: 2, background: "rgba(244,244,244,0.97)" }}>
          {LINKS.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)}
              style={{ display: "block", padding: "14px 16px", fontSize: 15, fontWeight: active === l.label ? 700 : 600, color: "#111", textDecoration: "none", borderRadius: 10 }}>
              {l.label}
            </Link>
          ))}
          <div style={{ height: 1, background: "rgba(0,0,0,0.07)", margin: "8px 0" }} />
          <Link href="/#termin" onClick={() => setOpen(false)}
            style={{ display: "block", background: "#111", color: "#fff", borderRadius: 12, padding: "14px 18px", fontSize: 15, fontWeight: 700, textDecoration: "none", textAlign: "center" }}>
            💬 Kostenloses Erstgespräch buchen
          </Link>
        </div>
      )}
    </nav>
  );
}
