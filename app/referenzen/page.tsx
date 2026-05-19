import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign Referenzen – Projekte & Kundenprojekte Frankfurt | moondesignz",
  description:
    "Webdesign Referenzen von moondesignz: echte Kundenprojekte aus Frankfurt und digital. Websites für Gastronomie, SaaS, Facility-Services und mehr. Jetzt alle Projekte ansehen.",
  alternates: { canonical: "/referenzen" },
  openGraph: {
    title: "Webdesign Referenzen – Kundenprojekte | moondesignz",
    description: "Kundenprojekte und Webdesign Referenzen von moondesignz Frankfurt. StampedApp, MS-ONE GROUP und weitere.",
    url: "https://moondesignz.eu/referenzen",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/Frankfurt%20Webseiten%20kaufen.png", width: 1200, height: 630, alt: "Webdesign Referenzen moondesignz Frankfurt" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/referenzen",
      url: "https://moondesignz.eu/referenzen",
      name: "Webdesign Referenzen – Projekte & Kundenprojekte Frankfurt | moondesignz",
      description: "Webdesign-Referenzen und Kundenprojekte von moondesignz Frankfurt.",
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
        { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://moondesignz.eu/referenzen" },
      ]},
    },
  ],
};

const HIGHLIGHTED = [
  {
    title: "StampedApp",
    url: "https://stampedapp.de/",
    industry: "SaaS / Loyalty",
    year: "2026",
    type: "Kundenprojekt",
    desc: "SaaS-Landing-Page für eine digitale Kundenbindungs-App. Schnelle Conversion-Führung für Gastronomie-Betriebe.",
    accent: "#eef2ff",
  },
  {
    title: "MS-ONE GROUP",
    url: "https://ms-onegroup.de/",
    industry: "Facility & Objektservice",
    year: "2025",
    type: "Kundenprojekt",
    desc: "Unternehmensseite für Allround Facility-Service mit klarer Leistungsarchitektur und Anfrage-Fokus.",
    accent: "#f0fdf4",
  },
];

export default function ReferenzenPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Referenzen" />

      <main>
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            30+ Projekte umgesetzt
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign Referenzen –<br />Echte Projekte, echte Ergebnisse
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Hier siehst du eine Auswahl aus Kundenprojekten und eigenen Showcase-Projekten. Websites für lokale Unternehmen, SaaS-Startups und Dienstleister – alle entwickelt mit Next.js, React und Fokus auf Performance.
          </p>
        </section>

        {/* ── Highlighted projects ── */}
        <section style={{ padding: "0 24px 60px", maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(20px,3vw,32px)", fontWeight: 800, letterSpacing: -0.8, margin: "0 0 24px", color: "#0a0a0a" }}>
            Ausgewählte Kundenprojekte
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {HIGHLIGHTED.map((p) => (
              <article key={p.title} style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <div style={{ background: p.accent, padding: "32px 28px" }}>
                  <span style={{ background: "rgba(255,255,255,0.8)", borderRadius: 100, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: "#333" }}>{p.type}</span>
                  <h3 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 900, letterSpacing: -1, margin: "16px 0 4px" }}>{p.title}</h3>
                  <p style={{ color: "#666", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>{p.industry} · {p.year}</p>
                </div>
                <div style={{ padding: "24px 28px" }}>
                  <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, margin: "0 0 20px" }}>{p.desc}</p>
                  <a href={p.url} target="_blank" rel="noreferrer" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "11px 20px", textDecoration: "none", fontSize: 13, fontWeight: 700, display: "inline-block" }}>
                    Live ansehen →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Alle Projekte ── */}
        <section style={{ padding: "0 24px 80px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "40px 36px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(20px,3vw,32px)", fontWeight: 800, letterSpacing: -0.8, margin: "0 0 14px", color: "#0a0a0a" }}>
              Alle Projekte im Überblick
            </h2>
            <p style={{ fontSize: 15, color: "#666", lineHeight: 1.7, margin: "0 0 24px", maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
              Die vollständige Projektübersicht mit allen Websites, Details und Live-Links findest du auf der Projektseite.
            </p>
            <Link href="/webseiten" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#111", color: "#fff", borderRadius: 100, padding: "14px 28px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
              Alle Webprojekte ansehen →
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,34px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Dein Projekt als nächstes?</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Buch ein kostenloses Erstgespräch und lass uns gemeinsam schauen, was für dein Unternehmen möglich ist.</p>
            <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "14px 28px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
              💬 Kostenloses Erstgespräch
            </Link>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "32px 24px", background: "#f4f4f4" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#888" }}>© 2026 moondesignz – Webdesign Frankfurt</p>
          <div style={{ display: "flex", gap: 20 }}>
            {[["Leistungen", "/leistungen"], ["Kontakt", "/kontakt"], ["Impressum", "/impressum"]].map(([l, h]) => (
              <Link key={l} href={h} style={{ fontSize: 13, color: "#888", textDecoration: "none" }}>{l}</Link>
            ))}
          </div>
        </div>
      </footer>
      <CookieNotice />
    </div>
  );
}
