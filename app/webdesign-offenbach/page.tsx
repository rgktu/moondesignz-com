import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign Offenbach – Professionelle Websites für Unternehmen | moondesignz",
  description:
    "Webdesign Offenbach: moondesignz entwickelt moderne, schnelle und conversion-optimierte Websites für Unternehmen in Offenbach am Main. KI-gestützte Entwicklung, transparente Preise, schnelle Umsetzung.",
  alternates: { canonical: "/webdesign-offenbach" },
  openGraph: {
    title: "Webdesign Offenbach – KI-gestützte Websites | moondesignz",
    description: "Professionelles Webdesign in Offenbach am Main. Websites, die lokale Kunden gewinnen. Von moondesignz – direkt aus der Rhein-Main-Region.",
    url: "https://moondesignz.eu/webdesign-offenbach",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+Offenbach&sub=Professionelle+Websites+f%C3%BCr+Unternehmen&tag=Local+SEO`, width: 1200, height: 630, alt: "Webdesign Offenbach – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign Offenbach | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+Offenbach&sub=Professionelle+Websites&tag=Local+SEO`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-offenbach",
      url: "https://moondesignz.eu/webdesign-offenbach",
      name: "Webdesign Offenbach – Professionelle Websites für Unternehmen | moondesignz",
      description: "Professionelles Webdesign in Offenbach am Main. KI-gestützte Websites, SEO-optimiert, conversion-stark.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign Offenbach", item: "https://moondesignz.eu/webdesign-offenbach" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign Offenbach",
      description: "Professionelles Webdesign und Webentwicklung für Unternehmen in Offenbach am Main und der Rhein-Main-Region. KI-gestützte Prozesse, moderne Technologien, nachweisbare Ergebnisse.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      areaServed: { "@type": "City", name: "Offenbach am Main" },
      serviceType: "Webdesign",
    },
  ],
};

export default function WebdesignOffenbachPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            📍 Offenbach am Main · direkt neben Frankfurt
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign Offenbach –<br />Websites, die gefunden werden
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Offenbacher Unternehmen haben eine starke lokale Präsenz – aber oft eine schwache digitale. Ich entwickle Websites, die das ändern: modern, schnell, und auf Kunden aus der Region ausgerichtet.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign Offenbach – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was kostet eine Website für ein Unternehmen in Offenbach?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign Offenbach?", "Professionelle Website-Entwicklung für Unternehmen in Offenbach am Main – mit Fokus auf lokale Sichtbarkeit bei Google, mobile Nutzbarkeit und Conversion."],
                ["Was kostet eine Website?", "Landing Page ab 800 €, Business-Website ab 1.500 €. Im kostenlosen Erstgespräch gibt es eine individuelle Kalkulation – transparent, ohne versteckte Kosten."],
                ["Wie schnell geht es?", "Eine Landing Page ist in 1–2 Wochen fertig. Eine vollständige Business-Website in 2–4 Wochen. Schneller als klassische Agenturen durch KI-gestützte Prozesse."],
                ["Warum Local SEO in Offenbach?", "Viele Offenbacher Unternehmen werden lokal nicht gefunden, obwohl sie gute Arbeit leisten. Google Business Profil, strukturierte Daten und lokale Keywords machen den Unterschied."],
                ["Wer entwickelt die Website?", "Göktu Sen von moondesignz – Webentwickler aus Frankfurt am Main, direkt neben Offenbach. Kein Outsourcing, direkte Kommunikation."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Warum jetzt ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Webdesign in Offenbach: Chance für lokale Unternehmen
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Offenbach am Main ist eine der dichtesten Unternehmerstädte in der Rhein-Main-Region. Handwerksbetriebe, Gastronomen, Dienstleister, Kreativwirtschaft – die Branchen sind vielfältig. Doch viele Betriebe verpassen Kunden, weil ihre Website nicht gefunden wird oder auf dem Smartphone nicht funktioniert.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Eine professionelle Website ist heute kein Luxus – sie ist der erste Eindruck. Wer in Google nicht vorkommt, existiert für Neukunden schlicht nicht. Ich entwickle Websites, die in Offenbach und Frankfurt gefunden werden: technisch sauber, mobil optimiert, auf Conversion ausgerichtet.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["⚡", "Schnelle Ladezeiten", "Top Core Web Vitals"],
                ["📍", "Local SEO Offenbach", "In Google Maps & Suche gefunden"],
                ["📱", "Mobile-First", "70%+ der Besucher kommen per Handy"],
                ["🎯", "Conversion-Fokus", "Besucher werden zu Kunden"],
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

        {/* ── Leistungen für Offenbach ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 32px", color: "#0a0a0a" }}>
            Was bekommst du für dein Offenbacher Unternehmen?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Website-Entwicklung", desc: "Individuelle Websites ohne Templates oder Baukästen. Entwickelt mit Next.js und React – dem technischen Standard für Performance und SEO." },
              { title: "Local SEO Offenbach", desc: "Deine Website erscheint bei Suchanfragen wie 'Friseur Offenbach' oder 'Steuerberater Offenbach'. Google Maps Optimierung inklusive." },
              { title: "Landing Pages", desc: "Gezielte Seiten für einzelne Leistungen oder Kampagnen. In 1–2 Wochen fertig – perfekt für schnelle Ergebnisse." },
              { title: "KI-gestützte Entwicklung", desc: "KI-Tools beschleunigen Content und Entwicklung. Ergebnis: weniger Kosten, schnellere Umsetzung, gleiche Qualität." },
              { title: "Mobile Optimierung", desc: "In Offenbach wie überall gilt: Die meisten Besucher kommen per Smartphone. Deine Website muss auf jedem Gerät perfekt funktionieren." },
              { title: "30 Tage Support", desc: "Nach dem Launch begleite ich dich 30 Tage lang: Anpassungen, Fehlerbehebung, Performance-Optimierung – ohne Extra-Kosten." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Branchen in Offenbach ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Für welche Branchen in Offenbach?
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Von Handwerk bis Gastronomie, von Kanzlei bis Beratung – moondesignz arbeitet branchenübergreifend für Offenbacher Unternehmen.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Handwerk", "Gastronomie", "Rechtsanwälte", "Steuerberater", "Coaches & Trainer", "Immobilienmakler", "Kreativwirtschaft", "Dienstleister"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── Servicegebiet ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Standort Offenbach – Reichweite Rhein-Main
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            moondesignz ist in Frankfurt am Main ansässig – direkt neben Offenbach. Ich betreue Kunden aus der gesamten Rhein-Main-Region und darüber hinaus. Treffen vor Ort in Offenbach oder Frankfurt sind selbstverständlich möglich.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Offenbach am Main", "Frankfurt", "Darmstadt", "Wiesbaden", "Mainz", "Bundesweit digital"].map((city) => (
              <span key={city} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{city}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Webdesign für dein Offenbacher Unternehmen</h2>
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
