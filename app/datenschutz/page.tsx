import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | moondesignz",
  robots: { index: false, follow: false },
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <main style={page}>
      <LegalShell eyebrow="Datenschutz" title="Datenschutzerklärung">
        <section style={card}>
          <p style={p}>
            Diese Datenschutzerklärung informiert darüber, welche personenbezogenen Daten beim Besuch dieser Website sowie bei der Nutzung des Kontaktformulars und der Terminbuchung verarbeitet werden.
          </p>

          <h2 style={h2}>1. Verantwortlicher</h2>
          <p style={p}>
            Göktu Sen<br />
            moondesignz<br />
            Lilo-Günzler-Straße 1<br />
            60529 Frankfurt am Main<br />
            Telefon: <a style={link} href="tel:+4917621175016">0176 21175016</a><br />
            E-Mail: <a style={link} href="mailto:rechtliches@moondesignz.eu">rechtliches@moondesignz.eu</a>
          </p>

          <h2 style={h2}>2. Hosting und Server-Logfiles</h2>
          <p style={p}>
            Beim Aufruf dieser Website verarbeitet der technische Hostinganbieter automatisch Zugriffsdaten, die für die Auslieferung der Website und die Stabilität des Betriebs erforderlich sind. Dazu können IP-Adresse, Datum und Uhrzeit des Zugriffs, angeforderte URL, Referrer-URL, Browsertyp, Betriebssystem und übertragene Datenmenge gehören.
          </p>
          <p style={p}>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb der Website.
          </p>

          <h2 style={h2}>3. Kontaktformular</h2>
          <p style={p}>
            Wenn du das Kontaktformular auf dieser Website verwendest, werden die von dir eingegebenen Daten (Name, E-Mail-Adresse, Nachricht) verarbeitet, um deine Anfrage zu beantworten. Die Daten werden ausschließlich zur Bearbeitung deiner Kontaktanfrage genutzt und nicht an Dritte weitergegeben.
          </p>
          <p style={p}>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der Bearbeitung von Kundenanfragen. Soweit die Kontaktaufnahme auf den Abschluss eines Vertrages abzielt, ist zusätzlich Art. 6 Abs. 1 lit. b DSGVO Grundlage.
          </p>

          <h2 style={h2}>4. Terminbuchung</h2>
          <p style={p}>
            Wenn du über die Website ein kostenloses Erstgespräch buchst, werden die von dir eingegebenen Daten verarbeitet. Dazu gehören Name, E-Mail-Adresse, ausgewähltes Datum und Uhrzeit. Diese Daten werden verwendet, um den Termin zu planen, zu bestätigen und mit dir zu kommunizieren.
          </p>
          <p style={p}>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die Verarbeitung zur Durchführung vorvertraglicher Maßnahmen erforderlich ist.
          </p>

          <h2 style={h2}>5. Zoom</h2>
          <p style={p}>
            Für gebuchte Erstgespräche wird ein Zoom-Meeting erstellt. Dabei können Termindaten und dein Name in den Systemen von Zoom verarbeitet werden. Beim Beitritt zum Meeting gelten zusätzlich die Datenschutzinformationen von Zoom (zoom.us/privacy).
          </p>

          <h2 style={h2}>6. E-Mail-Versand über Resend</h2>
          <p style={p}>
            Für Bestätigungs- und Erinnerungsmails wird der E-Mail-Dienstleister Resend verwendet. Dabei werden deine E-Mail-Adresse sowie die zur Bestätigung notwendigen Daten übermittelt. Resend verarbeitet diese Daten ausschließlich zur Zustellung der E-Mails.
          </p>

          <h2 style={h2}>7. Cookies und Tracking</h2>
          <p style={p}>
            Diese Website setzt nach aktuellem Stand keine Analyse-, Marketing- oder Tracking-Cookies ein. Ein Cookie-Einwilligungs-Banner ist deshalb derzeit nicht erforderlich. Technisch notwendige Speicherungen (z. B. für den sicheren Betrieb) erfolgen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
          </p>

          <h2 style={h2}>8. Speicherdauer</h2>
          <p style={p}>
            Personenbezogene Daten werden nur so lange gespeichert, wie es für die genannten Zwecke erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Kontakt- und Termindaten werden gelöscht, sobald sie für die Abwicklung nicht mehr benötigt werden.
          </p>

          <h2 style={h2}>9. Deine Rechte</h2>
          <p style={p}>
            Du hast nach der DSGVO insbesondere das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen bestimmte Verarbeitungen. Anfragen richte bitte an: <a style={link} href="mailto:rechtliches@moondesignz.eu">rechtliches@moondesignz.eu</a>
          </p>

          <h2 style={h2}>10. Beschwerderecht</h2>
          <p style={p}>
            Du hast das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren. Zuständig kann insbesondere der Hessische Beauftragte für Datenschutz und Informationsfreiheit sein.
          </p>

          <h2 style={h2}>11. Änderungen</h2>
          <p style={p}>
            Diese Datenschutzerklärung kann angepasst werden, wenn sich Funktionen der Website, technische Dienstleister oder rechtliche Anforderungen ändern.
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
const p: React.CSSProperties = { color: "#555", fontSize: 15, lineHeight: 1.75, margin: "0 0 10px" };
const link: React.CSSProperties = { color: "#111", textDecoration: "none", fontSize: 14, fontWeight: 700 };
