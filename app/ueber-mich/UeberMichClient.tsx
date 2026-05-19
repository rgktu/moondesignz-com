"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CookieNotice from "../CookieNotice";

const cardShadow = "0 4px 20px rgba(0,0,0,0.06)";

export default function UeberMich() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll("[data-anim]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("anim-in", e.isIntersecting)),
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const navLinkStyle: React.CSSProperties = {
    fontSize: 14, color: "#555", textDecoration: "none", fontWeight: 500,
  };
  const mobileNavLinkStyle: React.CSSProperties = {
    display: "block", padding: "14px 16px", fontSize: 15, fontWeight: 600,
    color: "#111", textDecoration: "none", borderRadius: 10,
  };

  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(244,244,244,0.88)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 17, letterSpacing: -0.5, textDecoration: "none", color: "#111" }}>
            <Image src="/Moondesignz.png" alt="moondesignz Logo - Webentwickler Frankfurt für günstige Webseiten" title="moondesignz - Webdesign Frankfurt" width={40} height={40} priority sizes="40px" style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain", display: "block" }} />
            <span>moondesignz</span>
          </Link>

          {/* Desktop links */}
          <div className="mob-hide" style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <Link href="/#leistungen" style={navLinkStyle}>Leistungen</Link>
            <Link href="/#portfolio" style={navLinkStyle}>Referenzen</Link>
            <Link href="/ueber-mich" style={{ ...navLinkStyle, color: "#111", fontWeight: 700 }}>Über mich</Link>
            <Link href="/#kontakt" style={navLinkStyle}>Kontakt</Link>
          </div>
          <Link href="/#termin" className="mob-hide" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "12px 22px", fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
            💬 Termin buchen
          </Link>

          {/* Hamburger */}
          <button
            className="mob-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: menuOpen ? "#111" : "#fff", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 10, width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all .2s" }}
          >
            <span style={{ fontSize: 18, color: menuOpen ? "#fff" : "#111", lineHeight: 1 }}>{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "10px 14px 16px", display: "flex", flexDirection: "column", gap: 2, background: "rgba(244,244,244,0.97)" }}>
            {[
              { label: "Leistungen", href: "/#leistungen" },
              { label: "Referenzen", href: "/#portfolio" },
              { label: "Über mich", href: "/ueber-mich" },
              { label: "Kontakt", href: "/#kontakt" },
              { label: "FAQ", href: "/#faq" },
            ].map((item) => (
              <Link key={item.label} href={item.href} style={mobileNavLinkStyle} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/#termin" style={{ display: "block", margin: "6px 0 0", background: "#111", color: "#fff", borderRadius: 12, padding: "14px 18px", fontSize: 15, fontWeight: 700, textDecoration: "none", textAlign: "center" }} onClick={() => setMenuOpen(false)}>
              💬 Kostenloses Erstgespräch buchen
            </Link>
          </div>
        )}
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>

        {/* ── HERO ── */}
        <section className="resp-um-hero" style={{ padding: "72px 0 56px", display: "grid", gridTemplateColumns: "1fr 400px", gap: 56, alignItems: "center" }}>

          {/* Left – Text */}
          <div data-anim="left">
            <div data-anim="up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 500, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 28 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "pulse-dot 2s ease infinite" }} />
              Verfügbar für neue Projekte
            </div>
            <h1 data-anim="up" style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, margin: "0 0 20px", color: "#0a0a0a", transitionDelay: "0.08s" }}>
              Webentwickler<br />aus Frankfurt –<br />mit Fokus auf<br />Ergebnisse.
            </h1>
            <p data-anim="up" style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 460, margin: "0 0 32px", transitionDelay: "0.16s" }}>
              Ich bin Göktu Sen, Webentwickler und Designer aus Frankfurt am Main. Ich entwickle KI-gestützte Websites und digitale Lösungen, die nicht nur gut aussehen – sondern echten Umsatz bringen.
            </p>
            <div data-anim="up" style={{ display: "flex", gap: 12, flexWrap: "wrap", transitionDelay: "0.24s" }}>
              <Link href="/#termin" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "13px 26px", fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
                💬 Kostenloses Erstgespräch
              </Link>
              <Link href="/#portfolio" style={{ background: "#fff", color: "#111", borderRadius: 100, padding: "13px 26px", fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, boxShadow: cardShadow }}>
                Meine Projekte →
              </Link>
            </div>
          </div>

          {/* Right – Photo */}
          <div data-anim="right" className="resp-um-photo-wrap" style={{ position: "relative", transitionDelay: "0.12s" }}>
            <div className="resp-um-photo" style={{ position: "relative", borderRadius: 24, overflow: "hidden", width: 400, height: 500, boxShadow: "0 24px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)" }}>
              <Image
                src="/Webseiten die Skalieren, mit Top SEO.jpg"
                alt="Göktu Sen - Webentwickler in Frankfurt für Webseiten kaufen, SEO und günstige Websites"
                title="Webentwickler Frankfurt - Webseiten kaufen mit SEO"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 400px"
                style={{ objectFit: "cover", objectPosition: "8% 25%", display: "block" }}
              />
            </div>
            {/* Floating badge */}
            <div data-anim="zoom" className="resp-um-badge" style={{ position: "absolute", bottom: -16, left: -20, background: "#fff", borderRadius: 16, padding: "13px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: 12, transitionDelay: "0.32s" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🚀</div>
              <div>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 13, color: "#111" }}>30+ Projekte</p>
                <p style={{ margin: 0, fontSize: 11, color: "#aaa" }}>erfolgreich umgesetzt</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS STRIP ── */}
        <section style={{ padding: "48px 0 72px" }}>
          <div data-anim="zoom" style={{ background: "#fff", borderRadius: 20, padding: "28px 32px", boxShadow: cardShadow }}>
            <div className="resp-um-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
              {[
                { num: "30+",        label: "Projekte umgesetzt" },
                { num: "100%",       label: "Kundenzufriedenheit" },
                { num: "< 2h",       label: "Reaktionszeit" },
                { num: "Frankfurt",  label: "Standort" },
              ].map((s, i) => (
                <div key={i} data-anim="up" style={{ textAlign: "center", borderRight: i < 3 ? "1px solid #f0f0f0" : "none", padding: "8px 12px", transitionDelay: `${i * 0.08}s` }}>
                  <p style={{ fontSize: "clamp(20px,2.8vw,34px)", fontWeight: 900, letterSpacing: -1, margin: "0 0 4px", color: "#111" }}>{s.num}</p>
                  <p style={{ fontSize: 13, color: "#888", margin: 0, fontWeight: 500 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ÜBER MICH STORY ── */}
        <section className="resp-um-story" style={{ padding: "0 0 72px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>

          <div data-anim="left" style={{ background: "#fff", borderRadius: 24, padding: "32px", boxShadow: cardShadow }}>
            <p style={{ fontSize: 10, fontWeight: 800, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>Mein Ansatz</p>
            <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, margin: "0 0 16px", lineHeight: 1.2, color: "#0a0a0a" }}>
              Nicht nur schön –<br />sondern wirksam.
            </h2>
            <p style={{ fontSize: 15, color: "#666", lineHeight: 1.75, margin: "0 0 16px" }}>
              Viele Websites sehen gut aus, bringen aber keine Kunden. Ich kombiniere modernes Design mit klarer Strategie und KI-gestützten Prozessen – damit deine Website nicht nur beeindruckt, sondern konvertiert.
            </p>
            <p style={{ fontSize: 15, color: "#666", lineHeight: 1.75, margin: 0 }}>
              Als Solo-Freelancer bekommst du keinen Account Manager und keine versteckten Kosten – sondern direkte Kommunikation, volle Transparenz und 100 % Fokus auf dein Projekt.
            </p>
          </div>

          <div data-anim="right" style={{ display: "flex", flexDirection: "column", gap: 14, transitionDelay: "0.12s" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: "22px 24px", boxShadow: cardShadow }}>
              <p style={{ fontSize: 10, fontWeight: 800, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 14px" }}>Was ich mache</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: "🎨", title: "Webdesign & UI/UX",      sub: "Custom Designs die konvertieren" },
                  { icon: "⚡", title: "Webentwicklung",          sub: "Next.js, React, TypeScript" },
                  { icon: "🤖", title: "KI-gestützte Prozesse",  sub: "Automatisierung & smarte Tools" },
                  { icon: "🔍", title: "SEO & Performance",       sub: "Sichtbarkeit & Ladezeit" },
                  { icon: "📈", title: "Conversion Optimierung",  sub: "Mehr Leads aus bestehendem Traffic" },
                ].map((s, i) => (
                  <div key={s.title} data-anim="up" style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: "#f9f9f9", borderRadius: 12, transitionDelay: `${i * 0.06}s` }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{s.icon}</span>
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#111" }}>{s.title}</p>
                      <p style={{ margin: 0, fontSize: 12, color: "#aaa" }}>{s.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 0 96px" }}>
          <div data-anim="zoom" className="resp-um-cta" style={{ background: "#111", borderRadius: 24, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 320px", height: 310 }}>
            <div data-anim="left" style={{ padding: "36px 44px 34px 72px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
              <p style={{ color: "#555", fontSize: 14, fontWeight: 600, margin: 0 }}>Lass uns reden</p>
              <h2 style={{ color: "#fff", fontSize: "clamp(28px,3.7vw,44px)", fontWeight: 800, letterSpacing: -1.2, margin: 0, lineHeight: 1.08 }}>
                Bereit für eine Website,<br />die wirklich funktioniert?
              </h2>
              <p style={{ color: "#666", fontSize: 14, margin: 0 }}>20 Minuten Erstgespräch · kostenlos · unverbindlich</p>
              <div style={{ marginTop: 8 }}>
                <Link href="/#termin" style={{ background: "#fff", color: "#111", borderRadius: 100, padding: "13px 26px", fontSize: 14, fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 4px 18px rgba(0,0,0,0.3)" }}>
                  💬 Termin buchen →
                </Link>
              </div>
            </div>
            <div className="resp-um-cta-img" style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
              <Image
                src="/Frankfurt Webseiten kaufen.png"
                alt="Göktu Sen im Anzug - Webseiten kaufen Frankfurt, günstige Website erstellen lassen"
                title="Webseiten kaufen Frankfurt - günstige Website erstellen lassen"
                width={433}
                height={577}
                sizes="(max-width: 900px) 100vw, 380px"
                loading="lazy"
                style={{ position: "relative", width: "118%", height: "120%", objectFit: "contain", objectPosition: "center bottom", display: "block", filter: "drop-shadow(0 18px 30px rgba(255,255,255,0.22)) drop-shadow(0 18px 34px rgba(0,0,0,0.22))", animation: "none" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(17,17,17,0.55) 0%, transparent 55%)" }} />
            </div>
          </div>
        </section>

      </div>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.06)", padding: "24px 20px", background: "#f4f4f4" }}>
        <div className="resp-footer" style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontWeight: 800, color: "#111", fontSize: 15 }}>moondesignz</span>
          <span style={{ fontSize: 13, color: "#aaa" }}>© 2026 moondesignz. Alle Rechte vorbehalten.</span>
          <div className="resp-footer-links" style={{ display: "flex", gap: 18 }}>
            {[
              { label: "Impressum für moondesignz",  href: "/impressum" },
              { label: "Datenschutz auf Über mich", href: "/datenschutz" },
              { label: "Cookie Hinweise Über mich",    href: "/cookies" },
            ].map(l => (
              <a key={l.label} href={l.href} style={{ color: "#aaa", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>{l.label}</a>
            ))}
          </div>
        </div>
      </footer>

      <CookieNotice />
    </div>
  );
}
