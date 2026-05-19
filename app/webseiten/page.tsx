import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CookieNotice from "../CookieNotice";

export const metadata: Metadata = {
  title: "Webprojekte & Referenzen – Webdesign Frankfurt | moondesignz",
  description: "Alle Webprojekte von moondesignz: Kundenprojekte und Showcase-Websites für Gastronomie, SaaS, Facility-Services und mehr. Webdesign Frankfurt mit nachweisbaren Ergebnissen.",
  alternates: { canonical: "/webseiten" },
  openGraph: {
    title: "Webprojekte – moondesignz Webdesign Frankfurt",
    description: "Projekte von moondesignz: StampedApp, MS-ONE GROUP und weitere – moderne Websites aus Frankfurt.",
    url: "https://moondesignz.eu/webseiten",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/Frankfurt%20Webseiten%20kaufen.png", width: 1200, height: 630, alt: "Webprojekte moondesignz Frankfurt" }],
  },
};

const projects = [
  {
    title: "StampedApp",
    url: "https://stampedapp.de/",
    type: "Kundenprojekt",
    industry: "SaaS / Loyalty",
    year: "2026",
    duration: "1,5 Wochen",
    accent: "#eef2ff",
    mark: "◈",
    image: "/stampedapp-moon (1).png",
    imageAlt: "StampedApp Website Vorschau - moderne SaaS Website kaufen in Frankfurt für Gastronomie",
    summary:
      "Eine Website für eine digitale Stempel- und Kundenbindungs-App. Die Seite erklärt den Nutzen schnell, führt Gastronomie-Betriebe durch das Produkt und setzt auf klare Conversion-Elemente.",
    points: ["Kundenprojekt", "SaaS Landing Page", "Produkt-Kommunikation"],
  },
  {
    title: "MS-ONE GROUP",
    url: "https://ms-onegroup.de/",
    type: "Kundenprojekt",
    industry: "Facility & Objektservice",
    year: "2025",
    duration: "6-7 Tage",
    accent: "#f0fdf4",
    mark: "▦",
    imageAlt: "MS-ONE GROUP Website Referenz - günstige Unternehmenswebsite für Facility Service Frankfurt",
    summary:
      "Eine leistungsstarke Unternehmensseite für Allround Facility Service, Objektbetreuung, Reparaturen, Reinigung und Umzüge mit klarer Serviceführung und Anfragefokus.",
    points: ["Kundenprojekt", "Leistungsarchitektur", "Kontakt- und Anfrage-Funnel"],
  },
  {
    title: "moondesignz Project",
    url: "https://moondesignz-project.framer.website/",
    type: "Kein Kundenprojekt",
    industry: "Design & Web",
    year: "2026",
    duration: "5 Tage",
    accent: "#f5f0ff",
    mark: "◐",
    imageAlt: "moondesignz Project Website Showcase - modernes Webdesign und Webseiten kaufen Frankfurt",
    summary:
      "Eine kompakte Framer-Präsenz für modernes Webdesign. Dieses Projekt ist ein eigenes Design-/Showcase-Projekt und kein Kundenprojekt, deshalb auch kein SEO-Auftrag.",
    points: ["Kein Kundenprojekt", "Kein SEO-Auftrag", "Framer Showcase"],
  },
  {
    title: "Asia Niederrad",
    url: "https://asia-niederrad.onepage.me/",
    type: "Kein Kundenprojekt",
    industry: "Gastronomie",
    year: "2025",
    duration: "4 Tage",
    accent: "#fff7ed",
    mark: "◌",
    imageAlt: "Asia Niederrad Onepager - günstige Restaurant Website Frankfurt Niederrad",
    summary:
      "Ein lokaler Restaurant-Auftritt für Asia Imbiss Niederrad mit Bestellfokus, Speisekarte, Bewertungen, Öffnungszeiten und Standortinformationen. Kein Kundenprojekt und kein SEO-Auftrag.",
    points: ["Kein Kundenprojekt", "Kein SEO-Auftrag", "Restaurant Onepager"],
  },
  {
    title: "Charisma",
    url: "https://charismaa.onepage.me/",
    type: "Kein Kundenprojekt",
    industry: "Friseur & Beauty",
    year: "2025",
    duration: "Showcase",
    accent: "#fff1f2",
    mark: "✦",
    imageAlt: "Charisma Salon Website - günstige Webseite für Friseur und Beauty in Frankfurt",
    summary:
      "Eine Salonseite für Damen und Herren in Frankfurt-Niederrad mit Leistungen, Preisen, Team, Öffnungszeiten, Galerie und Terminorientierung. Kein Kundenprojekt und kein SEO-Auftrag.",
    points: ["Kein Kundenprojekt", "Kein SEO-Auftrag", "Salon Website"],
  },
];

export default function WebseitenPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f4f4", color: "#111", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" }}>
      <section style={{ padding: "34px 24px 110px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 72 }}>
            <Link href="/" style={{ color: "#111", textDecoration: "none", fontSize: 14, fontWeight: 800 }}>moondesignz Webdesign Frankfurt</Link>
            <Link href="/" style={{ color: "#666", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>Zurück zur moondesignz Startseite</Link>
          </nav>

          <header className="resp-ws-header" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "end", marginBottom: 46 }}>
            <div>
              <p style={{ display: "inline-flex", background: "#fff", borderRadius: 100, padding: "7px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", fontSize: 13, fontWeight: 700, color: "#555", margin: "0 0 22px" }}>
                Alle Webprojekte
              </p>
              <h1 style={{ fontSize: "clamp(38px,6vw,78px)", lineHeight: 0.96, letterSpacing: -2.6, margin: 0, fontWeight: 900 }}>
                Websites, die nicht nur gut aussehen.
              </h1>
            </div>
            <p style={{ color: "#666", fontSize: 16, lineHeight: 1.7, margin: "0 0 8px" }}>
              Eine Auswahl aus Kundenprojekten und eigenen Showcase-Websites. Nur StampedApp und MS-ONE GROUP sind Kundenprojekte; die anderen Seiten sind keine Kundenprojekte und auch keine SEO-Aufträge.
            </p>
          </header>

          <div className="resp-ws-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 20 }}>
            {projects.map((project, i) => (
              <article key={project.title} style={{ background: "#fff", borderRadius: 24, overflow: "hidden", boxShadow: "0 12px 50px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)", animation: "portfolioCardIn 0.75s cubic-bezier(0.22,1,0.36,1) both", animationDelay: `${i * 0.08}s` }}>
                <div style={{ background: project.accent, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden", aspectRatio: "1080 / 1027" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", position: "relative", zIndex: 1 }}>
                    <span style={{ background: "rgba(255,255,255,0.72)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: 100, padding: "7px 14px", fontSize: 12, fontWeight: 800, color: "#333" }}>
                      {project.type}
                    </span>
                    <span style={{ color: "rgba(17,17,17,0.22)", fontSize: 62, fontWeight: 900, lineHeight: 0.9 }}>{project.mark}</span>
                  </div>
                  {"image" in project && project.image && (
                    <Image className="resp-ws-preview-img" src={project.image} alt={project.imageAlt} title={`${project.title} - Website Referenz Frankfurt`} width={1080} height={1027} sizes="(max-width: 900px) 100vw, 560px" loading={i === 0 ? "eager" : "lazy"} style={{ position: "absolute", inset: 22, width: "calc(100% - 44px)", height: "calc(100% - 44px)", objectFit: "cover", objectPosition: "center 42%", borderRadius: 18, boxShadow: "0 16px 42px rgba(0,0,0,0.12)", transform: "scale(1.18)" }} />
                  )}
                  <div className="resp-ws-preview-title" style={{ position: "relative", zIndex: 1, marginTop: "auto", transform: "translateY(26px)" }}>
                    <p style={{ color: "rgba(17,17,17,0.45)", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1.4, margin: "0 0 8px" }}>{project.industry}</p>
                    <h2 style={{ margin: 0, fontSize: "clamp(25px,3vw,38px)", letterSpacing: -1.1, lineHeight: 1, fontWeight: 900 }}>{project.title}</h2>
                  </div>
                </div>

                <div style={{ padding: 28 }}>
                  <p style={{ color: "#555", fontSize: 15, lineHeight: 1.7, margin: "0 0 22px" }}>{project.summary}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 26 }}>
                    {project.points.map((point) => (
                      <span key={point} style={{ background: "#f4f4f4", borderRadius: 100, padding: "7px 12px", fontSize: 12, fontWeight: 700, color: "#555" }}>{point}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <span style={{ color: "#aaa", fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: "uppercase" }}>{project.duration} · {project.year}</span>
                    <a href={project.url} target="_blank" rel="noreferrer" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "12px 18px", textDecoration: "none", fontSize: 13, fontWeight: 800 }}>
                      {project.title} live ansehen
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CookieNotice />
    </main>
  );
}
