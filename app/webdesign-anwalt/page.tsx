import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign für Anwälte & Kanzleien – Professionelle Kanzleiwebsite | moondesignz",
  description:
    "Webdesign für Rechtsanwälte: Professionelle Kanzleiwebsites, die Vertrauen aufbauen und Mandanten gewinnen. KI-gestützte Entwicklung, lokale SEO, schnelle Umsetzung – von moondesignz Frankfurt.",
  alternates: { canonical: "/webdesign-anwalt" },
  openGraph: {
    title: "Webdesign für Anwälte – Kanzleiwebsite von moondesignz",
    description: "Professionelle Websites für Rechtsanwälte und Kanzleien. Mehr Mandanten durch bessere Online-Präsenz und lokale SEO.",
    url: "https://moondesignz.eu/webdesign-anwalt",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Anw%C3%A4lte&sub=Professionelle+Kanzleiwebsites&tag=Branche`, width: 1200, height: 630, alt: "Webdesign für Anwälte – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign für Anwälte | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Anw%C3%A4lte&sub=Kanzleiwebsites&tag=Branche`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-anwalt",
      url: "https://moondesignz.eu/webdesign-anwalt",
      name: "Webdesign für Anwälte & Kanzleien | moondesignz",
      description: "Professionelle Kanzleiwebsites, die Vertrauen aufbauen und Mandanten gewinnen.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign für Anwälte", item: "https://moondesignz.eu/webdesign-anwalt" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign für Rechtsanwälte",
      description: "Professionelle Kanzleiwebsites für Rechtsanwälte und Anwaltskanzleien. Vertrauenswürdig, SEO-optimiert, mandantengerecht.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      serviceType: "Webdesign für Anwälte",
    },
  ],
};

export default function WebdesignAnwaltPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            ⚖️ Branchenlösung für Anwälte & Kanzleien
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Kanzleiwebsite,<br />die Mandanten gewinnt
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Ihre Kanzlei ist kompetent – aber findet sie der Mandant online? Ich entwickle professionelle Anwaltwebsites, die Vertrauen aufbauen, in Google ranken und Anfragen generieren.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign für Anwälte – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was braucht eine professionelle Kanzleiwebsite?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was macht eine gute Anwaltswebsite?", "Vertrauen, Klarheit und lokale Sichtbarkeit. Mandanten prüfen Anwälte zuerst online – die Website muss Kompetenz ausstrahlen und Anfragen ermöglichen."],
                ["Was kostet eine Kanzleiwebsite?", "Ab 1.500 € für eine professionelle Kanzleiwebsite. Landing Pages ab 800 €. Im Erstgespräch gibt es eine individuelle Kalkulation."],
                ["Warum SEO für Anwälte?", "Suchanfragen wie 'Rechtsanwalt Frankfurt Arbeitsrecht' werden täglich gestellt. Wer hier nicht rankt, verliert Mandanten an die Konkurrenz."],
                ["Welche Technologie?", "Next.js und React – für maximale Ladegeschwindigkeit, hervorragende Core Web Vitals und technisch sauberes SEO. Kein WordPress."],
                ["Was ist inklusive?", "Technisches SEO, Local SEO, strukturierte Daten (JSON-LD), Kontaktformular, Mobile-Design, Core Web Vitals-Optimierung und 30 Tage Support."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Warum Anwälte eine gute Website brauchen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Warum Kanzleien eine professionelle Website brauchen
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Der erste Eindruck zählt – auch bei Anwälten. Potentielle Mandanten googeln heute zuerst, bevor sie anrufen. Eine veraltete oder schlecht strukturierte Website wirkt unprofessionell und kostet Mandate. Umgekehrt kann eine starke Online-Präsenz zur wichtigsten Mandantenquelle werden.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Eine Kanzleiwebsite braucht keine bunte Spielerei – sie braucht Seriosität, klare Struktur und technische Exzellenz. Ich entwickle Websites, die Kompetenz ausstrahlen und für Suchanfragen wie "Anwalt Frankfurt Arbeitsrecht" gefunden werden.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["⚖️", "Seriosität", "Design, das Vertrauen aufbaut"],
                ["📍", "Lokales SEO", "'Anwalt [Stadt]' in Google Top 3"],
                ["📱", "Mobile-First", "Mandanten suchen auf dem Handy"],
                ["📋", "Klar strukturiert", "Rechtsgebiete, Team, Kontakt – übersichtlich"],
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
            Was eine moondesignz Kanzleiwebsite beinhaltet
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Rechtsgebiete-Seiten", desc: "Individuelle Seiten für jedes Rechtsgebiet – Arbeitsrecht, Familienrecht, Strafrecht etc. – jeweils SEO-optimiert für lokale Suchanfragen." },
              { title: "Team & Kanzleiprofil", desc: "Aussagekräftige Anwaltsprofile mit Foto, Werdegang und Schwerpunkten. Vertrauen entsteht durch Persönlichkeit." },
              { title: "Mandantenanfragen-System", desc: "Datenschutzkonformes Kontaktformular mit sofortiger E-Mail-Bestätigung. Keine Anfrage geht verloren." },
              { title: "Lokale SEO", desc: "Optimiert für Suchanfragen nach dem Muster 'Anwalt [Rechtsgebiet] [Stadt]'. Google Maps Eintrag-Optimierung inklusive." },
              { title: "DSGVO-Konformität", desc: "Datenschutzerklärung, Cookie-Hinweis, AV-Verträge – rechtlich einwandfreie Umsetzung. Kein Risiko für Ihre Kanzlei." },
              { title: "Bewertungen einbinden", desc: "Google-Rezensionen oder anwalt.de-Bewertungen prominent einbinden – Social Proof, der überzeugt." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Rechtsgebiete ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Erfahrung mit diesen Rechtsgebieten
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Ich habe für Kanzleien verschiedenster Ausrichtungen entwickelt und kenne die spezifischen Anforderungen je Rechtsgebiet.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Arbeitsrecht", "Familienrecht", "Strafrecht", "Erbrecht", "Mietrecht", "Unternehmensrecht", "Verkehrsrecht", "IT-Recht"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Professionelle Kanzleiwebsite – jetzt starten</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch analysieren wir Ihre aktuelle Online-Präsenz und zeigen, wie Sie mehr Mandanten gewinnen können.</p>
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
