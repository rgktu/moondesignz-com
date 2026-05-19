import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie-Hinweise | moondesignz",
  robots: { index: false, follow: false },
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <main style={page}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "48px 24px 96px" }}>
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 64 }}>
          <a href="/" style={{ ...link, color: "#111", fontWeight: 900 }}>moondesignz</a>
          <a href="/" style={link}>Zurück zur Startseite</a>
        </nav>

        <p style={pill}>Cookies</p>
        <h1 style={h1}>Cookie-Hinweis</h1>

        <section style={card}>
          <h2 style={h2}>Aktueller Stand</h2>
          <p style={p}>
            Diese Website setzt nach aktuellem Stand keine Analyse-, Marketing- oder Tracking-Cookies ein. Es werden keine externen Tracking-Pixel, keine Werbenetzwerke und keine Analytics-Skripte verwendet.
          </p>

          <h2 style={h2}>Technisch notwendige Verarbeitung</h2>
          <p style={p}>
            Für den Betrieb der Website können technisch notwendige Datenverarbeitungen stattfinden, etwa Server-Logfiles durch den Hostinganbieter oder Daten, die zur Terminbuchung erforderlich sind. Diese benötigen in der Regel keine Cookie-Einwilligung, wenn sie ausschließlich für den Betrieb der Website erforderlich sind.
          </p>

          <h2 style={h2}>Warum kein Cookie-Banner?</h2>
          <p style={p}>
            Ein Cookie-Banner ist insbesondere dann erforderlich, wenn nicht notwendige Cookies oder vergleichbare Technologien eingesetzt werden, zum Beispiel für Analyse, Marketing oder externe Trackingdienste. Da solche Technologien hier aktuell nicht eingesetzt werden, wird kein Cookie-Banner angezeigt.
          </p>

          <h2 style={h2}>Änderungen</h2>
          <p style={p}>
            Wenn künftig Analyse-, Marketing- oder Trackingtools eingebunden werden, wird dieser Hinweis aktualisiert und vor dem Einsatz ein entsprechender Consent-Mechanismus ergänzt.
          </p>
        </section>
      </div>
    </main>
  );
}

const page: React.CSSProperties = { minHeight: "100vh", background: "#f4f4f4", color: "#111", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" };
const card: React.CSSProperties = { background: "#fff", borderRadius: 24, padding: "34px 38px", boxShadow: "0 12px 50px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)" };
const pill: React.CSSProperties = { display: "inline-flex", background: "#fff", borderRadius: 100, padding: "7px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", fontSize: 13, fontWeight: 700, color: "#555", margin: "0 0 20px" };
const h1: React.CSSProperties = { fontSize: "clamp(38px,6vw,72px)", lineHeight: 0.98, letterSpacing: -2.4, margin: "0 0 34px", fontWeight: 900 };
const h2: React.CSSProperties = { fontSize: 18, margin: "28px 0 10px", fontWeight: 850, letterSpacing: -0.3 };
const p: React.CSSProperties = { color: "#555", fontSize: 15, lineHeight: 1.75, margin: "0 0 10px" };
const link: React.CSSProperties = { color: "#111", textDecoration: "none", fontSize: 14, fontWeight: 700 };
