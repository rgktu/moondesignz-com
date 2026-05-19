import Link from "next/link";

const SERVICES = [
  { label: "Webdesign Frankfurt",     href: "/webdesign-frankfurt" },
  { label: "SEO Frankfurt",           href: "/seo" },
  { label: "Alle Leistungen",         href: "/leistungen" },
  { label: "Webdesign Offenbach",     href: "/webdesign-offenbach" },
  { label: "Webdesign Darmstadt",     href: "/webdesign-darmstadt" },
  { label: "Webdesign Mainz",         href: "/webdesign-mainz" },
];

const BRANCHEN = [
  { label: "Webdesign für Anwälte",          href: "/webdesign-anwalt" },
  { label: "Webdesign für Restaurants",      href: "/webdesign-restaurant" },
  { label: "Webdesign für Coaches",          href: "/webdesign-coach" },
  { label: "Webdesign Immobilienmakler",     href: "/webdesign-immobilienmakler" },
];

const COMPANY = [
  { label: "Über mich",     href: "/ueber-mich" },
  { label: "Referenzen",    href: "/referenzen" },
  { label: "Blog",          href: "/blog" },
  { label: "Kontakt",       href: "/kontakt" },
  { label: "Impressum",     href: "/impressum" },
  { label: "Datenschutz",   href: "/datenschutz" },
];

const linkStyle: React.CSSProperties = {
  fontSize: 13,
  color: "#888",
  textDecoration: "none",
  display: "block",
  lineHeight: 2,
  transition: "color 0.15s",
};

const colHead: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  color: "#555",
  textTransform: "uppercase",
  letterSpacing: 1.2,
  marginBottom: 14,
  marginTop: 0,
};

export default function SiteFooter() {
  return (
    <footer
      itemScope
      itemType="https://schema.org/WPFooter"
      style={{ borderTop: "1px solid rgba(0,0,0,0.08)", background: "#f4f4f4", padding: "56px 24px 36px" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ── Top row: brand + columns ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: "0 48px", marginBottom: 48, flexWrap: "wrap" }}
          className="footer-grid">

          {/* Brand column */}
          <div>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, letterSpacing: -0.5, textDecoration: "none", color: "#111", marginBottom: 14 }}>
              <span style={{ width: 36, height: 36, background: "#111", borderRadius: 8, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 16, flexShrink: 0 }}>M</span>
              moondesignz
            </Link>
            <p style={{ fontSize: 13, color: "#777", lineHeight: 1.75, maxWidth: 240, margin: "0 0 18px" }}>
              Webdesign & KI-Entwicklung aus Frankfurt am Main – für Unternehmen, die digital wachsen wollen.
            </p>
            <address
              itemScope itemType="https://schema.org/PostalAddress"
              style={{ fontStyle: "normal", fontSize: 12, color: "#999", lineHeight: 1.9 }}
            >
              <span itemProp="streetAddress">Lilo-Günzler-Straße 1</span><br />
              <span itemProp="postalCode">60529</span>{" "}
              <span itemProp="addressLocality">Frankfurt am Main</span><br />
              <a href="tel:+4917621175016" itemProp="telephone" style={{ color: "#999", textDecoration: "none" }}>+49 176 21175016</a><br />
              <a href="mailto:goektu.sen@gmail.com" itemProp="email" style={{ color: "#999", textDecoration: "none" }}>goektu.sen@gmail.com</a>
            </address>
          </div>

          {/* Leistungen column */}
          <div>
            <p style={colHead}>Leistungen</p>
            <nav aria-label="Leistungen Navigation">
              {SERVICES.map((l) => (
                <Link key={l.href} href={l.href} style={linkStyle}>{l.label}</Link>
              ))}
            </nav>
          </div>

          {/* Branchen column */}
          <div>
            <p style={colHead}>Branchen</p>
            <nav aria-label="Branchen Navigation">
              {BRANCHEN.map((l) => (
                <Link key={l.href} href={l.href} style={linkStyle}>{l.label}</Link>
              ))}
            </nav>
          </div>

          {/* Company column */}
          <div>
            <p style={colHead}>Unternehmen</p>
            <nav aria-label="Unternehmen Navigation">
              {COMPANY.map((l) => (
                <Link key={l.href} href={l.href} style={linkStyle}>{l.label}</Link>
              ))}
            </nav>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 12, color: "#aaa" }}>
            © 2026 moondesignz – Webdesign Frankfurt am Main
            <span style={{ margin: "0 8px", color: "#ddd" }}>·</span>
            Alle Rechte vorbehalten
          </p>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} aria-hidden="true" />
            <span style={{ fontSize: 12, color: "#aaa" }}>Aktuell verfügbar für neue Projekte</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          grid-template-columns: 1fr auto auto auto;
        }
        @media (max-width: 860px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 520px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
