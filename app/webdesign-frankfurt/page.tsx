import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign Frankfurt – Professionelle KI-Websites | moondesignz",
  description:
    "Webdesign Frankfurt: moondesignz entwickelt moderne, schnelle und conversion-optimierte Websites für Unternehmen in Frankfurt am Main. KI-gestützte Entwicklung, transparente Preise, schnelle Umsetzung.",
  alternates: { canonical: "/webdesign-frankfurt" },
  openGraph: {
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description: "Webdesign Frankfurt mit KI: Professionelle Websites, die Umsatz bringen. Für Unternehmen in Frankfurt am Main und der Rhein-Main-Region.",
    url: "https://moondesignz.eu/webdesign-frankfurt",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/Frankfurt%20Webseiten%20kaufen.png", width: 1200, height: 630, alt: "Webdesign Frankfurt – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign Frankfurt | moondesignz", images: ["/Frankfurt%20Webseiten%20kaufen.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-frankfurt",
      url: "https://moondesignz.eu/webdesign-frankfurt",
      name: "Webdesign Frankfurt – Professionelle KI-Websites | moondesignz",
      description: "Professionelles Webdesign in Frankfurt am Main. KI-gestützte Websites, SEO-optimiert, conversion-stark.",
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
        { "@type": "ListItem", position: 2, name: "Webdesign Frankfurt", item: "https://moondesignz.eu/webdesign-frankfurt" },
      ]},
    },
    {
      "@type": "Service",
      name: "Webdesign Frankfurt",
      description: "Professionelles Webdesign und Webentwicklung für Unternehmen in Frankfurt am Main. KI-gestützte Prozesse, moderne Technologien, nachweisbare Ergebnisse.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      areaServed: { "@type": "City", name: "Frankfurt am Main" },
      serviceType: "Webdesign",
    },
  ],
};

export default function WebdesignFrankfurtPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            📍 Frankfurt am Main · Rhein-Main-Region
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign Frankfurt –<br />Websites, die Umsatz bringen
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Ich bin Göktu Sen, Webentwickler aus Frankfurt am Main. Ich entwickle KI-gestützte Websites für lokale Unternehmen – strategisch, technisch sauber, messbar in Ergebnissen.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#111", color: "#fff", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
              💬 Kostenloses Erstgespräch
            </Link>
            <Link href="/leistungen" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 600, textDecoration: "none", border: "1.5px solid rgba(0,0,0,0.1)" }}>
              Alle Leistungen ansehen →
            </Link>
          </div>
        </section>

        {/* ── AI Answer Block ── */}
        <section style={{ padding: "0 24px 48px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was ist Webdesign Frankfurt – und was kostet es?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign Frankfurt?", "Professionelle Entwicklung von Websites für Unternehmen in Frankfurt am Main – mit Fokus auf Sichtbarkeit in Google, mobile Nutzbarkeit und Conversion."],
                ["Wer macht das?", "Göktu Sen von moondesignz – Webentwickler aus Frankfurt am Main. Kein Outsourcing, direkter Ansprechpartner."],
                ["Welche Technologie?", "Next.js, React, TypeScript. Keine Baukästen, kein WordPress. Maximale Performance und SEO-Sichtbarkeit."],
                ["Was kostet eine Website?", "Landing Page ab 800 €, Business-Website ab 1.500 €. Individuelle Kalkulation im kostenlosen Erstgespräch."],
                ["Wie lange dauert es?", "Landing Page: 1–2 Wochen. Business-Website: 3–4 Wochen. Deutlich schneller als klassische Agenturen."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 180, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Was ist Webdesign Frankfurt? ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was bedeutet professionelles Webdesign in Frankfurt?
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Webdesign in Frankfurt bedeutet mehr als ein schönes Layout. Es bedeutet: Eine Website, die für lokale Suchanfragen gefunden wird, die auf mobilen Geräten einwandfrei funktioniert, die Vertrauen aufbaut – und die Besucher in Anfragen und Kunden verwandelt.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Als Webentwickler direkt aus Frankfurt kenne ich den lokalen Markt. Ich entwickle mit Next.js, React und TypeScript – dem technischen Standard für schnelle, SEO-optimierte Websites. Jedes Projekt wird individuell konzipiert: kein Template, keine Baukästen.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["⚡", "Schnelle Ladezeiten", "Core Web Vitals optimiert"],
                ["📍", "Local SEO", "Für Frankfurt & Rhein-Main gefunden"],
                ["📱", "Mobile-First", "Perfekt auf jedem Gerät"],
                ["🎯", "Conversion-Fokus", "Mehr Anfragen, mehr Umsatz"],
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

        {/* ── Warum moondesignz? ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 32px", color: "#0a0a0a" }}>
            Warum moondesignz für Webdesign Frankfurt?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Direkt aus Frankfurt", desc: "Kein Outsourcing, kein Account-Manager. Du arbeitest direkt mit Göktu Sen – dem Entwickler, der deine Website umsetzt." },
              { title: "KI-gestützte Prozesse", desc: "KI-Tools beschleunigen Design und Entwicklung. Das senkt Kosten und Umsetzungszeit – ohne Abstriche bei Qualität oder Individualität." },
              { title: "Moderne Technologien", desc: "Next.js, React, TypeScript – der technische Standard für performante, SEO-optimierte Websites. Kein WordPress, kein Pagebuilder." },
              { title: "Transparente Preise", desc: "Keine versteckten Kosten, keine Überraschungen. Im Erstgespräch bekommst du eine klare Kalkulation für dein Projekt." },
              { title: "Schnelle Umsetzung", desc: "Landing Page in 1–2 Wochen, Business-Website in 3–4 Wochen. Deutlich schneller als klassische Agenturen." },
              { title: "30 Tage Support inklusive", desc: "Nach dem Launch bist du nicht allein. 30 Tage Support und Optimierung sind in jedem Projekt enthalten." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Expert Insight ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "44px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Praxiserfahrung aus Frankfurt</p>
            <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 800, letterSpacing: -0.8, margin: "0 0 16px", color: "#0a0a0a" }}>
              Was viele Unternehmenswebsites falsch machen
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 24px" }}>
              Nach vielen Gesprächen mit lokalen Unternehmern erkenne ich dieselben Muster: Die Website sieht gut aus, aber die Anfragen bleiben aus. Fast immer liegt es an denselben beheb­baren Problemen.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
              {[
                ["Keine klare Botschaft", "In den ersten 3 Sekunden muss klar sein: Was biete ich an, für wen, und was soll der Besucher als nächstes tun?"],
                ["Nicht bei Google gefunden", "Eine schöne Website ohne SEO ist wie ein Laden ohne Schild. Local SEO und technische Optimierung sorgen für Sichtbarkeit."],
                ["Zu langsam auf dem Smartphone", "65%+ der Besuche kommen mobil. Eine Website, die auf dem Smartphone schlecht funktioniert, verliert die Mehrheit ihrer Besucher."],
                ["Kein Vertrauen aufgebaut", "Keine Referenzen, kein echtes Gesicht hinter dem Unternehmen, keine Bewertungen – und der Besucher geht zur Konkurrenz."],
              ].map(([title, desc]) => (
                <div key={title as string} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ color: "#22c55e", fontWeight: 800, fontSize: 16, flexShrink: 0, marginTop: 2 }}>✓</span>
                  <div>
                    <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#111" }}>{title as string}</p>
                    <p style={{ margin: 0, fontSize: 14, color: "#666", lineHeight: 1.65 }}>{desc as string}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/blog/fehler-unternehmenswebsites" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>
              Die 7 häufigsten Website-Fehler im Detail →
            </Link>
          </div>
        </section>

        {/* ── Servicegebiet ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Webdesign in Frankfurt und darüber hinaus
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            moondesignz ist in Frankfurt am Main ansässig und betreut Kunden aus der gesamten Rhein-Main-Region – aber auch bundesweit und digital. Für Remote-Projekte spielt der Standort keine Rolle.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Frankfurt am Main", "Offenbach", "Darmstadt", "Wiesbaden", "Mainz", "Hanau", "Bundesweit digital"].map((city) => (
              <span key={city} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{city}</span>
            ))}
          </div>
        </section>

        {/* ── Weitere Standorte ── */}
        <section style={{ padding: "0 24px 72px", maxWidth: 860, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>Webdesign auch in deiner Stadt</h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { label: "Webdesign Offenbach", href: "/webdesign-offenbach" },
              { label: "Webdesign Darmstadt", href: "/webdesign-darmstadt" },
              { label: "Webdesign Mainz",     href: "/webdesign-mainz" },
              { label: "Alle Leistungen",     href: "/leistungen" },
              { label: "Blog: Webdesign-Tipps", href: "/blog" },
            ].map((l) => (
              <Link key={l.href} href={l.href} style={{ background: "#fff", borderRadius: 100, padding: "10px 18px", fontSize: 13, fontWeight: 600, color: "#333", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", textDecoration: "none" }}>{l.label} →</Link>
            ))}
          </div>
        </section>

        {/* ── Blog-Tipps ── */}
        <section style={{ padding: "0 24px 72px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, letterSpacing: -0.8, margin: 0, color: "#0a0a0a" }}>Wissen aus dem Blog</h2>
            <Link href="/blog" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>Alle Artikel →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {[
              { title: "Warum viele Websites keine Kunden bringen", slug: "warum-websites-keine-kunden-bringen", tag: "Conversion" },
              { title: "Wie moderne Websites Vertrauen aufbauen", slug: "vertrauen-moderne-websites", tag: "Vertrauen" },
              { title: "Was kostet eine professionelle Website?", slug: "was-kostet-eine-website", tag: "Preise" },
            ].map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ background: "#fff", borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <span style={{ background: "#f4f4f4", borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "#666" }}>{a.tag}</span>
                  <p style={{ margin: "12px 0 0", fontSize: 15, fontWeight: 700, color: "#0a0a0a", lineHeight: 1.4 }}>{a.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Webdesign Frankfurt – lass uns starten</h2>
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
