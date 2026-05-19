import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | moondesignz",
  robots: { index: false, follow: false },
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <main style={page}>
      <LegalShell eyebrow="Rechtliches" title="Impressum">
        <section style={card}>
          <h2 style={h2}>Angaben gemäß § 5 DDG</h2>
          <p style={p}>
            Göktu Sen<br />
            moondesignz<br />
            Lilo-Günzler-Straße 1<br />
            60529 Frankfurt am Main<br />
            Deutschland
          </p>

          <h2 style={h2}>Kontakt</h2>
          <p style={p}>
            Telefon: <a style={link} href="tel:+4917621175016">0176 21175016</a><br />
            E-Mail: <a style={link} href="mailto:rechtliches@moondesignz.eu">rechtliches@moondesignz.eu</a>
          </p>

          <h2 style={h2}>Verantwortlich für den Inhalt</h2>
          <p style={p}>
            Göktu Sen<br />
            Lilo-Günzler-Straße 1<br />
            60529 Frankfurt am Main
          </p>

          <h2 style={h2}>EU-Streitschlichtung</h2>
          <p style={p}>
            Ich bin nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h2 style={h2}>Haftung für Inhalte</h2>
          <p style={p}>
            Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung zur Überwachung übermittelter oder gespeicherter fremder Informationen besteht jedoch nicht. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben unberührt.
          </p>

          <h2 style={h2}>Haftung für Links</h2>
          <p style={p}>
            Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte übernehme ich keine Gewähr. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
          </p>

          <h2 style={h2}>Urheberrecht</h2>
          <p style={p}>
            Die durch mich erstellten Inhalte und Werke auf dieser Website unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung oder sonstige Nutzung außerhalb der Grenzen des Urheberrechts bedürfen meiner schriftlichen Zustimmung.
          </p>
        </section>
      </LegalShell>
    </main>
  );
}

function LegalShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div style={{ maxWidth: 920, margin: "0 auto", padding: "48px 24px 96px" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 64 }}>
        <a href="/" style={{ ...link, color: "#111", fontWeight: 900 }}>moondesignz</a>
        <a href="/" style={link}>Zurück zur Startseite</a>
      </nav>
      <p style={pill}>{eyebrow}</p>
      <h1 style={h1}>{title}</h1>
      {children}
    </div>
  );
}

const page: React.CSSProperties = { minHeight: "100vh", background: "#f4f4f4", color: "#111", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" };
const card: React.CSSProperties = { background: "#fff", borderRadius: 24, padding: "34px 38px", boxShadow: "0 12px 50px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)" };
const pill: React.CSSProperties = { display: "inline-flex", background: "#fff", borderRadius: 100, padding: "7px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", fontSize: 13, fontWeight: 700, color: "#555", margin: "0 0 20px" };
const h1: React.CSSProperties = { fontSize: "clamp(38px,6vw,72px)", lineHeight: 0.98, letterSpacing: -2.4, margin: "0 0 34px", fontWeight: 900 };
const h2: React.CSSProperties = { fontSize: 18, margin: "28px 0 10px", fontWeight: 850, letterSpacing: -0.3 };
const p: React.CSSProperties = { color: "#555", fontSize: 15, lineHeight: 1.75, margin: 0 };
const link: React.CSSProperties = { color: "#111", textDecoration: "none", fontSize: 14, fontWeight: 700 };
