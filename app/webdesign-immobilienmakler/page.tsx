import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign für Immobilienmakler – Professionelle Makler-Website | moondesignz",
  description:
    "Webdesign für Immobilienmakler: Professionelle Maklerwebsites mit Objektpräsentation, Bewertungsformular und lokalem SEO. Mehr Aufträge durch bessere Online-Sichtbarkeit – von moondesignz Frankfurt.",
  alternates: { canonical: "/webdesign-immobilienmakler" },
  openGraph: {
    title: "Webdesign für Immobilienmakler | moondesignz",
    description: "Professionelle Maklerwebsites mit Objektpräsentation und lokalem SEO. Mehr Aufträge durch bessere Google-Sichtbarkeit.",
    url: "https://moondesignz.eu/webdesign-immobilienmakler",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Immobilienmakler&sub=Professionelle+Maklerwebsites&tag=Branche`, width: 1200, height: 630, alt: "Webdesign für Immobilienmakler – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign für Immobilienmakler | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Immobilienmakler&sub=Maklerwebsites&tag=Branche`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-immobilienmakler",
      url: "https://moondesignz.eu/webdesign-immobilienmakler",
      name: "Webdesign für Immobilienmakler | moondesignz",
      description: "Professionelle Maklerwebsites mit Objektpräsentation, Bewertungsformular und lokalem SEO.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign für Immobilienmakler", item: "https://moondesignz.eu/webdesign-immobilienmakler" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign für Immobilienmakler",
      description: "Professionelle Maklerwebsites mit Objektpräsentation, Bewertungsanfragen und lokalem SEO für die Rhein-Main-Region.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      serviceType: "Webdesign für Immobilienmakler",
    },
  ],
};

export default function WebdesignImmobilienmaklerPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            🏠 Branchenlösung für Immobilienmakler
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Makler-Website,<br />die Aufträge generiert
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Eigentümer suchen heute ihren Makler online. Wer dabei nicht professionell wirkt, verliert Aufträge an die Konkurrenz. Ich entwickle Maklerwebsites, die Kompetenz ausstrahlen und Immobilieneigentümer überzeugen.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#111", color: "#fff", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
              💬 Kostenloses Erstgespräch
            </Link>
            <Link href="/leistungen" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 600, textDecoration: "none", border: "1.5px solid rgba(0,0,0,0.1)" }}>
              Alle Leistungen →
            </Link>
          </div>
        </section>

        {/* ── AI Answer Block ── */}
        <section style={{ padding: "0 24px 48px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign für Makler – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was braucht eine Makler-Website, um Aufträge zu generieren?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign für Immobilienmakler?", "Eine Makler-Website zeigt Kompetenz, Marktkenntnis und aktuelle Objekte. Ziel: Eigentümer gewinnen, die ihren Auftrag vergeben wollen."],
                ["Was kostet eine Maklerwebsite?", "Landing Page ab 800 €, vollständige Maklerwebsite ab 1.500 €. Enthält: Leistungsdarstellung, Kontaktformular, Local SEO und strukturierte Daten."],
                ["Warum Local SEO für Makler?", "Eigentümer suchen 'Immobilienmakler Frankfurt', 'Makler Offenbach' oder ähnliches. Wer hier nicht oben steht, verliert lukrative Auftragsanfragen."],
                ["Welche Technologie?", "Next.js, React und TypeScript – für maximale Ladegeschwindigkeit und SEO-Technologie. Kein Makler-Baukasten, kein WordPress, keine monatlichen Abo-Fallen."],
                ["Was bringt es konkret?", "Mehr Anfragen über Google, professionellere Außenwirkung als Mitbewerber und mehr Eigentümer, die direkt über die Website Kontakt aufnehmen."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Warum ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Warum Immobilienmakler eine starke Website brauchen
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Wer seine Immobilie verkaufen oder vermieten möchte, googelt zuerst nach lokalen Maklern. Der erste Eindruck auf der Website entscheidet, ob der Eigentümer anruft – oder zur Konkurrenz geht. In einem Markt, wo ein einziger Auftrag 15.000–30.000 € Provision bedeutet, lohnt sich eine professionelle Website mehr als fast jede andere Investition.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Ich entwickle Maklerwebsites, die Vertrauen aufbauen, Objekte professionell präsentieren und Eigentümer zur Kontaktaufnahme bewegen – mit Online-Bewertungsanfrage, Marktpreisrechner und lokalem SEO.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["🏠", "Objektpräsentation", "Immobilien professionell in Szene gesetzt"],
                ["📍", "Local SEO", "'Makler [Stadt]' in Google Top 3"],
                ["📊", "Bewertungsanfragen", "Eigentümer online gewinnen"],
                ["🤝", "Vertrauen", "Testimonials & Referenzen wirkungsvoll eingesetzt"],
              ].map(([icon, title, sub]) => (
                <div key={title as string} style={{ background: "#f9f9f9", borderRadius: 14, padding: "20px" }}>
                  <span style={{ fontSize: 24 }}>{icon}</span>
                  <p style={{ fontWeight: 700, fontSize: 15, margin: "10px 0 4px", color: "#0a0a0a" }}>{title as string}</p>
                  <p style={{ fontSize: 13, color: "#666", margin: 0 }}>{sub as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Was ich liefere ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 32px", color: "#0a0a0a" }}>
            Was deine Makler-Website enthält
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Objektpräsentation", desc: "Professionelle Immobilienlisten mit Fotos, Grundrissen, Lage und Ausstattung. Filterbar nach Typ, Ort und Preis." },
              { title: "Bewertungsanfrage-Formular", desc: "Eigentümer beantragen eine kostenlose Immobilienbewertung direkt online. Der wichtigste Kanal für neue Aufträge." },
              { title: "Lokales SEO", desc: "Sichtbarkeit bei Suchanfragen wie 'Immobilienmakler Frankfurt' oder 'Wohnung verkaufen Frankfurt'. Google Maps Optimierung inklusive." },
              { title: "Makler-Profil", desc: "Deine Erfahrung, Spezialisierungen und Referenzen – authentisch und vertrauensbildend präsentiert." },
              { title: "Marktberichte", desc: "Aktuelle Immobilienmarkt-Seiten für deine Region. Positionierung als lokaler Marktexperte und SEO-starker Content." },
              { title: "IDX/Portale-Integration", desc: "Schnittstelle zu Immoscout24, Immo Welt oder eigenen Datenbanken – alle Objekte automatisch synchronisiert." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Regionen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Für Makler in der Rhein-Main-Region
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Immobilienmakler aus Frankfurt, Offenbach, Wiesbaden, Mainz und Darmstadt – ich kenne den regionalen Markt und entwickle entsprechend.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Frankfurt am Main", "Offenbach", "Wiesbaden", "Mainz", "Darmstadt", "Hanau", "Bad Homburg", "Bundesweit"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Makler-Website, die Aufträge bringt – jetzt starten</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch analysieren wir deine Online-Präsenz und zeigen, wie du mehr Eigentümer und Kaufinteressenten erreichst.</p>
            <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
              💬 Kostenloses Erstgespräch buchen
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieNotice />
    </div>
  );
}
