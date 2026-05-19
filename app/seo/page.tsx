import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "SEO Frankfurt – Technisches SEO & Local SEO | moondesignz",
  description:
    "SEO Frankfurt: moondesignz optimiert Websites technisch und inhaltlich für bessere Google-Rankings. Local SEO, Core Web Vitals, strukturierte Daten und mehr Sichtbarkeit in der Rhein-Main-Region.",
  alternates: { canonical: "/seo" },
  openGraph: {
    title: "SEO Frankfurt – Mehr Google-Sichtbarkeit | moondesignz",
    description: "Technisches SEO, Local SEO und On-Page-Optimierung für Unternehmen in Frankfurt am Main. Mehr Reichweite, mehr Anfragen.",
    url: "https://moondesignz.eu/seo",
    locale: "de_DE",
    type: "website",
    images: [{ url: "https://moondesignz.eu/og?title=SEO+Frankfurt&sub=Mehr+Google-Sichtbarkeit+f%C3%BCr+Unternehmen&tag=SEO", width: 1200, height: 630, alt: "SEO Frankfurt – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "SEO Frankfurt | moondesignz", images: ["https://moondesignz.eu/og?title=SEO+Frankfurt&sub=Mehr+Google-Sichtbarkeit&tag=SEO"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/seo",
      url: "https://moondesignz.eu/seo",
      name: "SEO Frankfurt – Technisches SEO & Local SEO | moondesignz",
      description: "SEO-Leistungen für Unternehmen in Frankfurt am Main: Technisches SEO, Local SEO, Core Web Vitals, strukturierte Daten.",
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
        { "@type": "ListItem", position: 2, name: "Leistungen", item: "https://moondesignz.eu/leistungen" },
        { "@type": "ListItem", position: 3, name: "SEO Frankfurt", item: "https://moondesignz.eu/seo" },
      ]},
    },
    {
      "@type": "Service",
      name: "SEO Frankfurt",
      description: "Technisches SEO und Local SEO für Unternehmen in Frankfurt am Main und der Rhein-Main-Region.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      areaServed: { "@type": "City", name: "Frankfurt am Main" },
      serviceType: "Search Engine Optimization",
    },
  ],
};

const SEO_SERVICES = [
  { icon: "🔧", title: "Technisches SEO", desc: "Saubere URL-Struktur, korrektes Canonical-Tag-Setup, robots.txt, Sitemap, strukturierte Daten (JSON-LD) und fehlerfreie Indexierung in der Google Search Console." },
  { icon: "📍", title: "Local SEO Frankfurt", desc: "Optimierung für lokale Suchanfragen in Frankfurt am Main. Google Business Profile, lokale Zitate, strukturierte Daten mit Standortbezug, lokale Keywörter." },
  { icon: "⚡", title: "Core Web Vitals", desc: "LCP, CLS und INP optimieren: schnelle Ladezeiten, stabile Layouts und flüssige Interaktion. Direkte Auswirkung auf Google-Rankings und Nutzererlebnis." },
  { icon: "📝", title: "On-Page Optimierung", desc: "Titel, Meta-Descriptions, H1-Struktur, interne Verlinkung, Bildoptimierung, Alt-Texte und klare Content-Hierarchie für bessere Crawlability." },
  { icon: "📊", title: "SEO-Audit", desc: "Vollständige technische und inhaltliche Analyse deiner bestehenden Website. Prioritätenliste mit den größten SEO-Hebeln für dein Unternehmen." },
  { icon: "🤖", title: "AI Search Optimierung", desc: "Strukturierte Inhalte für Google AI Overviews und andere KI-Suchdienste. Klare, zitierfähige Antwortbereiche und maschinenlesbare Informationsarchitektur." },
];

export default function SeoPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            🔍 SEO Frankfurt
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            SEO Frankfurt –<br />Mehr Sichtbarkeit bei Google
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Technisch saubere Websites werden von Google besser gefunden. moondesignz baut SEO direkt in jedes Projekt ein – kein nachträgliches Flickwerk, sondern saubere Architektur von Anfang an.
          </p>
          <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#111", color: "#fff", borderRadius: 100, padding: "15px 30px", fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 18px rgba(0,0,0,0.18)" }}>
            💬 SEO-Beratung buchen
          </Link>
        </section>

        {/* ── AI Answer Block ── */}
        <section style={{ padding: "0 24px 48px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>SEO Frankfurt – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was bedeutet SEO und warum ist es für Frankfurter Unternehmen wichtig?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist SEO?", "Search Engine Optimization (SEO) bedeutet, eine Website so zu gestalten, dass Google sie bei relevanten Suchanfragen weit oben anzeigt."],
                ["Was ist Local SEO?", "Local SEO optimiert für ortsgebundene Suchen wie 'Webdesigner Frankfurt'. Ziel: Sichtbarkeit in Google Maps und der lokalen Suche."],
                ["Was ist Technisches SEO?", "Technische Optimierung der Website: Ladezeiten, Canonical-Tags, Sitemap, strukturierte Daten, Core Web Vitals und fehlerfreie Indexierung."],
                ["Was kosten SEO-Leistungen?", "SEO-Audit ab 300 €. Fortlaufende SEO-Betreuung auf Anfrage. Technisches SEO ist in jedem moondesignz-Projekt inklusive."],
                ["Wie lange bis erste Ergebnisse?", "Technische Verbesserungen zeigen Wirkung oft in 4–8 Wochen. Nachhaltige Rankings durch Inhalte dauern 3–6 Monate."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {SEO_SERVICES.map((s) => (
              <div key={s.title} style={{ background: "#fff", borderRadius: 20, padding: "32px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: 30, marginBottom: 14 }}>{s.icon}</div>
                <h2 style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, margin: "0 0 10px", color: "#0a0a0a" }}>{s.title}</h2>
                <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SEO ist in jeder Website inklusive ── */}
        <section style={{ padding: "0 24px 80px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "44px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
              SEO ist kein Add-on – es ist die Basis
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 16px" }}>
              Bei moondesignz ist technisches SEO in jedes Projekt integriert: korrekte Canonical-Tags, Sitemap, robots.txt, strukturierte Daten (JSON-LD), saubere H1-Struktur, alt-Texte, interne Verlinkung und Core Web Vitals – standardmäßig bei jeder Website.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 28px" }}>
              Für bestehende Websites biete ich außerdem separate SEO-Audits und -Optimierungen an.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/leistungen" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none", background: "#f4f4f4", borderRadius: 100, padding: "10px 20px" }}>Alle Leistungen →</Link>
              <Link href="/kontakt" style={{ fontSize: 14, fontWeight: 600, color: "#555", textDecoration: "none", background: "#f4f4f4", borderRadius: 100, padding: "10px 20px" }}>SEO-Audit anfragen →</Link>
            </div>
          </div>
        </section>

        {/* ── Blog-Tipps zu SEO ── */}
        <section style={{ padding: "0 24px 72px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, letterSpacing: -0.8, margin: 0, color: "#0a0a0a" }}>SEO-Wissen aus dem Blog</h2>
            <Link href="/blog" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>Alle Artikel →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {[
              { title: "Local SEO Frankfurt: So wirst du bei Google gefunden", slug: "local-seo-frankfurt", tag: "Local SEO" },
              { title: "SEO vs. Google Ads – Was lohnt sich mehr?", slug: "seo-vs-google-ads", tag: "SEO vs. Ads" },
              { title: "Warum langsame Websites Kunden verlieren", slug: "warum-langsame-websites-kunden-verlieren", tag: "Performance" },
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

        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,34px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>SEO Frankfurt – jetzt starten</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch analysieren wir gemeinsam den größten SEO-Hebel für dein Unternehmen.</p>
            <Link href="/#termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#111", borderRadius: 100, padding: "14px 28px", fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
              💬 Kostenloses Erstgespräch
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieNotice />
    </div>
  );
}
