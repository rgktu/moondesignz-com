import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign für Coaches & Berater – Professionelle Coach-Website | moondesignz",
  description:
    "Webdesign für Coaches: Professionelle Websites für Business Coaches, Life Coaches und Berater. Mit Online-Buchung, Kurs-Seiten und Personal Branding. Von moondesignz Frankfurt.",
  alternates: { canonical: "/webdesign-coach" },
  openGraph: {
    title: "Webdesign für Coaches & Berater | moondesignz",
    description: "Professionelle Coach-Websites mit Online-Buchung, Kurs-Seiten und Personal Branding. Mehr Klienten durch starke digitale Präsenz.",
    url: "https://moondesignz.eu/webdesign-coach",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Coaches&sub=Mehr+Klienten+durch+starke+Website&tag=Branche`, width: 1200, height: 630, alt: "Webdesign für Coaches – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign für Coaches | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Coaches&sub=Mehr+Klienten&tag=Branche`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-coach",
      url: "https://moondesignz.eu/webdesign-coach",
      name: "Webdesign für Coaches & Berater | moondesignz",
      description: "Professionelle Websites für Business Coaches, Life Coaches und Berater. Mit Online-Buchung und Personal Branding.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign für Coaches", item: "https://moondesignz.eu/webdesign-coach" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign für Coaches und Berater",
      description: "Professionelle Coach-Websites mit Personal Branding, Online-Buchung und Kurs-Seiten.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      serviceType: "Webdesign für Coaches",
    },
  ],
};

export default function WebdesignCoachPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            🎯 Branchenlösung für Coaches & Berater
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Coach-Website,<br />die Klienten überzeugt
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Als Coach verkaufst du dich selbst – deine Methode, deine Persönlichkeit, deinen Ansatz. Eine professionelle Website ist dein digitales Aushängeschild. Ich entwickle Websites, die deine Expertise zeigen und Klienten gewinnen.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign für Coaches – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was braucht eine Coach-Website, um Klienten zu gewinnen?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign für Coaches?", "Eine Coach-Website zeigt deine Methode, deine Persönlichkeit und deinen Mehrwert. Sie muss Vertrauen aufbauen, SEO-sichtbar sein und Erstgespräche generieren."],
                ["Was kostet eine Coach-Website?", "Landing Page ab 800 €, vollständige Coach-Website ab 1.500 €. Enthält: Leistungsseite, Über-mich-Seite, Erstgespräch-Booking und technisches SEO."],
                ["Welche Elemente sind entscheidend?", "Persönliche Außendarstellung, klares Angebot, messbarer Mehrwert für den Klienten, Testimonials, und ein einfacher Weg zur Erstbuchung."],
                ["Wie schnell sind Ergebnisse sichtbar?", "Technisches SEO zeigt erste Ergebnisse in 4–8 Wochen. Local SEO (für Coaches mit Standortfokus) oft noch schneller."],
                ["Wie unterscheidet sich moondesignz?", "Kein WordPress-Template. Individuelle Entwicklung mit Next.js – schnell, SEO-stark und auf Conversion ausgelegt. Direktkontakt, kein Mittelmann."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Was eine Coach-Website braucht ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was eine Coach-Website leisten muss
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Coaching ist ein Vertrauensgeschäft. Potentielle Klienten entscheiden oft in Sekunden, ob sie deiner Expertise vertrauen – und diese Entscheidung fällt auf deiner Website. Ein unprofessioneller Auftritt kostet nicht nur Klienten, er schadet aktiv deiner Marke.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Ich entwickle Coach-Websites, die Personal Branding und technische Exzellenz vereinen. Mit Online-Buchungssystem, Kurs-Seiten und einer Struktur, die Klienten durch ihren Entscheidungsprozess führt – bis zur Buchung.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["🧑‍💼", "Personal Branding", "Deine Persönlichkeit im Mittelpunkt"],
                ["📅", "Online-Buchung", "Erstgespräch direkt buchbar"],
                ["🎓", "Kurs-Seiten", "Programme & Angebote klar präsentiert"],
                ["⭐", "Social Proof", "Testimonials, die überzeugen"],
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
            Was deine Coach-Website enthält
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Über mich – Personal Branding", desc: "Authentische Seite, die deine Geschichte, Methode und Werte zeigt. Nicht Lebenslauf – sondern Überzeugung." },
              { title: "Angebots-Seiten", desc: "Klare, conversion-optimierte Seiten für deine Programme: 1:1 Coaching, Gruppen-Programme, Online-Kurse." },
              { title: "Online-Buchungssystem", desc: "Klienten buchen ihr Erstgespräch direkt – mit automatischer Kalender-Integration und E-Mail-Bestätigung." },
              { title: "Testimonials-Sektion", desc: "Kundenstimmen prominent platziert. Echte Ergebnisse sind dein stärkstes Verkaufsargument." },
              { title: "Blog & Content", desc: "Positioniere dich als Experte mit Fachartikeln. Gut rankender Content bringt neue Klienten organisch." },
              { title: "Newsletter-Integration", desc: "Freebie und E-Mail-Opt-in – um Interessenten in deinen Funnel zu holen und langfristig zu betreuen." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Coach-Typen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Für welche Coaches & Berater?
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Ob Business Coach, Life Coach oder Unternehmensberater – ich entwickle für alle Beratungsformate.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Business Coach", "Life Coach", "Executive Coach", "Karriere-Beratung", "Unternehmensberatung", "Health Coach", "Team-Coaching", "Kommunikationstraining"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Deine professionelle Coach-Website – jetzt starten</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch zeige ich dir, wie wir deine Expertise digital in Szene setzen und mehr Klienten gewinnen.</p>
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
