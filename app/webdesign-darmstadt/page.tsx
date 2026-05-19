import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign Darmstadt – Professionelle Websites für Unternehmen | moondesignz",
  description:
    "Webdesign Darmstadt: moondesignz entwickelt moderne, schnelle und SEO-optimierte Websites für Unternehmen in Darmstadt. KI-gestützte Entwicklung für die Wissenschaftsstadt.",
  alternates: { canonical: "/webdesign-darmstadt" },
  openGraph: {
    title: "Webdesign Darmstadt – KI-gestützte Websites | moondesignz",
    description: "Professionelles Webdesign in Darmstadt. Für Unternehmen in der Wissenschaftsstadt: moderne, schnelle Websites mit messbaren Ergebnissen.",
    url: "https://moondesignz.eu/webdesign-darmstadt",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+Darmstadt&sub=Professionelle+Websites+f%C3%BCr+Unternehmen&tag=Local+SEO`, width: 1200, height: 630, alt: "Webdesign Darmstadt – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign Darmstadt | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+Darmstadt&sub=Professionelle+Websites&tag=Local+SEO`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-darmstadt",
      url: "https://moondesignz.eu/webdesign-darmstadt",
      name: "Webdesign Darmstadt – Professionelle Websites für Unternehmen | moondesignz",
      description: "Professionelles Webdesign in Darmstadt. KI-gestützte Websites, SEO-optimiert, conversion-stark.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign Darmstadt", item: "https://moondesignz.eu/webdesign-darmstadt" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign Darmstadt",
      description: "Professionelles Webdesign und Webentwicklung für Unternehmen in Darmstadt und der Rhein-Main-Region. KI-gestützte Prozesse, moderne Technologien, nachweisbare Ergebnisse.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      areaServed: { "@type": "City", name: "Darmstadt" },
      serviceType: "Webdesign",
    },
  ],
};

export default function WebdesignDarmstadtPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            📍 Darmstadt · Wissenschaftsstadt · Rhein-Main
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign Darmstadt –<br />Technisch stark, lokal sichtbar
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Darmstadt ist die Stadt der Wissenschaft und Technologie. Ihre Unternehmen verdienen eine digitale Präsenz, die diesem Anspruch gerecht wird: modern, performant, und für lokale Suchanfragen optimiert.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign Darmstadt – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was braucht eine professionelle Website für ein Unternehmen in Darmstadt?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign Darmstadt?", "Professionelle Webentwicklung für Unternehmen in Darmstadt – mit modernen Technologien (Next.js), lokalem SEO und Conversion-Fokus."],
                ["Was kostet eine Darmstädter Website?", "Landing Page ab 800 €, Business-Website ab 1.500 €. Alle Preise transparent und ohne versteckte Kosten. Individuelle Kalkulation im Erstgespräch."],
                ["Wie lange dauert die Entwicklung?", "1–2 Wochen für eine Landing Page, 2–4 Wochen für eine Business-Website. Deutlich schneller als klassische Agenturen."],
                ["Darmstadt als Technologiestandort?", "Darmstadt ist bekannt für Technologie und Wissenschaft – Software AG, Merck, TU Darmstadt. Websites hier müssen technisch einwandfrei und modern sein."],
                ["Ist Local SEO in Darmstadt sinnvoll?", "Ja. Viele lokale Suchanfragen in Darmstadt werden durch gut optimierte Google Business Profile und strukturierte Daten gewonnen – auch gegen größere Mitbewerber."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Darmstadt & Digital ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Webdesign in der Wissenschaftsstadt Darmstadt
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Darmstadt ist Heimat der TU Darmstadt, zahlreicher Tech-Unternehmen und innovativer Startups. Die Stadt hat hohe digitale Ansprüche – und entsprechend hoch sind die Erwartungen an Websites. Langsame, veraltete Auftritte fallen hier besonders auf.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Ich entwickle mit Next.js – demselben technischen Standard, den große Technologieunternehmen einsetzen. Das Ergebnis: Websites mit exzellenten Core Web Vitals, optimaler SEO-Sichtbarkeit und einer User Experience, die überzeugt.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["⚡", "Top-Performance", "Core Web Vitals im grünen Bereich"],
                ["📍", "Local SEO Darmstadt", "Gefunden bei lokalen Suchanfragen"],
                ["🤖", "KI-gestützt", "Schnellere Entwicklung, bessere Qualität"],
                ["🎯", "Messbare Ergebnisse", "Mehr Anfragen, mehr Umsatz"],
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
            Was ich für Darmstädter Unternehmen entwickle
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Website-Entwicklung", desc: "Maßgeschneiderte Websites mit Next.js. Kein Wordpress, keine Templates – sondern code, der genau deinen Anforderungen entspricht." },
              { title: "Tech-Company Websites", desc: "Für Startups und Tech-Unternehmen in Darmstadt: Websites, die technische Kompetenz kommunizieren und Investoren sowie Kunden überzeugen." },
              { title: "Local SEO Darmstadt", desc: "Sichtbarkeit bei lokalen Suchanfragen wie 'IT-Beratung Darmstadt' oder 'Architekt Darmstadt'. Google Maps Optimierung inklusive." },
              { title: "Landing Pages", desc: "Schnelle, conversion-optimierte Seiten für einzelne Kampagnen oder Leistungen. In 1–2 Wochen live." },
              { title: "Webanwendungen", desc: "Komplexere Web-Apps mit Datenbankanbindung, User-Authentifizierung, oder API-Integration. Entwickelt als Senior-Entwickler." },
              { title: "Performance-Audit", desc: "Deine Website ist zu langsam? Ich analysiere und optimiere – Core Web Vitals, Ladezeiten, technische SEO." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Zielgruppen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Für wen ich in Darmstadt entwickle
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Von kleinen Dienstleistern bis zu Tech-Startups – ich entwickle für Unternehmen, die digital wachsen wollen.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Tech-Startups", "IT-Beratungen", "Ingenieursbüros", "Dienstleister", "Coaches & Trainer", "Kanzleien", "Handwerk", "Gesundheitsberufe"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Webdesign für dein Darmstädter Unternehmen</h2>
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
