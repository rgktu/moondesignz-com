import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webdesign für Restaurants & Gastronomie – Mehr Gäste online | moondesignz",
  description:
    "Webdesign für Restaurants: Professionelle Gastronomiewebsites mit Online-Reservierung, Speisekarte und lokalem SEO. Mehr Gäste durch bessere Google-Sichtbarkeit – von moondesignz Frankfurt.",
  alternates: { canonical: "/webdesign-restaurant" },
  openGraph: {
    title: "Webdesign für Restaurants – Mehr Gäste durch bessere Website",
    description: "Professionelle Restaurantwebsites mit Online-Reservierung, digitaler Speisekarte und lokaler SEO. Von moondesignz Frankfurt.",
    url: "https://moondesignz.eu/webdesign-restaurant",
    locale: "de_DE",
    type: "website",
    images: [{ url: `https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Restaurants&sub=Mehr+G%C3%A4ste+durch+bessere+Website&tag=Branche`, width: 1200, height: 630, alt: "Webdesign für Restaurants – moondesignz" }],
  },
  twitter: { card: "summary_large_image", title: "Webdesign für Restaurants | moondesignz", images: [`https://moondesignz.eu/og?title=Webdesign+f%C3%BCr+Restaurants&sub=Mehr+G%C3%A4ste&tag=Branche`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://moondesignz.eu/webdesign-restaurant",
      url: "https://moondesignz.eu/webdesign-restaurant",
      name: "Webdesign für Restaurants & Gastronomie | moondesignz",
      description: "Professionelle Gastronomiewebsites mit Online-Reservierung, Speisekarte und lokaler SEO.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
          { "@type": "ListItem", position: 2, name: "Webdesign für Restaurants", item: "https://moondesignz.eu/webdesign-restaurant" },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Webdesign für Restaurants und Gastronomie",
      description: "Professionelle Websites für Restaurants, Cafés und Gastronomiebetriebe mit Online-Reservierung und lokalem SEO.",
      provider: { "@type": "LocalBusiness", name: "moondesignz", url: "https://moondesignz.eu" },
      serviceType: "Webdesign für Gastronomie",
    },
  ],
};

export default function WebdesignRestaurantPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav active="Leistungen" />

      <main>
        {/* ── Hero ── */}
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            🍽️ Branchenlösung für Restaurants & Gastronomie
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Website für dein Restaurant –<br />Mehr Gäste, weniger Aufwand
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            Dein Restaurant ist bei Google kaum sichtbar? Reservierungen kommen nur über Telefon? Ich entwickle Gastronomiewebsites, die dein Lokal digital in Szene setzen – und Gäste direkt zu dir bringen.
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
            <p style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 16px" }}>Webdesign für Restaurants – Kurzantwort</p>
            <h2 style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was macht eine gute Restaurantwebsite aus – und was kostet sie?
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["Was ist Webdesign für Restaurants?", "Eine professionelle Gastronomiewebsite mit digitaler Speisekarte, Online-Reservierung oder -Bestellung, lokalem SEO und attraktivem Design."],
                ["Was kostet eine Restaurantwebsite?", "Landing Page ab 800 €, vollständige Restaurant-Website ab 1.500 €. Inklusive lokales SEO, Google Business Optimierung und mobilem Design."],
                ["Warum ist Local SEO für Restaurants entscheidend?", "Google Maps-Rankings bei 'Restaurant Frankfurt' oder 'Sushi Offenbach' bringen direkte Reservierungen. Google Business Profil und strukturierte Daten sind Pflicht."],
                ["Wie lange dauert die Umsetzung?", "Eine Restaurant-Landing-Page in 1–2 Wochen. Eine vollständige Website mit Speisekarte in 2–3 Wochen. Schnell und ohne Qualitätsverlust."],
                ["Was bringt eine gute Restaurantwebsite konkret?", "Mehr Reservierungen direkt über die Website, bessere Google-Sichtbarkeit, weniger Abhängigkeit von Drittplattformen wie Lieferando."],
              ].map(([term, def]) => (
                <div key={term as string} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <dt style={{ fontSize: 14, fontWeight: 700, color: "#111", minWidth: 200, flexShrink: 0 }}>{term as string}</dt>
                  <dd style={{ fontSize: 14, color: "#555", lineHeight: 1.65, margin: 0 }}>{def as string}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Problem/Lösung ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "52px 48px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 20px", color: "#0a0a0a" }}>
              Was eine gute Restaurantwebsite leistet
            </h2>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 20px", maxWidth: 760 }}>
              Wenn jemand in deiner Stadt nach einem Restaurant sucht, googelt er zuerst. Wer dort nicht mit einer ansprechenden Website erscheint, verliert potentielle Gäste sofort an die Konkurrenz. Eine gute Gastronomiewebsite ist heute kein Nice-to-have – sie ist Pflicht.
            </p>
            <p style={{ fontSize: 16, color: "#555", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 760 }}>
              Ich entwickle Restaurantwebsites, die Appetit machen, schnell laden und in Google gefunden werden. Mit Online-Reservierung, digitaler Speisekarte und Bewertungsintegration – alles in einem.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                ["🍴", "Appetitliches Design", "Fotos & Layout, die zum Besuch einladen"],
                ["📍", "Local SEO", "'Restaurant [Stadt]' in Google Top 3"],
                ["📅", "Online-Reservierung", "24/7 buchbar ohne Telefonanruf"],
                ["⭐", "Bewertungen", "Google-Reviews prominent eingebunden"],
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
            Was deine Restaurantwebsite enthält
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {[
              { title: "Digitale Speisekarte", desc: "Deine Menükarte als moderne, mobiloptimierte Webseite. Saisonal aktualisierbar, ohne dass du Programmierung kennst." },
              { title: "Online-Reservierung", desc: "Integriertes Buchungssystem für Tischreservierungen. Automatische Bestätigung per E-Mail – für dich und den Gast." },
              { title: "Foto-Galerie", desc: "Deine Gerichte und dein Ambiente professionell in Szene gesetzt. Gute Bilder sind der stärkste Verkäufer." },
              { title: "Google Maps & Öffnungszeiten", desc: "Adresse, Öffnungszeiten, Parkmöglichkeiten – alle praktischen Infos direkt sichtbar. Strukturierte Daten für Google eingebunden." },
              { title: "Mehrsprachigkeit", desc: "Restaurant-Website in Deutsch und Englisch – für internationale Gäste in Städten wie Frankfurt oder Mainz besonders wertvoll." },
              { title: "Event-Seiten", desc: "Sonderveranstaltungen, Catering-Anfragen oder besondere Anlässe: Dedizierte Seiten für Mehrumatz außerhalb des regulären Betriebs." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 10px", color: "#0a0a0a" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Gastronomietypen ── */}
        <section style={{ padding: "0 24px 70px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 16px", color: "#0a0a0a" }}>
            Für welche Gastronomiebetriebe?
          </h2>
          <p style={{ fontSize: 16, color: "#666", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 32px" }}>
            Ob Fine Dining oder Streetfood, Café oder Catering – ich entwickle für alle gastronomischen Konzepte.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["Restaurant", "Café & Bar", "Imbiss & Streetfood", "Catering-Service", "Bäckerei & Konditorei", "Food Truck", "Weinbar", "Biergarten"].map((b) => (
              <span key={b} style={{ background: "#fff", borderRadius: 100, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#444", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>{b}</span>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "#111", borderRadius: 24, padding: "52px 44px" }}>
            <h2 style={{ color: "#fff", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 14px" }}>Website für dein Restaurant – jetzt starten</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px", lineHeight: 1.65 }}>Im kostenlosen Erstgespräch besprechen wir, wie wir mehr Gäste über deine Website gewinnen können.</p>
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
