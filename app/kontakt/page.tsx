import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Kontakt – moondesignz Webdesign Frankfurt",
  description:
    "Kontakt aufnehmen mit moondesignz: Schreib eine Nachricht oder buch direkt ein kostenloses Erstgespräch. Webdesign Frankfurt – schnelle Antwort, direkter Kontakt.",
  alternates: { canonical: "/kontakt" },
  openGraph: {
    title: "Kontakt – moondesignz Webdesign Frankfurt",
    description: "Direkt Kontakt aufnehmen mit moondesignz. Kostenloses Erstgespräch buchen oder Nachricht schreiben.",
    url: "https://moondesignz.eu/kontakt",
    locale: "de_DE",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://moondesignz.eu/kontakt",
      url: "https://moondesignz.eu/kontakt",
      name: "Kontakt – moondesignz Webdesign Frankfurt",
      description: "Kontaktseite von moondesignz. Direkter Kontakt für Webdesign-Anfragen in Frankfurt.",
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
        { "@type": "ListItem", position: 2, name: "Kontakt", item: "https://moondesignz.eu/kontakt" },
      ]},
    },
  ],
};

export default function KontaktPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Kontakt" />

      <main style={{ padding: "72px 24px 100px", maxWidth: 760, margin: "0 auto" }}>
        <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
          Direkter Kontakt
        </p>
        <h1 style={{ fontSize: "clamp(28px,5vw,54px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, margin: "0 0 20px", color: "#0a0a0a" }}>
          Lass uns über dein Projekt sprechen
        </h1>
        <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, margin: "0 0 52px" }}>
          Kein Ticketsystem, kein Support-Team. Du schreibst direkt mit mir – Göktu Sen, Webentwickler aus Frankfurt am Main. Ich antworte innerhalb von wenigen Stunden.
        </p>

        {/* ── Kontakt-Karten ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 48 }}>
          {/* Erstgespräch */}
          <div style={{ background: "#111", borderRadius: 20, padding: "32px 28px", color: "#fff" }}>
            <div style={{ fontSize: 28, marginBottom: 14 }}>💬</div>
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px", color: "#fff" }}>Kostenloses Erstgespräch</h2>
            <p style={{ fontSize: 14, color: "#888", lineHeight: 1.65, margin: "0 0 20px" }}>
              20 Minuten per Zoom. Wir besprechen dein Projekt, klären Kosten und nächste Schritte – unverbindlich.
            </p>
            <Link href="/#termin" style={{ display: "inline-block", background: "#fff", color: "#111", borderRadius: 100, padding: "11px 22px", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
              Termin buchen →
            </Link>
          </div>

          {/* E-Mail */}
          <div style={{ background: "#fff", borderRadius: 20, padding: "32px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 28, marginBottom: 14 }}>✉️</div>
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px", color: "#0a0a0a" }}>Per E-Mail schreiben</h2>
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.65, margin: "0 0 20px" }}>
              Lieber erstmal schreiben? Kein Problem. Beschreib kurz dein Projekt und ich melde mich schnellstmöglich.
            </p>
            <a href="mailto:info@moondesignz.eu" style={{ display: "inline-block", background: "#111", color: "#fff", borderRadius: 100, padding: "11px 22px", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
              info@moondesignz.eu →
            </a>
          </div>
        </div>

        {/* ── Kontaktformular Link ── */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "32px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.06)", marginBottom: 48 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px", color: "#0a0a0a" }}>Kontaktformular nutzen</h2>
          <p style={{ fontSize: 15, color: "#666", lineHeight: 1.7, margin: "0 0 20px" }}>
            Das Kontaktformular findest du direkt auf der Startseite im Kontakt-Bereich. Dort kannst du mir eine strukturierte Nachricht mit Projektbeschreibung schicken.
          </p>
          <Link href="/#kontakt" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none", background: "#f4f4f4", borderRadius: 100, padding: "10px 20px", display: "inline-block" }}>
            Zum Kontaktformular →
          </Link>
        </div>

        {/* ── Infos ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {[
            { label: "Standort", value: "Frankfurt am Main, Hessen" },
            { label: "Telefon", value: "+49 176 21175016" },
            { label: "E-Mail", value: "info@moondesignz.eu" },
            { label: "Antwortzeit", value: "In der Regel < 4 Stunden" },
          ].map((item) => (
            <div key={item.label} style={{ background: "#fff", borderRadius: 14, padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
              <p style={{ margin: "0 0 6px", fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</p>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#111" }}>{item.value}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "32px 24px", background: "#f4f4f4" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#888" }}>© 2026 moondesignz – Webdesign Frankfurt</p>
          <div style={{ display: "flex", gap: 20 }}>
            {[["Leistungen", "/leistungen"], ["Über mich", "/ueber-mich"], ["Impressum", "/impressum"], ["Datenschutz", "/datenschutz"]].map(([l, h]) => (
              <Link key={l} href={h} style={{ fontSize: 13, color: "#888", textDecoration: "none" }}>{l}</Link>
            ))}
          </div>
        </div>
      </footer>
      <CookieNotice />
    </div>
  );
}
