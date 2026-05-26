"use client";
import { useState, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════ */
type Phase = "idle" | "analyzing" | "result";

type IndustryKey =
  | "restaurant" | "immobilien" | "handwerk" | "fitness"
  | "beauty"     | "kanzlei"    | "medizin"  | "ecommerce"
  | "creative"   | "coaching"   | "corporate";

interface Colors {
  pageBg: string; navBg: string; accent: string; accentSoft: string;
  heroText: string; bodyText: string; subtleText: string;
  cardBg: string; cardBorder: string; divider: string;
}

interface IndustryProfile {
  label: string;
  direction: string;
  problems: string[];
  potentials: string[];
  colors: Colors;
  heroCta: string;
  navLinks: string[];
  heroHeadline: (brand: string) => string;
  heroSub: string;
  services: string[];
  trust: string[];
}

interface SiteData {
  success: boolean;
  domain: string;
  title?: string;
  description?: string;
  h1?: string;
  bodyText?: string;
  error?: string;
}

/* ═══════════════════════════════════════════════════════
   INDUSTRY PROFILES
═══════════════════════════════════════════════════════ */
const PROFILES: Record<IndustryKey, IndustryProfile> = {
  restaurant: {
    label: "Restaurant & Gastronomie",
    direction: "Warm, einladend, appetitanregend",
    problems: [
      "Keine Online-Reservierung – Gäste rufen an oder wählen die Konkurrenz",
      "Speisekarte nicht digital – Kunden entscheiden sich vorher gegen den Besuch",
      "Mobile UX mangelhaft – über 60 % der Besucher kommen vom Smartphone",
    ],
    potentials: [
      "+80 % mehr Tischreservierungen durch direkte Online-Buchbarkeit im Hero",
      "+55 % mehr Laufkundschaft durch lokal optimierte Google-Sichtbarkeit",
      "Speisekarte als PDF tötet Conversion – ein digitales Menü verdoppelt die Verweildauer",
    ],
    colors: {
      pageBg: "#120a06", navBg: "#0c0603", accent: "#c8892b", accentSoft: "#3d2206",
      heroText: "#f5ede0", bodyText: "#c8b89e", subtleText: "#8a7260",
      cardBg: "rgba(200,137,43,0.07)", cardBorder: "rgba(200,137,43,0.18)", divider: "rgba(200,137,43,0.12)",
    },
    heroCta: "Tisch reservieren",
    navLinks: ["Speisekarte", "Reservierung", "Über uns", "Kontakt"],
    heroHeadline: (b) => `${b} –\nEchte Küche,\nvolles Erlebnis.`,
    heroSub: "Frische Zutaten, handgemachte Gerichte und eine Atmosphäre, die bleibt.",
    services: ["Frühstück & Brunch", "Mittagstisch", "À la Carte", "Private Events"],
    trust: ["Täglich frische Zutaten", "5,0 Google Rating", "Seit 18 Jahren"],
  },

  immobilien: {
    label: "Immobilien & Makler",
    direction: "Seriös, vertrauenswürdig, premium",
    problems: [
      "Objekte nicht professionell präsentiert – Interessenten springen ab",
      "Kein Suchfilter – Besucher finden passende Objekte nicht",
      "Fehlende Beratercredentials – Vertrauen wird nicht aufgebaut",
    ],
    potentials: [
      "+70 % mehr Anfragen durch professionelle Objektdarstellung mit Grundrissen",
      "Direktes Kontaktformular pro Objekt senkt Reibung drastisch",
      "Lokale SEO für Stadtteil-Keywords bringt qualifizierten Traffic",
    ],
    colors: {
      pageBg: "#f8f9fa", navBg: "#ffffff", accent: "#1a3a6b", accentSoft: "#e8edf5",
      heroText: "#111827", bodyText: "#374151", subtleText: "#6b7280",
      cardBg: "#ffffff", cardBorder: "#e5e7eb", divider: "#f0f0f0",
    },
    heroCta: "Objekte ansehen",
    navLinks: ["Kaufen", "Mieten", "Bewerten", "Über uns", "Kontakt"],
    heroHeadline: (b) => `${b} –\nIhr Partner für\nPremium-Immobilien.`,
    heroSub: "Wir finden die Immobilie, die zu Ihrem Leben passt – in bester Lage.",
    services: ["Eigentumswohnungen", "Häuser & Villen", "Kapitalanlagen", "Kostenlose Bewertung"],
    trust: ["500+ vermittelte Objekte", "Zertifizierter Makler", "15 Jahre Marktkenntnis"],
  },

  handwerk: {
    label: "Handwerk & Bau",
    direction: "Lokal, zuverlässig, vertrauensbildend",
    problems: [
      "Keine sofortige Kontaktmöglichkeit – Kunden rufen die Konkurrenz an",
      "Leistungen unklar präsentiert – Besucher verstehen nicht, was angeboten wird",
      "Fehlende Referenzen und Bewertungen – Vertrauen fehlt komplett",
    ],
    potentials: [
      "+90 % mehr Anfragen durch prominente Telefonnummer und Sofort-Kontakt-CTA",
      "Referenz-Galerie steigert Vertrauen und Conversion messbar",
      "Google My Business + lokales SEO bringt täglich neue Anfragen",
    ],
    colors: {
      pageBg: "#0f1923", navBg: "#090f17", accent: "#e87722", accentSoft: "#3a1e08",
      heroText: "#f0f4f8", bodyText: "#b0bec8", subtleText: "#607080",
      cardBg: "rgba(232,119,34,0.07)", cardBorder: "rgba(232,119,34,0.18)", divider: "rgba(255,255,255,0.06)",
    },
    heroCta: "Kostenlos anfragen",
    navLinks: ["Leistungen", "Referenzen", "Über uns", "Kontakt"],
    heroHeadline: (b) => `${b} –\nSchnell. Zuverlässig.\nMeisterqualität.`,
    heroSub: "Ihr lokaler Fachbetrieb – über 20 Jahre Erfahrung, faire Preise, Top-Bewertungen.",
    services: ["Renovierung", "Neubau", "Reparaturen", "Notdienst 24/7"],
    trust: ["20+ Jahre Erfahrung", "Meisterbetrieb", "Versichert & zertifiziert", "⭐ 4,9 Google"],
  },

  fitness: {
    label: "Fitness & Sport",
    direction: "Energisch, motivierend, modern",
    problems: [
      "Kein klares Angebot im Hero – Besucher wissen nicht, was sie erwartet",
      "Keine Online-Anmeldung – zu viel Reibung für Interessenten",
      "Kurspläne nur als Bild – mobil nicht lesbar",
    ],
    potentials: [
      "Gratis-Probetraining als Lead-Magnet: bis zu 3× mehr Neukunden",
      "Online-Kursanmeldung reduziert Abbrüche um 60 %",
      "Vorher-Nachher-Ergebnisse von Mitgliedern steigern Vertrauen massiv",
    ],
    colors: {
      pageBg: "#050505", navBg: "#000000", accent: "#16c955", accentSoft: "#062612",
      heroText: "#ffffff", bodyText: "#a0a0a0", subtleText: "#505050",
      cardBg: "rgba(22,201,85,0.06)", cardBorder: "rgba(22,201,85,0.15)", divider: "rgba(255,255,255,0.06)",
    },
    heroCta: "Gratis Probetraining",
    navLinks: ["Training", "Kurse", "Preise", "Team", "Kontakt"],
    heroHeadline: (b) => `${b}.\nStärker.\nEvery Day.`,
    heroSub: "Dein Studio für Ergebnisse. Kein Bullshit, kein Vertragsdschungel – nur Erfolg.",
    services: ["Personal Training", "Gruppenklassen", "Kraft & Ausdauer", "Ernährungsberatung"],
    trust: ["1.200+ Mitglieder", "48 Kurse / Woche", "8 Trainer", "Keine Mindestlaufzeit"],
  },

  beauty: {
    label: "Beauty & Wellness",
    direction: "Elegant, feminin, hochwertig",
    problems: [
      "Keine Online-Buchung – Terminverluste durch Telefonanrufe",
      "Preise nicht transparent – Kunden buchen lieber woanders",
      "Mobile Website nicht ansprechend – Zielgruppe primär mobil",
    ],
    potentials: [
      "Online-Buchung steigert Termine um 45 % ohne Mehraufwand",
      "Transparente Preisliste mit schönen Bildern erhöht Vertrauen und Buchungsrate",
      "Instagram-ähnliche Galerie zeigt Ergebnisse und überzeugt neue Kunden",
    ],
    colors: {
      pageBg: "#faf5f0", navBg: "#ffffff", accent: "#b5836e", accentSoft: "#f5ece8",
      heroText: "#2d1f1a", bodyText: "#5c3d33", subtleText: "#9c7a72",
      cardBg: "#ffffff", cardBorder: "#ecddd7", divider: "#f2e8e4",
    },
    heroCta: "Termin buchen",
    navLinks: ["Behandlungen", "Preise", "Team", "Galerie", "Kontakt"],
    heroHeadline: (b) => `${b} –\nWeil du es\nverdienst.`,
    heroSub: "Professionelle Behandlungen, die deine Schönheit zum Strahlen bringen.",
    services: ["Gesichtsbehandlung", "Massage & Wellness", "Nails & Maniküre", "Waxing & Epilation"],
    trust: ["1.200+ zufriedene Kundinnen", "5,0 Google Rating", "Zertifizierte Kosmetik"],
  },

  kanzlei: {
    label: "Kanzlei & Rechtsberatung",
    direction: "Seriös, klar, vertrauensbildend",
    problems: [
      "Keine sofortige Erstberatungs-CTA – Interessenten kontaktieren die Konkurrenz",
      "Rechtsgebiete unklar – Mandanten wissen nicht, ob die Kanzlei zuständig ist",
      "Fehlende Erfolgsgeschichten und Zertifikate – Vertrauen fehlt",
    ],
    potentials: [
      "Direkte Erstberatungs-Buchung im Hero: +65 % mehr Mandantenanfragen",
      "Klare Rechtsgebiete-Navigation reduziert Absprungrate massiv",
      "Mandanten-Testimonials und Erfolgsquoten schaffen das nötige Vertrauen",
    ],
    colors: {
      pageBg: "#0e1929", navBg: "#0a1118", accent: "#c8a84b", accentSoft: "#2a2008",
      heroText: "#f0f2f5", bodyText: "#a8b0bc", subtleText: "#5a6470",
      cardBg: "rgba(200,168,75,0.06)", cardBorder: "rgba(200,168,75,0.16)", divider: "rgba(255,255,255,0.05)",
    },
    heroCta: "Erstberatung anfragen",
    navLinks: ["Rechtsgebiete", "Kanzlei", "Team", "Kontakt"],
    heroHeadline: (b) => `${b} –\nIhr Recht.\nKlar durchgesetzt.`,
    heroSub: "Erfahrene Rechtsanwälte für komplexe Fälle – persönlich, präzise, erfolgsorientiert.",
    services: ["Arbeitsrecht", "Vertragsrecht", "Familienrecht", "Strafrecht"],
    trust: ["20+ Jahre Erfahrung", "Zugelassene Fachanwälte", "500+ gewonnene Fälle"],
  },

  medizin: {
    label: "Medizin & Gesundheit",
    direction: "Vertrauensvoll, ruhig, professionell",
    problems: [
      "Keine Online-Terminbuchung – Patienten rufen an und brechen ab",
      "Leistungen nicht klar erklärt – falsche Erwartungen oder kein Vertrauen",
      "Fehlende Arztprofil-Seite – Patienten wollen wissen, mit wem sie es zu tun haben",
    ],
    potentials: [
      "Online-Terminbuchung 24/7: bis zu 40 % mehr neue Patienten",
      "Klare Leistungsübersicht und FAQ reduziert Anrufe, erhöht Buchungsrate",
      "Arztprofil mit Qualifikationen schafft Vertrauen vor dem ersten Besuch",
    ],
    colors: {
      pageBg: "#f0f7ff", navBg: "#ffffff", accent: "#1d6fa4", accentSoft: "#e0f0fb",
      heroText: "#0f2035", bodyText: "#2a4a66", subtleText: "#6080a0",
      cardBg: "#ffffff", cardBorder: "#d0e8f5", divider: "#e5f0f8",
    },
    heroCta: "Termin online buchen",
    navLinks: ["Leistungen", "Team", "Praxis", "Kontakt"],
    heroHeadline: (b) => `${b} –\nKompetenz,\ndie vertraut.`,
    heroSub: "Moderne Medizin mit menschlicher Wärme – für Ihre Gesundheit und Ihr Wohlbefinden.",
    services: ["Allgemeinmedizin", "Vorsorge & Check-up", "Impfberatung", "Chronische Erkrankungen"],
    trust: ["Kassen- & Privatpatienten", "Modernste Ausstattung", "15 Min. Wartezeit im Schnitt"],
  },

  ecommerce: {
    label: "Online-Shop & E-Commerce",
    direction: "Verkaufsstark, produktfokussiert, conversion-optimiert",
    problems: [
      "Zu viele Klicks bis zum Kauf – Kunden brechen vorher ab",
      "Produktbilder nicht professionell – senkt Kaufbereitschaft massiv",
      "Fehlende Trust-Elemente: keine Bewertungen, kein Rückgabehinweis",
    ],
    potentials: [
      "One-Click-to-Cart im Hero steigert Conversion um bis zu 55 %",
      "Professionelle Produktbilder und Zoom-Funktion erhöhen AOV um 30 %",
      "Sichtbare Bewertungen und Rückgabegarantie halbieren die Abbruchrate",
    ],
    colors: {
      pageBg: "#f9fafb", navBg: "#ffffff", accent: "#111111", accentSoft: "#f4f4f4",
      heroText: "#111111", bodyText: "#374151", subtleText: "#9ca3af",
      cardBg: "#ffffff", cardBorder: "#e5e7eb", divider: "#f0f0f0",
    },
    heroCta: "Jetzt shoppen",
    navLinks: ["Produkte", "Kategorien", "Sale", "Über uns"],
    heroHeadline: (b) => `${b} –\nQualität, die\nüberzeugt.`,
    heroSub: "Entdecke unsere Kollektion – handverlesen, fair produziert, schnell geliefert.",
    services: ["Neue Kollektion", "Bestseller", "Sale – bis 40%", "Geschenksets"],
    trust: ["Gratis Versand ab 49 €", "30 Tage Rückgabe", "4,8 Sterne · 2.400 Bewertungen"],
  },

  creative: {
    label: "Kreativagentur & Design",
    direction: "Bold, editorial, unvergesslich",
    problems: [
      "Portfolio wirkt generisch – kein Alleinstellungsmerkmal erkennbar",
      "Kein klarer Prozess erklärt – Kunden wissen nicht, wie die Zusammenarbeit abläuft",
      "Kontaktanfrage zu versteckt – zu wenig Anfragen trotz gutem Portfolio",
    ],
    potentials: [
      "Bold Brand-Statement im Hero: Erstbesucher bleiben 3× länger auf der Seite",
      "Case-Study-Format statt Bildergalerie zeigt Problemlösung und erhöht Conversion",
      "Prominentes 'Projekt starten' reduziert Kontakthürde massiv",
    ],
    colors: {
      pageBg: "#080808", navBg: "#050505", accent: "#e040fb", accentSoft: "#1f0626",
      heroText: "#ffffff", bodyText: "#a0a0a0", subtleText: "#505050",
      cardBg: "rgba(224,64,251,0.06)", cardBorder: "rgba(224,64,251,0.15)", divider: "rgba(255,255,255,0.06)",
    },
    heroCta: "Projekt starten",
    navLinks: ["Work", "Services", "About", "Contact"],
    heroHeadline: (b) => `${b}.\nWir bauen\nMarken, die bleiben.`,
    heroSub: "Strategie, Design und Technologie – für Unternehmen, die sich abheben wollen.",
    services: ["Brand Identity", "Web Design", "Motion & Film", "Kampagnen"],
    trust: ["80+ Projekte", "Awwwards-nominiert", "Kunden in 12 Ländern"],
  },

  coaching: {
    label: "Coaching & Beratung",
    direction: "Persönlich, authentisch, wirkungsstark",
    problems: [
      "Kein starkes Warum – Besucher verstehen nicht, warum gerade du der Richtige bist",
      "Fehlende Social Proof – keine Testimonials, keine Ergebnisse sichtbar",
      "Zu abstrakt – Angebot unklar, kein konkreter nächster Schritt",
    ],
    potentials: [
      "Authentisches Video-Statement steigert Vertrauen und Buchungsrate um 50 %",
      "Testimonials mit konkreten Ergebnissen überzeugen besser als jedes Argument",
      "Klarer Erstgespräch-CTA senkt Einstiegshürde auf ein Minimum",
    ],
    colors: {
      pageBg: "#fafaf8", navBg: "#ffffff", accent: "#2d6a4f", accentSoft: "#e8f5ee",
      heroText: "#1a2a20", bodyText: "#3d5248", subtleText: "#7a9e8c",
      cardBg: "#ffffff", cardBorder: "#c8e0d0", divider: "#e8f0eb",
    },
    heroCta: "Erstgespräch buchen",
    navLinks: ["Angebot", "Über mich", "Ergebnisse", "Kontakt"],
    heroHeadline: (b) => `${b} –\nDein Wachstum\nbeginnt hier.`,
    heroSub: "Persönliches Coaching mit nachweisbaren Ergebnissen – online und vor Ort.",
    services: ["Einzelcoaching", "Gruppenworkshops", "Online-Programme", "Strategieberatung"],
    trust: ["200+ Klienten", "94 % Weiterempfehlung", "Zertifizierter Coach"],
  },

  corporate: {
    label: "Unternehmen & B2B",
    direction: "Professionell, klar, vertrauenswürdig",
    problems: [
      "Kein klares Wertversprechen – Besucher verstehen das Angebot nicht sofort",
      "Fehlende Lead-Generierung – kein Formular, kein CTA, kein nächster Schritt",
      "Design wirkt veraltet – schadet dem ersten Eindruck bei Businesskunden",
    ],
    potentials: [
      "Klare Value-Proposition im Hero: +45 % mehr qualifizierte Anfragen",
      "Fallstudien mit Ergebnissen steigern B2B-Vertrauen massiv",
      "Modernes Design signalisiert Professionalität und rechtfertigt höhere Preise",
    ],
    colors: {
      pageBg: "#f8f9fa", navBg: "#ffffff", accent: "#1e293b", accentSoft: "#f1f5f9",
      heroText: "#0f172a", bodyText: "#334155", subtleText: "#94a3b8",
      cardBg: "#ffffff", cardBorder: "#e2e8f0", divider: "#f0f4f8",
    },
    heroCta: "Beratung anfragen",
    navLinks: ["Leistungen", "Referenzen", "Team", "Blog", "Kontakt"],
    heroHeadline: (b) => `${b} –\nLösungen, die\nwirken.`,
    heroSub: "Strategische Beratung und messbare Ergebnisse – für Unternehmen, die wachsen wollen.",
    services: ["Strategieberatung", "Prozessoptimierung", "Digitale Transformation", "Interim Management"],
    trust: ["50+ Referenzprojekte", "DAX-Kunden", "Seit 2008 am Markt"],
  },
};

/* ═══════════════════════════════════════════════════════
   KEYWORD DETECTION
═══════════════════════════════════════════════════════ */
const KEYWORDS: Record<IndustryKey, string[]> = {
  restaurant: ["restaurant","café","cafe","bistro","speisekarte","essen","küche","food","gastro","pizzeria","steakhouse","sushi","menu","gastronomie","wirtshaus","grill","wein","brunch","dinner","mittagstisch","reservierung","lokal","kneipe"],
  immobilien: ["immobilien","makler","wohnung","haus","apartment","miete","kauf","property","neubau","grundstück","eigentum","mietobjekt","kaufobjekt","expose","quadratmeter","mieten","kaufen"],
  handwerk: ["handwerk","maler","elektriker","klempner","dachdecker","tischler","montage","reparatur","installation","heizung","sanitär","zimmermann","fliesenleger","meister","betrieb","renovierung","umbau","bau","schlüsseldienst"],
  fitness: ["fitness","sport","training","gym","personal trainer","crossfit","yoga","pilates","kraft","bootcamp","aerobic","ausdauer","mitgliedschaft","studio","muskeln","muskelaufbau"],
  beauty: ["beauty","kosmetik","friseur","salon","nails","massage","spa","wellness","haare","wimpern","permanent","make-up","schönheit","pflege","gesichtsbehandlung","pediküre","maniküre"],
  kanzlei: ["rechtsanwalt","kanzlei","anwalt","recht","law","legal","steuerberater","notar","fachanwalt","rechtsbeistand","jurist","mandant","klage","vertrag"],
  medizin: ["arzt","praxis","klinik","zahnarzt","therapie","physiotherapie","heilpraktiker","medizin","behandlung","patient","krankenhaus","chirurgie","hausarzt","facharzt","rezept","vorsorge"],
  ecommerce: ["shop","kaufen","produkt","warenkorb","bestellen","store","versand","kollektion","sale","rabatt","preis","angebot","lieferung","artikel"],
  creative: ["agentur","design","portfolio","kreativ","fotograf","videograf","artdirector","grafiker","branding","illustration","photography","film","werbeagentur","media"],
  coaching: ["coach","coaching","beratung","consulting","seminar","speaker","mentor","entwicklung","persönlichkeit","karriere","lebensberatung","business coaching","mastermind"],
  corporate: ["solutions","gmbh","ag","unternehmensberatung","holding","group","services","b2b","enterprise","management","strategie","consulting"],
};

function detectIndustry(data: SiteData): IndustryKey {
  const haystack = [data.domain, data.title ?? "", data.description ?? "", data.bodyText ?? ""].join(" ").toLowerCase();
  const scores: Partial<Record<IndustryKey, number>> = {};
  for (const [ind, kws] of Object.entries(KEYWORDS) as [IndustryKey, string[]][]) {
    let s = 0;
    for (const kw of kws) if (haystack.includes(kw)) s += kw.length > 6 ? 3 : 1;
    if (s > 0) scores[ind] = s;
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return (sorted[0]?.[0] as IndustryKey) ?? "corporate";
}

/* ═══════════════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════════════ */
function hashStr(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i);
  return Math.abs(h);
}

function extractDomain(url: string): string {
  let u = url.trim();
  if (!u.startsWith("http")) u = "https://" + u;
  try { return new URL(u).hostname.replace(/^www\./, ""); }
  catch { return u.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0]; }
}

function extractBrand(domain: string): string {
  const n = domain.split(".")[0];
  return n.charAt(0).toUpperCase() + n.slice(1);
}

function isValidUrl(url: string): boolean {
  const clean = url.trim().replace(/^https?:\/\//, "").replace(/^www\./, "");
  return /^[\w-]+(\.[\w-]+)+/.test(clean);
}

/* ═══════════════════════════════════════════════════════
   DEVICE FRAME HELPERS
═══════════════════════════════════════════════════════ */
function Scaled({ w, h, scale, children }: { w: number; h: number; scale: number; children: React.ReactNode }) {
  return (
    <div style={{ width: w * scale, height: h * scale, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
        {children}
      </div>
    </div>
  );
}

function LaptopFrame({ cW, cH, children }: { cW: number; cH: number; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
      <div style={{ background: "linear-gradient(160deg,#2e2e2e,#1a1a1a)", borderRadius: "14px 14px 0 0", padding: "12px 12px 0", boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 32px 64px rgba(0,0,0,0.55)" }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#2a2a2a", border: "1px solid #333", margin: "0 auto 9px" }} />
        <div style={{ width: cW, height: cH, overflow: "hidden", borderRadius: "3px 3px 0 0", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.4)" }}>{children}</div>
      </div>
      <div style={{ width: cW + 24, height: 16, background: "linear-gradient(180deg,#252525,#1e1e1e)" }} />
      <div style={{ width: (cW + 24) * 1.1, height: 10, background: "linear-gradient(180deg,#1e1e1e,#161616)", borderRadius: "0 0 8px 8px", boxShadow: "0 6px 24px rgba(0,0,0,0.45)" }}>
        <div style={{ margin: "0 auto", width: "42%", height: 4, background: "#141414", borderRadius: "0 0 4px 4px" }} />
      </div>
    </div>
  );
}

function TabletFrame({ cW, cH, children }: { cW: number; cH: number; children: React.ReactNode }) {
  return (
    <div style={{ background: "linear-gradient(145deg,#2e2e2e,#1e1e1e)", borderRadius: 20, padding: 16, boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 18px 50px rgba(0,0,0,0.55)", position: "relative", display: "inline-block", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 15, left: "50%", transform: "translateX(-50%)", width: 5, height: 5, borderRadius: "50%", background: "#333" }} />
      <div style={{ width: cW, height: cH, overflow: "hidden", borderRadius: 7, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)" }}>{children}</div>
      <div style={{ width: 54, height: 4, background: "#333", borderRadius: 2, margin: "8px auto 0" }} />
    </div>
  );
}

function PhoneFrame({ cW, cH, children }: { cW: number; cH: number; children: React.ReactNode }) {
  return (
    <div style={{ background: "linear-gradient(145deg,#2e2e2e,#1c1c1c)", borderRadius: 40, padding: 11, boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 18px 50px rgba(0,0,0,0.55)", position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", width: 72, height: 20, background: "#000", borderRadius: 10, zIndex: 20 }} />
      <div style={{ position: "absolute", right: -2, top: "30%", width: 2.5, height: 44, background: "#2a2a2a", borderRadius: "0 2px 2px 0" }} />
      <div style={{ position: "absolute", left: -2, top: "25%", width: 2.5, height: 26, background: "#2a2a2a", borderRadius: "2px 0 0 2px" }} />
      <div style={{ position: "absolute", left: -2, top: "36%", width: 2.5, height: 26, background: "#2a2a2a", borderRadius: "2px 0 0 2px" }} />
      <div style={{ width: cW, height: cH, overflow: "hidden", borderRadius: 32, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)" }}>{children}</div>
      <div style={{ width: 72, height: 3, background: "rgba(255,255,255,0.18)", borderRadius: 2, margin: "7px auto 0" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MOCKUP TEMPLATES  (1440 × 900, full-size)
═══════════════════════════════════════════════════════ */

/* ── shared nav row ── */
function MockupNav({ c, brand, cta }: { c: Colors; brand: string; cta: string; navLinks: string[] }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", background: c.navBg, borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: c.accent }} />
        <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18, letterSpacing: -0.5 }}>{brand}</span>
      </div>
      <div style={{ display: "flex", gap: 32 }}>
        {["Leistungen", "Über uns", "Portfolio", "Kontakt"].map(l => (
          <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>
        ))}
      </div>
      <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "10px 22px", fontSize: 14, fontWeight: 700 }}>{cta}</div>
    </div>
  );
}

/* ── THEME A: Dark Luxury (restaurant, kanzlei) ── */
function DarkLuxuryMockup({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const isRestaurant = industry === "restaurant";
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -120, left: "50%", transform: "translateX(-50%)", width: 800, height: 600, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 65%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${c.accent}, ${c.accent}99)`, boxShadow: `0 4px 14px ${c.accent}44` }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18 }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 700, boxShadow: `0 4px 18px ${c.accent}44` }}>{profile.heroCta}</div>
      </div>

      {/* Hero */}
      <div style={{ display: "flex", gap: 56, padding: "60px 72px 44px", position: "relative", zIndex: 5 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 22, background: c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
            <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>{isRestaurant ? "Täglich geöffnet · Frankfurt" : "Kanzlei · Frankfurt am Main"}</span>
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: -3, lineHeight: 1.04, marginBottom: 20 }}>
            {lines.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>{profile.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 44 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "13px 28px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 24px ${c.accent}44` }}>{profile.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "13px 28px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          {/* Trust badges */}
          <div style={{ display: "flex", gap: 20 }}>
            {profile.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 7, background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 14px" }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.accent }} />
                <span style={{ color: c.bodyText, fontSize: 12, fontWeight: 500 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        {isRestaurant ? (
          <div style={{ width: 340, flexShrink: 0, background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 20, padding: 28 }}>
            <p style={{ color: c.bodyText, fontSize: 12, fontWeight: 600, marginBottom: 16, letterSpacing: 0.5, textTransform: "uppercase" }}>Tisch reservieren</p>
            {[["Datum", "Heute Abend"], ["Uhrzeit", "19:00 Uhr"], ["Personen", "2 Gäste"]].map(([l, v]) => (
              <div key={l} style={{ marginBottom: 12, background: `${c.accent}0a`, border: `1px solid ${c.cardBorder}`, borderRadius: 10, padding: "12px 16px" }}>
                <div style={{ color: c.subtleText, fontSize: 10, marginBottom: 3 }}>{l}</div>
                <div style={{ color: c.heroText, fontSize: 14, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
            <div style={{ background: c.accent, borderRadius: 10, padding: "14px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 8, boxShadow: `0 6px 18px ${c.accent}44` }}>Jetzt reservieren →</div>
          </div>
        ) : (
          <div style={{ width: 340, flexShrink: 0, background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 20, padding: 28 }}>
            <p style={{ color: c.bodyText, fontSize: 12, fontWeight: 600, marginBottom: 16, letterSpacing: 0.5, textTransform: "uppercase" }}>Rechtsgebiete</p>
            {profile.services.map(s => (
              <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${c.divider}` }}>
                <span style={{ color: c.heroText, fontSize: 14, fontWeight: 500 }}>{s}</span>
                <span style={{ color: c.accent, fontSize: 12 }}>→</span>
              </div>
            ))}
            <div style={{ background: c.accent, borderRadius: 10, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 16 }}>{profile.heroCta}</div>
          </div>
        )}
      </div>

      {/* Service cards */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${profile.services.length},1fr)`, gap: 14, padding: "0 72px", position: "relative", zIndex: 5 }}>
        {profile.services.map((s, i) => (
          <div key={s} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "20px 22px" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: i === 0 ? c.accent : `${c.accent}22`, marginBottom: 12 }} />
            <div style={{ color: c.heroText, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{s}</div>
            <div style={{ color: c.subtleText, fontSize: 13 }}>Mehr erfahren →</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── THEME B: Dark Bold (handwerk, fitness) ── */
function DarkBoldMockup({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const isFitness = industry === "fitness";
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 400, background: `linear-gradient(180deg, ${c.accent}0c 0%, transparent 100%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 900, fontSize: 18, letterSpacing: isFitness ? 1 : -0.5, textTransform: isFitness ? "uppercase" : "none" }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        {isFitness ? (
          <div style={{ background: c.accent, color: "#000", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5 }}>{profile.heroCta}</div>
        ) : (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ color: c.accent, fontWeight: 800, fontSize: 14 }}>📞 069 / 123 456</span>
            <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 22px", fontSize: 14, fontWeight: 700 }}>{profile.heroCta}</div>
          </div>
        )}
      </div>

      {/* Hero */}
      <div style={{ padding: "64px 72px 40px", position: "relative", zIndex: 5, display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          {!isFitness && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 20, background: c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
              <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>Meisterbetrieb · Frankfurt & Umgebung</span>
            </div>
          )}
          <div style={{ fontSize: isFitness ? 80 : 58, fontWeight: 900, letterSpacing: isFitness ? -2 : -2.5, lineHeight: 1.0, marginBottom: 22, textTransform: isFitness ? "uppercase" : "none" }}>
            {lines.map((l, i) => (
              <div key={i} style={{ color: i === 2 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.65, maxWidth: 440, marginBottom: 32 }}>{profile.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "14px 32px", color: isFitness ? "#000" : "#fff", fontSize: 15, fontWeight: 800 }}>{profile.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 28px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          {/* Trust / stats */}
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {profile.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 10 }}>
                <span style={{ color: c.accent, fontSize: 14, fontWeight: 700 }}>✓</span>
                <span style={{ color: c.bodyText, fontSize: 12, fontWeight: 500 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: stats / class schedule */}
        <div style={{ width: 360, flexShrink: 0 }}>
          {isFitness ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[{ v: "1.200+", l: "Mitglieder" }, { v: "48", l: "Kurse / Woche" }, { v: "8", l: "Trainer" }, { v: "∞", l: "Motivation" }].map(s => (
                <div key={s.l} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "20px", textAlign: "center" }}>
                  <div style={{ color: c.accent, fontSize: 32, fontWeight: 900, letterSpacing: -2 }}>{s.v}</div>
                  <div style={{ color: c.subtleText, fontSize: 12, marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {profile.services.map((s, i) => (
                <div key={s} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "18px 20px" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: i === 0 ? c.accent : `${c.accent}22`, marginBottom: 10 }} />
                  <div style={{ color: c.heroText, fontWeight: 700, fontSize: 14 }}>{s}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom strip */}
      <div style={{ margin: "0 72px", padding: "18px 24px", background: c.cardBg, borderRadius: 14, border: `1px solid ${c.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: c.bodyText, fontSize: 14 }}>{isFitness ? "Jetzt Mitglied werden – kein Jahresvertrag, jederzeit kündbar." : "Kostenloser Vor-Ort-Termin – wir kommen zu Ihnen."}</span>
        <div style={{ background: c.accent, borderRadius: 100, padding: "10px 22px", color: isFitness ? "#000" : "#fff", fontSize: 14, fontWeight: 700 }}>{profile.heroCta} →</div>
      </div>
    </div>
  );
}

/* ── THEME C: Light Professional (immobilien, medizin, corporate) ── */
function LightProfessionalMockup({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const isMedizin = industry === "medizin";
  const isImmobilien = industry === "immobilien";
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 72px", background: c.navBg, borderBottom: `1px solid ${c.divider}`, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18 }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 24px", fontSize: 14, fontWeight: 700 }}>{profile.heroCta}</div>
      </div>

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${c.accentSoft} 0%, ${c.pageBg} 60%)`, padding: "60px 72px 44px", display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 20, background: `${c.accent}15`, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
            <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>
              {isMedizin ? "Kassen- & Privatpatienten · Frankfurt" : isImmobilien ? "Ihr Makler in Frankfurt & Rhein-Main" : "Ihr Partner für nachhaltiges Wachstum"}
            </span>
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1.05, marginBottom: 20 }}>
            {lines.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>{profile.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "13px 28px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 22px ${c.accent}33` }}>{profile.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "13px 26px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {profile.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: c.accent, fontWeight: 700, fontSize: 13 }}>✓</span>
                <span style={{ color: c.subtleText, fontSize: 13 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: booking/search card */}
        <div style={{ width: 380, flexShrink: 0, background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 8px 40px rgba(0,0,0,0.1)", border: `1px solid ${c.cardBorder}` }}>
          <p style={{ color: c.heroText, fontWeight: 700, fontSize: 16, marginBottom: 18 }}>
            {isMedizin ? "Termin online buchen" : isImmobilien ? "Objekt suchen" : "Erstgespräch vereinbaren"}
          </p>
          {(isMedizin ? [["Name", "Max Mustermann"], ["Datum", "Heute wählen"], ["Anliegen", "Allgemein"]] :
            isImmobilien ? [["Ort / PLZ", "Frankfurt"], ["Art", "Kaufen"], ["Budget", "bis 500.000 €"]] :
            [["Name", "Ihr Name"], ["E-Mail", "ihre@email.de"], ["Thema", "Kurz beschreiben…"]]).map(([l, p]) => (
            <div key={l} style={{ marginBottom: 12 }}>
              <div style={{ color: c.subtleText, fontSize: 11, fontWeight: 600, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.5 }}>{l}</div>
              <div style={{ background: c.pageBg, border: `1px solid ${c.cardBorder}`, borderRadius: 10, padding: "11px 14px", color: c.subtleText, fontSize: 14 }}>{p}</div>
            </div>
          ))}
          <div style={{ background: c.accent, borderRadius: 10, padding: "14px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 6 }}>{profile.heroCta} →</div>
        </div>
      </div>

      {/* Cards strip */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${profile.services.length},1fr)`, gap: 14, padding: "22px 72px 0", borderTop: `1px solid ${c.divider}` }}>
        {profile.services.map((s, i) => (
          <div key={s} style={{ background: "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 16, padding: "20px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: i === 0 ? c.accent : c.accentSoft, marginBottom: 12 }} />
            <div style={{ color: c.heroText, fontWeight: 700, fontSize: 15, marginBottom: 5 }}>{s}</div>
            <div style={{ color: c.subtleText, fontSize: 13 }}>Mehr erfahren →</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── THEME D: Light Warm (beauty, coaching) ── */
function LightWarmMockup({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const isBeauty = industry === "beauty";
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      {/* Subtle soft gradient bg */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 600, height: 600, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", background: c.navBg, borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${c.accent}, ${c.accent}99)` }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18, letterSpacing: -0.3 }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 24px", fontSize: 14, fontWeight: 700 }}>{profile.heroCta}</div>
      </div>

      {/* Hero */}
      <div style={{ display: "flex", gap: 64, padding: "64px 72px 44px", alignItems: "center", position: "relative", zIndex: 5 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: c.accent, letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>
            {isBeauty ? "Schönheit & Pflege · Frankfurt" : "Persönliches Coaching · Online & Vor Ort"}
          </div>
          <div style={{ fontSize: 62, fontWeight: 900, letterSpacing: -3, lineHeight: 1.02, marginBottom: 20 }}>
            {lines.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.72, maxWidth: 400, marginBottom: 32 }}>{profile.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "14px 30px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 22px ${c.accent}33` }}>{profile.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 26px", color: c.bodyText, fontSize: 15 }}>Leistungen ansehen</div>
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {profile.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: c.accent, fontWeight: 700, fontSize: 12 }}>★</span>
                <span style={{ color: c.subtleText, fontSize: 12 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: service menu card */}
        <div style={{ width: 360, flexShrink: 0, background: "#fff", borderRadius: 20, padding: "28px 28px", boxShadow: `0 12px 48px rgba(0,0,0,0.08)`, border: `1px solid ${c.divider}` }}>
          <p style={{ color: c.subtleText, fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 18 }}>
            {isBeauty ? "Unsere Behandlungen" : "Mein Angebot"}
          </p>
          {profile.services.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 0", borderBottom: i < profile.services.length - 1 ? `1px solid ${c.divider}` : "none" }}>
              <div>
                <div style={{ color: c.heroText, fontWeight: 600, fontSize: 14 }}>{s}</div>
                <div style={{ color: c.subtleText, fontSize: 12, marginTop: 2 }}>ab 60 min</div>
              </div>
              <div style={{ color: c.accent, fontWeight: 700, fontSize: 14 }}>ab 49 €</div>
            </div>
          ))}
          <div style={{ background: c.accent, borderRadius: 10, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 16 }}>{profile.heroCta} →</div>
        </div>
      </div>

      {/* Trust strip */}
      <div style={{ margin: "0 72px", padding: "18px 24px", background: "#fff", borderRadius: 14, border: `1px solid ${c.divider}`, display: "flex", justifyContent: "space-around", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        {profile.trust.map(t => (
          <div key={t} style={{ textAlign: "center" }}>
            <div style={{ color: c.accent, fontWeight: 800, fontSize: 18 }}>✓</div>
            <div style={{ color: c.heroText, fontSize: 12, fontWeight: 600, marginTop: 4 }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── THEME E: Editorial (creative) ── */
function EditorialMockup({ brand, profile }: { brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -80, left: "30%", width: 500, height: 500, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <span style={{ color: c.heroText, fontWeight: 900, fontSize: 20, letterSpacing: -0.5 }}>{brand}</span>
        <div style={{ display: "flex", gap: 36 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#000", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 800 }}>{profile.heroCta}</div>
      </div>

      {/* Hero – bold editorial */}
      <div style={{ padding: "60px 72px 40px", position: "relative", zIndex: 5 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 40 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: -5, lineHeight: 0.95, marginBottom: 28 }}>
              {lines.map((l, i) => (
                <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ background: c.accent, borderRadius: 100, padding: "14px 30px", color: "#000", fontSize: 15, fontWeight: 800 }}>{profile.heroCta}</div>
              <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 26px", color: c.bodyText, fontSize: 15 }}>Our Work</div>
            </div>
          </div>
          <div style={{ width: 380, flexShrink: 0, paddingTop: 10 }}>
            <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, marginBottom: 28 }}>{profile.heroSub}</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {profile.trust.map(t => (
                <div key={t} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px", color: c.bodyText, fontSize: 12 }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio grid */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12, padding: "0 72px" }}>
        {[["#1a0a22", "Brand Identity"], ["#0a1a22", "Web Design"], ["#220a14", "Motion & Film"]].map(([bg, label], i) => (
          <div key={label} style={{ background: bg, borderRadius: 16, height: i === 0 ? 220 : 104, display: "flex", alignItems: "flex-end", padding: "16px 20px", border: `1px solid ${c.cardBorder}`, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg, ${c.accent}22, transparent)` }} />
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, position: "relative", zIndex: 1 }}>{label} →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── THEME F: Ecommerce ── */
function EcommerceMockup({ brand, profile }: { brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 72px", background: "#fff", borderBottom: `1px solid ${c.divider}`, boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 17 }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {profile.navLinks.map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ background: c.accentSoft, borderRadius: 100, padding: "8px 18px", color: c.heroText, fontSize: 13, fontWeight: 600 }}>🔍 Suchen</div>
          <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "8px 18px", fontSize: 13, fontWeight: 700 }}>🛒 Warenkorb</div>
        </div>
      </div>

      {/* Hero banner */}
      <div style={{ background: `linear-gradient(135deg, #f9fafb 0%, ${c.accentSoft} 100%)`, padding: "44px 72px", display: "flex", gap: 48, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ background: "#ef4444", color: "#fff", display: "inline-block", borderRadius: 100, padding: "5px 14px", fontSize: 12, fontWeight: 700, marginBottom: 16 }}>SALE – bis zu 40 % sparen</div>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1.05, marginBottom: 16 }}>
            {lines.map((l, i) => <div key={i} style={{ color: c.heroText }}>{l}</div>)}
          </div>
          <div style={{ color: c.bodyText, fontSize: 16, marginBottom: 24 }}>{profile.heroSub}</div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "12px 28px", color: "#fff", fontSize: 15, fontWeight: 700 }}>Jetzt shoppen →</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "12px 24px", color: c.bodyText, fontSize: 15 }}>Bestseller</div>
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
            {profile.trust.map(t => <span key={t} style={{ color: c.subtleText, fontSize: 12 }}>✓ {t}</span>)}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: 380, flexShrink: 0 }}>
          {profile.services.map((s, i) => (
            <div key={s} style={{ background: "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "16px 16px" }}>
              <div style={{ height: 70, background: `linear-gradient(135deg, ${c.accentSoft}, ${c.cardBorder})`, borderRadius: 10, marginBottom: 10 }} />
              <div style={{ color: c.heroText, fontSize: 12, fontWeight: 700 }}>{s}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                <span style={{ color: c.heroText, fontWeight: 800, fontSize: 14 }}>{i === 0 ? "39,90 €" : i === 1 ? "24,90 €" : i === 2 ? "ab 9,90 €" : "49,90 €"}</span>
                <div style={{ background: c.accent, borderRadius: 100, padding: "4px 10px", color: "#fff", fontSize: 11, fontWeight: 700 }}>+</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Mobile mockup (390 × 844) – adapts to any industry colors ── */
function MobileMockup({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  const c = profile.colors;
  const isDark = ["restaurant","handwerk","fitness","kanzlei","creative"].includes(industry);
  const lines = profile.heroHeadline(brand).split("\n");

  return (
    <div style={{ width: 390, height: 844, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 320, height: 320, background: `radial-gradient(ellipse, ${c.accent}20 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "62px 22px 18px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 15 }}>{brand}</span>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: isDark ? "rgba(255,255,255,0.07)" : "#f4f4f4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: c.subtleText, fontSize: 14 }}>☰</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{ padding: "32px 22px 22px", position: "relative", zIndex: 5 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 16, background: isDark ? `${c.accent}12` : c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "5px 12px" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.accent }} />
          <span style={{ color: c.accent, fontSize: 11, fontWeight: 600 }}>{profile.label}</span>
        </div>
        <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: -2, lineHeight: 1.06, marginBottom: 14 }}>
          {lines.map((l, i) => (
            <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
          ))}
        </div>
        <div style={{ color: c.bodyText, fontSize: 14, lineHeight: 1.65, marginBottom: 22 }}>{profile.heroSub}</div>
        <div style={{ background: c.accent, borderRadius: 100, padding: "13px 22px", color: isDark && industry === "fitness" ? "#000" : "#fff", fontSize: 15, fontWeight: 700, textAlign: "center", boxShadow: `0 6px 18px ${c.accent}38`, marginBottom: 16 }}>{profile.heroCta} →</div>
        {/* Stats row */}
        <div style={{ display: "flex", background: isDark ? "rgba(255,255,255,0.04)" : "#fff", borderRadius: 12, overflow: "hidden", border: `1px solid ${c.cardBorder}`, boxShadow: isDark ? "none" : "0 2px 8px rgba(0,0,0,0.05)" }}>
          {profile.trust.slice(0, 3).map((t, i) => (
            <div key={t} style={{ flex: 1, padding: "11px 8px", textAlign: "center", borderRight: i < 2 ? `1px solid ${c.divider}` : "none" }}>
              <div style={{ color: c.heroText, fontSize: 12, fontWeight: 700 }}>{t.split(" ").slice(0, 2).join(" ")}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Service list */}
      <div style={{ padding: "0 22px", display: "flex", flexDirection: "column", gap: 8 }}>
        {profile.services.slice(0, 3).map(s => (
          <div key={s} style={{ background: isDark ? c.cardBg : "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 12, padding: "13px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `${c.accent}22` }} />
              <span style={{ color: c.heroText, fontWeight: 600, fontSize: 14 }}>{s}</span>
            </div>
            <span style={{ color: c.accent, fontSize: 13 }}>→</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Dispatch mockup by industry ── */
function MockupDesktop({ industry, brand, profile }: { industry: IndustryKey; brand: string; profile: IndustryProfile }) {
  switch (industry) {
    case "restaurant":
    case "kanzlei":
      return <DarkLuxuryMockup industry={industry} brand={brand} profile={profile} />;
    case "handwerk":
    case "fitness":
      return <DarkBoldMockup industry={industry} brand={brand} profile={profile} />;
    case "immobilien":
    case "medizin":
    case "corporate":
      return <LightProfessionalMockup industry={industry} brand={brand} profile={profile} />;
    case "beauty":
    case "coaching":
      return <LightWarmMockup industry={industry} brand={brand} profile={profile} />;
    case "creative":
      return <EditorialMockup brand={brand} profile={profile} />;
    case "ecommerce":
      return <EcommerceMockup brand={brand} profile={profile} />;
    default:
      return <LightProfessionalMockup industry={industry} brand={brand} profile={profile} />;
  }
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════ */
const ANALYSIS_STEPS = [
  "Website wird abgerufen …",
  "Inhalte und Struktur werden analysiert …",
  "Branche und Designprobleme werden erkannt …",
  "Individuelles Redesign wird generiert …",
];
const STEP_MS = [700, 800, 900, 900];

const cardShadow = "0 4px 20px rgba(0,0,0,0.06)";
const h2style: React.CSSProperties = { fontSize: "clamp(26px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, margin: 0, color: "#0a0a0a" };

export default function WebsiteTransformation() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [inputUrl, setInputUrl] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [industry, setIndustry] = useState<IndustryKey>("corporate");
  const [revealInsights, setRevealInsights] = useState(false);
  const [revealPhone, setRevealPhone] = useState(false);
  const [revealDesktop, setRevealDesktop] = useState(false);
  const [revealTablet, setRevealTablet] = useState(false);
  const [revealCTA, setRevealCTA] = useState(false);

  /* responsive desktop scale */
  const [deskScale, setDeskScale] = useState(0.36);
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setDeskScale(w <= 900 ? Math.min(0.36, (w - 64) / 1440) : 0.36);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const deskW = Math.round(1440 * deskScale);
  const deskH = Math.round(900 * deskScale);
  const tabScale = 0.194;
  const tabW = Math.round(1440 * tabScale);
  const tabH = Math.round(900 * tabScale);
  const phoneScale = 0.360;
  const phoneW = Math.round(390 * phoneScale);
  const phoneH = Math.round(844 * phoneScale);

  const domain = url ? extractDomain(url) : "";
  const brand = domain ? extractBrand(domain) : "";
  const profile = PROFILES[industry];

  /* pick problem/potential variant by domain hash */
  const variant = domain ? hashStr(domain) % 3 : 0;
  const problem = profile.problems[Math.min(variant, profile.problems.length - 1)];
  const potential = profile.potentials[Math.min(variant, profile.potentials.length - 1)];

  const startAnalysis = useCallback(async () => {
    if (!isValidUrl(inputUrl)) {
      setUrlError("Bitte eine gültige URL eingeben – z.B. beispiel.de");
      return;
    }
    setUrlError("");
    const raw = inputUrl.trim();
    const fullUrl = raw.startsWith("http") ? raw : "https://" + raw;
    setUrl(fullUrl);
    setPhase("analyzing");
    setCurrentStep(0);
    setCompletedSteps([]);
    setSiteData(null);

    /* fetch in parallel with step animations */
    const fetchPromise = fetch("/api/analyze-website", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: fullUrl }),
    }).then(r => r.json()).catch(() => ({ success: false, domain: extractDomain(fullUrl) }));

    let elapsed = 0;
    ANALYSIS_STEPS.forEach((_, i) => {
      setTimeout(() => setCurrentStep(i), elapsed);
      elapsed += STEP_MS[i];
      const e = elapsed;
      setTimeout(() => setCompletedSteps(prev => [...prev, i]), e);
    });

    const minDuration = elapsed + 400;
    const [data] = await Promise.all([fetchPromise, new Promise(r => setTimeout(r, minDuration))]);

    const sd: SiteData = { success: data.success ?? false, domain: extractDomain(fullUrl), ...data };
    setSiteData(sd);
    setIndustry(detectIndustry(sd));
    setPhase("result");
  }, [inputUrl]);

  useEffect(() => {
    if (phase === "result") {
      const t0 = setTimeout(() => setRevealInsights(true), 80);
      const t1 = setTimeout(() => setRevealPhone(true), 380);
      const t2 = setTimeout(() => setRevealDesktop(true), 600);
      const t3 = setTimeout(() => setRevealTablet(true), 820);
      const t4 = setTimeout(() => setRevealCTA(true), 1100);
      return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
    } else {
      setRevealInsights(false); setRevealPhone(false); setRevealDesktop(false); setRevealTablet(false); setRevealCTA(false);
    }
  }, [phase]);

  const reset = () => {
    setPhase("idle"); setInputUrl(""); setUrl(""); setUrlError("");
    setCurrentStep(-1); setCompletedSteps([]); setSiteData(null);
  };

  /* ── shared btn style matching page ── */
  const btnPrimary: React.CSSProperties = {
    background: "#111", color: "#fff", border: "none", borderRadius: 100,
    padding: "13px 26px", fontSize: 14, fontWeight: 600, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 7,
    boxShadow: "0 4px 18px rgba(0,0,0,0.18)", transition: "opacity .15s", fontFamily: "inherit",
  };

  return (
    <section style={{ padding: "80px 24px 90px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ── Section header (matches page Pill + h2 style) ── */}
        <div data-anim="up" style={{ textAlign: "center", marginBottom: phase === "idle" ? 48 : 36 }}>
          <div style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "6px 18px", fontSize: 13, fontWeight: 500, color: "#555", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 18 }}>
            Website Transformation
          </div>
          <h2 style={h2style}>
            Wie sieht deine Website<br />
            <span style={{ color: "#6366f1" }}>in Zukunft aus?</span>
          </h2>
          {phase === "idle" && (
            <p style={{ fontSize: 17, color: "#666", lineHeight: 1.65, maxWidth: 480, margin: "16px auto 0" }}>
              Gib deine URL ein – wir analysieren deine Website, erkennen die Branche und zeigen dir dein individuelles Redesign.
            </p>
          )}
        </div>

        {/* ── IDLE: URL input ── */}
        {phase === "idle" && (
          <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{
              background: "#fff", borderRadius: 18,
              border: urlError ? "1.5px solid #ef4444" : "1.5px solid rgba(0,0,0,0.08)",
              padding: "6px 6px 6px 22px", display: "flex", alignItems: "center", gap: 12,
              boxShadow: "0 4px 24px rgba(0,0,0,0.07)", transition: "border-color 0.2s, box-shadow 0.2s",
            }}
              onFocusCapture={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(99,102,241,0.15)"; }}
              onBlurCapture={e => { e.currentTarget.style.borderColor = urlError ? "#ef4444" : "rgba(0,0,0,0.08)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.07)"; }}
            >
              <span style={{ color: "#bbb", fontSize: 16, flexShrink: 0 }}>🌐</span>
              <input
                type="url"
                placeholder="z.B. deinebusiness.de oder https://example.com"
                value={inputUrl}
                onChange={e => { setInputUrl(e.target.value); setUrlError(""); }}
                onKeyDown={e => e.key === "Enter" && startAnalysis()}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#111", fontSize: 15, fontFamily: "inherit", padding: "11px 0" }}
                autoComplete="url"
              />
              <button
                onClick={startAnalysis}
                style={btnPrimary}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                Analysieren →
              </button>
            </div>
            {urlError && <p style={{ color: "#ef4444", fontSize: 13, margin: 0, paddingLeft: 4 }}>{urlError}</p>}
            <p style={{ color: "#bbb", fontSize: 12, textAlign: "center", margin: 0 }}>
              100 % kostenlos · Keine Anmeldung · Individuelle Designvorschau
            </p>
          </div>
        )}

        {/* ── ANALYZING: progress steps ── */}
        {phase === "analyzing" && (
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: 32, boxShadow: cardShadow }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, paddingBottom: 20, borderBottom: "1px solid #f4f4f4" }}>
                <span style={{ fontSize: 14, color: "#bbb" }}>🌐</span>
                <span style={{ color: "#555", fontSize: 14, fontWeight: 500 }}>{extractDomain(url)}</span>
                <span style={{ marginLeft: "auto", background: "#f4f4f4", borderRadius: 100, padding: "3px 10px", fontSize: 11, color: "#888", fontWeight: 600 }}>Wird analysiert…</span>
              </div>
              {ANALYSIS_STEPS.map((step, i) => {
                const done = completedSteps.includes(i);
                const active = currentStep === i && !done;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: i < ANALYSIS_STEPS.length - 1 ? 16 : 0, opacity: i > currentStep ? 0.25 : 1, transition: "opacity 0.5s ease" }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? "#f0fdf4" : active ? "#eef2ff" : "#f9f9f9",
                      border: done ? "1.5px solid #86efac" : active ? "1.5px solid #a5b4fc" : "1.5px solid #e5e5e5",
                      transition: "all 0.4s ease",
                    }}>
                      {done ? (
                        <span style={{ color: "#16a34a", fontSize: 13, fontWeight: 700 }}>✓</span>
                      ) : active ? (
                        <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid transparent", borderTopColor: "#6366f1", animationName: "spin", animationDuration: "0.75s", animationTimingFunction: "linear", animationIterationCount: "infinite" }} />
                      ) : (
                        <span style={{ color: "#ccc", fontSize: 12, fontWeight: 600 }}>{i + 1}</span>
                      )}
                    </div>
                    <span style={{ color: done ? "#111" : active ? "#6366f1" : "#bbb", fontSize: 14, fontWeight: done || active ? 600 : 400, transition: "color 0.4s ease" }}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {phase === "result" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

            {/* Analysis insights (4 white cards) */}
            <div className="resp-grid-4" style={{
              width: "100%", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 44,
              opacity: revealInsights ? 1 : 0,
              transform: revealInsights ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}>
              {[
                { label: "Erkannte Branche", value: profile.label, icon: "🎯", color: "#6366f1" },
                { label: "Größtes Problem", value: problem, icon: "⚠️", color: "#ef4444" },
                { label: "Conversion-Potenzial", value: potential, icon: "📈", color: "#22c55e" },
                { label: "Designrichtung", value: profile.direction, icon: "✨", color: "#f59e0b" },
              ].map(card => (
                <div key={card.label} style={{ background: "#fff", borderRadius: 18, padding: "20px 20px", boxShadow: cardShadow }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 15 }}>{card.icon}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.2, textTransform: "uppercase" }}>{card.label}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#111", lineHeight: 1.55 }}>{card.value}</p>
                </div>
              ))}
            </div>

            {/* Before/After label */}
            <div style={{
              display: "flex", alignItems: "center", gap: 12, marginBottom: 32, flexWrap: "wrap", justifyContent: "center",
              opacity: revealDesktop ? 1 : 0,
              transform: revealDesktop ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}>
              <span style={{ background: "#fff1f1", border: "1px solid #fecaca", borderRadius: 100, padding: "5px 14px", color: "#ef4444", fontSize: 12, fontWeight: 600 }}>Vorher: {domain}</span>
              <span style={{ color: "#ccc", fontSize: 16 }}>→</span>
              <span style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 100, padding: "5px 14px", color: "#16a34a", fontSize: 12, fontWeight: 600 }}>Nachher: moondesignz Redesign</span>
              <button onClick={reset} style={{ background: "#f4f4f4", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 100, padding: "5px 14px", color: "#888", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#111"}
                onMouseLeave={e => e.currentTarget.style.color = "#888"}>
                Neue URL →
              </button>
            </div>

            {/* Device mockups */}
            <div className="wt-devices" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 28 }}>

              {/* Phone – left */}
              <div className="wt-phone" style={{
                opacity: revealPhone ? 1 : 0,
                transform: revealPhone ? "translateY(0) rotate(-2deg)" : "translateY(60px) rotate(-2deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <PhoneFrame cW={phoneW} cH={phoneH}>
                  <Scaled w={390} h={844} scale={phoneScale}>
                    <MobileMockup industry={industry} brand={brand} profile={profile} />
                  </Scaled>
                </PhoneFrame>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Smartphone</p>
              </div>

              {/* Desktop – center */}
              <div style={{
                opacity: revealDesktop ? 1 : 0,
                transform: revealDesktop ? "translateY(0)" : "translateY(80px)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <LaptopFrame cW={deskW} cH={deskH}>
                  <Scaled w={1440} h={900} scale={deskScale}>
                    <MockupDesktop industry={industry} brand={brand} profile={profile} />
                  </Scaled>
                </LaptopFrame>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Desktop</p>
              </div>

              {/* Tablet – right */}
              <div className="wt-tablet" style={{
                opacity: revealTablet ? 1 : 0,
                transform: revealTablet ? "translateY(0) rotate(1.5deg)" : "translateY(60px) rotate(1.5deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <TabletFrame cW={tabW} cH={tabH}>
                  <Scaled w={1440} h={900} scale={tabScale}>
                    <MockupDesktop industry={industry} brand={brand} profile={profile} />
                  </Scaled>
                </TabletFrame>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Tablet</p>
              </div>
            </div>

            {/* CTA */}
            <div style={{
              marginTop: 60, textAlign: "center", maxWidth: 580,
              opacity: revealCTA ? 1 : 0,
              transform: revealCTA ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}>
              <p style={{ color: "#888", fontSize: 14, margin: "0 0 10px" }}>Das könnte dein neuer Online-Auftritt sein.</p>
              <h3 style={{ fontSize: "clamp(20px,3vw,34px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 28px", color: "#0a0a0a", lineHeight: 1.2 }}>
                Willst du so eine Website<br />für dein Business?
              </h3>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="#termin"
                  onClick={e => { e.preventDefault(); document.getElementById("termin")?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{ ...btnPrimary, textDecoration: "none" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  💬 Meine Website transformieren lassen
                </a>
                <a
                  href="#termin"
                  onClick={e => { e.preventDefault(); document.getElementById("termin")?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{ display: "inline-flex", alignItems: "center", background: "#fff", color: "#555", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 100, padding: "13px 24px", fontSize: 14, fontWeight: 600, textDecoration: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", transition: "border-color 0.15s, color 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#111"; e.currentTarget.style.color = "#111"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)"; e.currentTarget.style.color = "#555"; }}
                >
                  Kostenlose Website-Analyse →
                </a>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
