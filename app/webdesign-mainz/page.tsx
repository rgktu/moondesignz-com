import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign Mainz – Professionelle Websites für Unternehmen | moondesignz",
  description:
    "Webdesign Mainz: moondesignz entwickelt moderne, schnelle und SEO-optimierte Websites für Unternehmen in Mainz. KI-gestützte Entwicklung, von Frankfurt aus – für die gesamte Rhein-Main-Region.",
  alternates: { canonical: "/webdesign-mainz" },
  openGraph: {
    title: "Webdesign Mainz – KI-gestützte Websites | moondesignz",
    description: "Professionelles Webdesign in Mainz. Websites, die in Google gefunden werden und Kunden gewinnen. Von moondesignz – aus Frankfurt für die Region.",
    url: "https://moondesignz.eu/webdesign-mainz",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+Mainz&sub=Professionelle+Websites+f%C3%BCr+Unternehmen&tag=Local+SEO`, width: 1200, height: 630, alt: "Webdesign Mainz – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign Mainz | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+Mainz&sub=Professionelle+Websites&tag=Local+SEO`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-mainz",
      url: "https://moondesignz.eu/webdesign-mainz",
      name: "Webdesign Mainz – Professionelle Websites für Unternehmen | moondesignz",
      description: "Professionelles Webdesign in Mainz. KI-gestützte Websites, SEO-optimiert, conversion-stark.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign Mainz", item: "https://moondesignz.eu/webdesign-mainz" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign Mainz",
      description: "Professionelles Webdesign und Webentwicklung für Unternehmen in Mainz und der Rhein-Main-Region. KI-gestützte Prozesse, moderne Technologien, nachweisbare Ergebnisse.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      areaServed: { "@type": "City", name: "Mainz" },
      serviceType: "Webdesign",
    },
  ],
};

export default function WebdesignMainzPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            📍 Mainz · Rheinland-Pfalz · Rhein-Main-Region
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign Mainz –<br />Digital präsent, lokal gefunden
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Mainz ist eine Medien- und Wissenschaftsstadt mit starker Wirtschaft. Doch viele Unternehmen hier verpassen digitale Chancen. Ich entwickle Websites, die in Mainz sichtbar sind – und Kunden bringen.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign Mainz – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was macht professionelles Webdesign für Unternehmen in Mainz aus?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign Mainz?", "Website-Entwicklung für Unternehmen in Mainz und Rheinland-Pfalz – optimiert für lokale Google-Suchen, mobile Nutzung und Conversion."],
                ["Wie viel kostet eine Mainzer Website?", "Landing Page ab 800 €, Business-Website ab 1.500 €. Individuelle Projekte auf Anfrage. Transparente Kalkulation im kostenlosen Erstgespräch."],
                ["Wie lange dauert die Entwicklung?", "Landing Page: 1–2 Wochen. Business-Website: 2–4 Wochen. Technologie: Next.js und React – für maximale Performance und SEO."],
                ["Warum lokale SEO in Mainz?", "Mainz ist eine Medien- und Universitätsstadt mit starker lokaler Wirtschaft. Wer in der lokalen Google-Suche fehlt, verliert Kunden an weniger kompetente Wettbewerber."],
                ["Kann moondesignz aus Frankfurt Mainz betreuen?", "Ja. moondesignz betreut Kunden remote und aus Frankfurt – Mainz ist Teil des Kernservicegebiets. Keine Einschränkungen durch den Standort."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Mainz & Digital ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Webdesign in Mainz: Warum jetzt der richtige Zeitpunkt ist
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Mainz ist Landeshauptstadt, Medienstandort (ZDF, SWR) und Universitätsstadt mit einer wachsenden digitalen Wirtschaft. Die Konkurrenz um lokale Kunden nimmt zu – in Google, in Google Maps, und auf Social Media. Wer heute nicht digital sichtbar ist, verliert Kunden an Mitbewerber.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Eine professionelle Website ist das Fundament: Sie funktioniert 24/7, zeigt Kompetenz, und rankt in der Suche. Ich entwickle mit Next.js – dem technischen Standard, der schnelle Ladezeiten und maximale SEO-Sichtbarkeit garantiert.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["⚡", "Performance", "Schneller als Konkurrenz-Websites"],
                ["📍", "Local SEO Mainz", "In Google Maps & organischer Suche"],
                ["📱", "Mobile-First", "Perfekt auf Smartphone & Tablet"],
                ["🎯", "Conversion", "Anfragen statt nur Besucher"],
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

        {/* ── Leistungen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 32px", color: "#0a0a0a" }}>
            Leistungen für Mainzer Unternehmen
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Website-Entwicklung Mainz", desc: "Individuelle Websites ohne Templates. Entwickelt mit Next.js – performant, SEO-optimiert, langfristig wartbar." },
              { title: "Local SEO Mainz", desc: "Deine Website rankt bei lokalen Suchanfragen wie 'Anwalt Mainz' oder 'Restaurant Mainz'. Inkl. Google Maps Optimierung." },
              { title: "Landing Pages", desc: "Gezielte Seiten für einzelne Dienstleistungen oder Aktionen. In 1–2 Wochen fertig, auf Conversion ausgelegt." },
              { title: "Rebranding & Redesign", desc: "Bestehende Website veraltet? Ich gestalte und entwickle sie neu – mit modernem Look, besserer Technik und SEO." },
              { title: "Performance-Optimierung", desc: "Bestehende Website zu langsam? Ich optimiere Ladezeiten und Core Web Vitals – für bessere Rankings und weniger Absprünge." },
              { title: "Individuelle Funktionen", desc: "Kontaktformulare, Buchungssysteme, Kalkulatoren – ich entwickle maßgeschneiderte Funktionen für dein Geschäftsmodell." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Branchen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Branchen in Mainz, für die ich arbeite
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Von der Unternehmensberatung bis zum Gastronomiebetrieb – ich kenne die Anforderungen unterschiedlicher Branchen und entwickle entsprechend.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Medienunternehmen", "Gastronomie", "Kanzleien", "Coaching & Beratung", "Gesundheit & Wellness", "Immobilien", "Handwerk", "Dienstleistung"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Webdesign für dein Mainzer Unternehmen</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch analysieren wir dein Projekt, klären Kosten und Zeitplan – unverbindlich und in 20 Minuten.</p>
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
