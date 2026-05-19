import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Leistungen – Webdesign, SEO & KI-Websites Frankfurt | moondesignz",
  description:
    "moondesignz bietet professionelles Webdesign, Webentwicklung, SEO und KI-gestützte Websites in Frankfurt. Alle Leistungen im Überblick – von der Landing Page bis zur Business-Website.",
  alternates: { canonical: "/leistungen" },
  openGraph: {
    title: "Leistungen – Webdesign, SEO & KI-Websites | moondesignz",
    description: "Alle Leistungen von moondesignz: Webdesign Frankfurt, Webentwicklung, SEO, Landing Pages, KI-Integration und Wartung.",
    url: "https://moondesignz.eu/leistungen",
    locale: "de_DE",
    type: "website",
    images: [{ url: "https://moondesignz.eu/og?title=Leistungen&sub=Webdesign%2C+SEO+%26+KI-Websites+Frankfurt", width: 1200, height: 630, alt: "moondesignz Leistungen Webdesign Frankfurt" }],
  },
  twitter: { card: "summary_large_image", title: "Leistungen – Webdesign & SEO Frankfurt | moondesignz", images: ["https://moondesignz.eu/og?title=Leistungen&sub=Webdesign%2C+SEO+%26+KI-Websites+Frankfurt"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/leistungen",
      url: "https://moondesignz.eu/leistungen",
      name: "Leistungen – Webdesign, SEO & KI-Websites Frankfurt | moondesignz",
      description: "Alle Leistungen von moondesignz: Webdesign, Webentwicklung, SEO und KI-Integration in Frankfurt.",
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
        { "@type": "ListItem", position: 2, name: "Leistungen", item: "https://moondesignz.eu/leistungen" },
      ]},
    },
    {
      "@type": "ItemList",
      name: "Webdesign-Leistungen moondesignz Frankfurt",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Webdesign & UI/UX", url: "https://moondesignz.eu/leistungen#webdesign" },
        { "@type": "ListItem", position: 2, name: "Webentwicklung mit Next.js", url: "https://moondesignz.eu/leistungen#webentwicklung" },
        { "@type": "ListItem", position: 3, name: "SEO Frankfurt", url: "https://moondesignz.eu/seo" },
        { "@type": "ListItem", position: 4, name: "Landing Pages", url: "https://moondesignz.eu/leistungen#landing-pages" },
        { "@type": "ListItem", position: 5, name: "KI-Integration", url: "https://moondesignz.eu/leistungen#ki-integration" },
        { "@type": "ListItem", position: 6, name: "Wartung & Support", url: "https://moondesignz.eu/leistungen#wartung" },
      ],
    },
  ],
};

const SERVICES = [
  {
    id: "webdesign",
    icon: "🎨",
    title: "Webdesign & UI/UX",
    desc: "Modernes, conversion-optimiertes Design, das Vertrauen schafft und Besucher zu Kunden macht. Kein Template – jedes Design wird individuell für dein Unternehmen entwickelt.",
    points: ["Individuelles Design", "Mobile-First", "Conversion-optimiert", "Schnelle Ladezeiten"],
    link: "/webdesign-frankfurt",
    linkLabel: "Webdesign Frankfurt →",
  },
  {
    id: "webentwicklung",
    icon: "⚡",
    title: "Webentwicklung mit Next.js",
    desc: "Technisch saubere Umsetzung mit Next.js, React und TypeScript. Server-Side Rendering für maximale Performance und Google-Rankings. Core Web Vitals inklusive.",
    points: ["Next.js & React", "TypeScript", "Server-Side Rendering", "Core Web Vitals"],
    link: "/webdesign-frankfurt",
    linkLabel: "Mehr erfahren →",
  },
  {
    id: "seo",
    icon: "🔍",
    title: "SEO Frankfurt",
    desc: "Technisches SEO, Local SEO und On-Page-Optimierung für bessere Google-Rankings. Mehr Sichtbarkeit in Frankfurt und der Rhein-Main-Region.",
    points: ["Technisches SEO", "Local SEO", "On-Page Optimierung", "Google Search Console"],
    link: "/seo",
    linkLabel: "SEO-Leistungen →",
  },
  {
    id: "landing-pages",
    icon: "🎯",
    title: "Landing Pages",
    desc: "Hochkonvertierende Landing Pages für Kampagnen, Produkte oder Dienstleistungen. Klarer Fokus auf ein Ziel – maximale Conversion-Rate.",
    points: ["Klare CTA-Struktur", "A/B-Test-ready", "Schnell umgesetzt", "ab 800 €"],
    link: "/#termin",
    linkLabel: "Jetzt anfragen →",
  },
  {
    id: "ki-integration",
    icon: "🤖",
    title: "KI-gestützte Entwicklung",
    desc: "KI-Tools im gesamten Design- und Entwicklungsprozess: schnellere Umsetzung, präzisere Ergebnisse, niedrigere Kosten. Kein Qualitätsverlust – im Gegenteil.",
    points: ["KI-gestütztes Design", "Schnellere Umsetzung", "Kostengünstiger", "Zukunftssicher"],
    link: "/#termin",
    linkLabel: "Termin buchen →",
  },
  {
    id: "wartung",
    icon: "🛠️",
    title: "Wartung & Support",
    desc: "30 Tage Support nach Launch inklusive. Monatliche Betreuungspakete für Updates, Performance-Monitoring und kontinuierliche Optimierung auf Wunsch.",
    points: ["30 Tage Support inkl.", "Performance-Monitoring", "Updates & Anpassungen", "Auf Wunsch monatlich"],
    link: "/#termin",
    linkLabel: "Anfragen →",
  },
];

export default function LeistungenPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#555", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            Alle Leistungen im Überblick
          </p>
          <h1 style={{ fontSize: "clamp(32px,5vw,60px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, margin: "0 0 20px", color: "#0a0a0a" }}>
            Webdesign, SEO & KI-Websites<br />für Unternehmen in Frankfurt
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            moondesignz entwickelt moderne Websites, die nicht nur gut aussehen – sondern Besucher in Kunden verwandeln. Von der einfachen Landing Page bis zur komplexen Business-Website.
          </p>
          <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#111", color: "#fff", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
            💬 Kostenloses Erstgespräch buchen
          </Link>
        </section>

        {/* ── AI Answer Block ── */}
        <section style={{ padding: "0 24px 48px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>moondesignz – Kurzübersicht</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was bietet moondesignz für Unternehmen in Frankfurt?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Webdesign & Entwicklung", "Individuelle Websites mit Next.js, React und TypeScript. Kein WordPress, keine Templates – alles maßgeschneidert."],
                ["SEO Frankfurt", "Technisches SEO, Local SEO und On-Page-Optimierung direkt integriert. Websites werden gefunden – ohne Extra-Budget für Ads."],
                ["Landing Pages", "Einzelseiten für Kampagnen oder Leistungen. Ab 800 €, in 1–2 Wochen live."],
                ["KI-gestützte Entwicklung", "KI-Tools im gesamten Prozess: schnellere Umsetzung, weniger Kosten, gleiche Qualität."],
                ["Standort", "Frankfurt am Main. Kunden aus Frankfurt, Offenbach, Mainz, Darmstadt und bundesweit."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 180, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Services Grid ── */}
        <section style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
            {SERVICES.map((s) => (
              <article key={s.id} id={s.id} style={{ background: "#fff", borderRadius: 20, padding: "32px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{s.icon}</div>
                <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, margin: "0 0 12px", color: "#0a0a0a" }}>{s.title}</h2>
                <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, margin: "0 0 20px" }}>{s.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 6 }}>
                  {s.points.map((pt) => (
                    <li key={pt} style={{ fontSize: 13, color: "#666", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "#22c55e", fontWeight: 700 }}>✓</span> {pt}
                    </li>
                  ))}
                </ul>
                <Link href={s.link} style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>{s.linkLabel}</Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── Preise / Pakete ── */}
        <section style={{ padding: "60px 24px 80px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, letterSpacing: -1.5, margin: "0 0 14px", color: "#0a0a0a" }}>
            Was kostet eine Website in Frankfurt?
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 44px" }}>
            Transparente Preise ohne versteckte Kosten. Im kostenlosen Erstgespräch bekommst du eine individuelle Kalkulation.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {[
              { name: "Landing Page", price: "ab 800 €", desc: "1 Seite, klare CTA, schnell umgesetzt" },
              { name: "Business Website", price: "ab 1.500 €", desc: "Mehrseiter, SEO-optimiert, komplett" },
              { name: "Maßlösung", price: "auf Anfrage", desc: "Komplexe Projekte, Shops, KI-Integration" },
            ].map((p) => (
              <div key={p.name} style={{ background: "#fff", borderRadius: 16, padding: "28px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.06)" }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 8px" }}>{p.name}</p>
                <p style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1, margin: "0 0 8px", color: "#0a0a0a" }}>{p.price}</p>
                <p style={{ fontSize: 14, color: "#666", margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Aus dem Blog ── */}
        <section style={{ padding: "0 24px 72px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, letterSpacing: -0.8, margin: 0, color: "#0a0a0a" }}>Aus dem Blog</h2>
            <Link href="/blog" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>Alle Artikel →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {[
              { title: "Warum viele Websites keine Kunden bringen", slug: "warum-websites-keine-kunden-bringen", tag: "Conversion" },
              { title: "Die 7 häufigsten Fehler bei Unternehmenswebsites", slug: "fehler-unternehmenswebsites", tag: "Webdesign" },
              { title: "Was kostet eine professionelle Website?", slug: "was-kostet-eine-website", tag: "Preise" },
            ].map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ background: "#fff", borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)", height: "100%" }}>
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
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Bereit für dein Projekt?</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Buch jetzt ein kostenloses, unverbindliches Erstgespräch. 20 Minuten – und du weißt genau, was dein Projekt kostet.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "14px 28px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
                💬 Termin buchen
              </Link>
              <Link href="/kontakt" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", color: "#fff", borderRadius: 100, padding: "14px 28px", fontSize: 15, fontWeight: 600, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
                Nachricht schreiben →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieNotice />
    </div>
  );
}
