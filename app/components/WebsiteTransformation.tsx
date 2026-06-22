"use client";
import { useState, useEffect, useCallback, useRef } from "react";

/* eslint-disable @typescript-eslint/no-unused-vars -- old static mockups are kept as visual references while the dynamic generator owns rendering. */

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

/** Personalized profile built from real site data + profile defaults */
interface RealProfile {
  brandName: string;
  navLinks: string[];
  heroCta: string;
  heroHeadline: string[];  // pre-split lines
  heroSub: string;
  services: string[];
  trust: string[];
  phone: string;
  location: string;
  colors: Colors;
  label: string;
  direction: string;
  confidence: number;
  confidenceLabel: string;
  images: { src: string; alt: string }[];
  palette: string[];
  snippets: string[];
  layoutSeed: number;
  designStyle: "editorial" | "conversion" | "premium" | "local" | "catalog" | "calm";
}

interface SiteData {
  success: boolean;
  domain: string;
  title?: string;
  description?: string;
  h1?: string;
  bodyText?: string;
  error?: string;
  // Enriched fields from enhanced API route
  brandName?: string;
  allHeadings?: string[];
  navLinks?: string[];
  ctaTexts?: string[];
  phoneNumber?: string;
  themeColor?: string;
  schemaType?: string;
  location?: string;
  images?: { src: string; alt: string }[];
  colors?: string[];
  textSnippets?: string[];
}

/* ═══════════════════════════════════════════════════════
   INDUSTRY PROFILES  (fallbacks — real data takes priority)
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
    label: "Handwerk & Service",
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
   KEYWORD DETECTION  (enriched with schema.org + more kws)
═══════════════════════════════════════════════════════ */
const SCHEMA_MAP: Record<string, IndustryKey> = {
  Restaurant: "restaurant", FoodEstablishment: "restaurant", Bakery: "restaurant",
  Cafe: "restaurant", BarOrPub: "restaurant", FastFoodRestaurant: "restaurant",
  CafeOrCoffeeShop: "restaurant", IceCreamShop: "restaurant",
  RealEstateAgent: "immobilien", RealEstateListing: "immobilien",
  HomeAndConstructionBusiness: "handwerk", Plumber: "handwerk",
  Electrician: "handwerk", GeneralContractor: "handwerk", Locksmith: "handwerk",
  HVACBusiness: "handwerk", RoofingContractor: "handwerk", AutoRepair: "handwerk",
  AutomotiveBusiness: "handwerk",
  ExerciseGym: "fitness", SportsActivityLocation: "fitness", SportsClub: "fitness",
  BeautySalon: "beauty", DaySpa: "beauty", HairSalon: "beauty", NailSalon: "beauty",
  HealthAndBeautyBusiness: "beauty",
  Attorney: "kanzlei", LegalService: "kanzlei", Notary: "kanzlei",
  AccountingService: "kanzlei",
  Physician: "medizin", MedicalClinic: "medizin", Hospital: "medizin",
  Dentist: "medizin", MedicalBusiness: "medizin", Pharmacy: "medizin",
  Physiotherapist: "medizin", Optician: "medizin",
  Store: "ecommerce", OnlineStore: "ecommerce",
};

const KEYWORDS: Record<IndustryKey, string[]> = {
  restaurant: ["restaurant","café","cafe","bistro","speisekarte","essen","küche","food","gastro","pizzeria","steakhouse","sushi","menu","gastronomie","wirtshaus","grill","wein","brunch","dinner","mittagstisch","reservierung","lokal","kneipe","bäckerei","konditorei","catering","takeaway","delivery","lieferservice"],
  immobilien: ["immobilien","makler","wohnung","haus","apartment","miete","kauf","property","neubau","grundstück","eigentum","mietobjekt","kaufobjekt","expose","quadratmeter","mieten","kaufen","vermietung","vermieten","baufinanzierung","immobilienberatung"],
  handwerk: ["handwerk","maler","elektriker","klempner","dachdecker","tischler","montage","reparatur","installation","heizung","sanitär","zimmermann","fliesenleger","meister","betrieb","renovierung","umbau","bau","schlüsseldienst","kfz","autowerkstatt","werkstatt","fahrzeug","reifenwechsel","inspektion","karosserie","lackierung","wartung","serviceintervall","mechaniker","autoreparatur","klimaanlage","hauptuntersuchung","hu","au"],
  fitness: ["fitness","sport","training","gym","personal trainer","crossfit","yoga","pilates","kraft","bootcamp","aerobic","ausdauer","mitgliedschaft","studio","muskeln","muskelaufbau","kampfsport","boxen","schwimmen","klettern","laufen","marathon","triathlon"],
  beauty: ["beauty","kosmetik","friseur","salon","nails","massage","spa","wellness","haare","wimpern","permanent","make-up","schönheit","pflege","gesichtsbehandlung","pediküre","maniküre","sugaring","waxing","microblading","lashes","hautpflege"],
  kanzlei: ["rechtsanwalt","kanzlei","anwalt","recht","law","legal","steuerberater","notar","fachanwalt","rechtsbeistand","jurist","mandant","klage","vertrag","steuern","buchführung","jahresabschluss","steuerberatung","wirtschaftsprüfer","insolvenz"],
  medizin: ["arzt","praxis","klinik","zahnarzt","therapie","physiotherapie","heilpraktiker","medizin","behandlung","patient","krankenhaus","chirurgie","hausarzt","facharzt","rezept","vorsorge","orthopädie","pädiatrie","gynäkologie","dermatologie","neurologie","kardiologie","ernährungsberatung","ergotherapie","logopädie","apotheke","optiker"],
  ecommerce: ["shop","kaufen","produkt","warenkorb","bestellen","store","versand","kollektion","sale","rabatt","preis","angebot","lieferung","artikel","onlineshop","mode","kleidung","schuhe","elektronik","möbel","spielzeug","kosmetikshop","boutique"],
  creative: ["agentur","design","portfolio","kreativ","fotograf","videograf","artdirector","grafiker","branding","illustration","photography","film","werbeagentur","media","content creator","influencer","webdesign","ui","ux","motion","animation"],
  coaching: ["coach","coaching","beratung","consulting","seminar","speaker","mentor","entwicklung","persönlichkeit","karriere","lebensberatung","business coaching","mastermind","online kurs","e-learning","webinar","ausbildung","zertifizierung","hypnose","nlp"],
  corporate: ["solutions","gmbh","ag","unternehmensberatung","holding","group","services","b2b","enterprise","management","strategie","consulting","softwareentwicklung","it-dienstleistungen","logistik","pharma","industrie","engineering"],
};

function getIndustryScores(data: SiteData): Partial<Record<IndustryKey, number>> {
  // Schema.org type has highest confidence
  if (data.schemaType && SCHEMA_MAP[data.schemaType]) {
    return { [SCHEMA_MAP[data.schemaType]]: 100 };
  }

  const haystack = [
    data.domain,
    data.title ?? "",
    data.description ?? "",
    data.bodyText ?? "",
    (data.allHeadings ?? []).join(" "),
    (data.navLinks ?? []).join(" "),
  ].join(" ").toLowerCase();

  const scores: Partial<Record<IndustryKey, number>> = {};
  for (const [ind, kws] of Object.entries(KEYWORDS) as [IndustryKey, string[]][]) {
    let s = 0;
    for (const kw of kws) {
      if (haystack.includes(kw)) s += kw.length > 6 ? 3 : 1;
    }
    if (s > 0) scores[ind] = s;
  }
  return scores;
}

function detectIndustry(data: SiteData): IndustryKey {
  const scores = getIndustryScores(data);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return (sorted[0]?.[0] as IndustryKey) ?? "corporate";
}

function industryConfidence(data: SiteData, industry: IndustryKey): number {
  const scores = getIndustryScores(data);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top = Number(scores[industry] ?? 0);
  const runnerUp = Number(sorted.find(([key]) => key !== industry)?.[1] ?? 0);
  let confidence = top >= 100 ? 96 : Math.min(92, 38 + top * 5 + Math.max(0, top - runnerUp) * 4);
  if ((data.title || data.description || data.bodyText) && top >= 4) confidence += 6;
  if (data.schemaType && SCHEMA_MAP[data.schemaType] === industry) confidence += 8;
  if (!data.success && top < 5) confidence = 42;
  return Math.max(30, Math.min(98, Math.round(confidence)));
}

/* ═══════════════════════════════════════════════════════
   PERSONALIZATION ENGINE
═══════════════════════════════════════════════════════ */
const SERVICE_STOPWORDS = /^(kontakt|über|about|home|willkommen|welcome|impressum|datenschutz|agb|faq|news|blog|team|galerie|gallery|referenzen|portfolio|karriere|jobs|presse|partner|bewertung|erfahrung|startseite|navigation|footer|copyright|sitemap|cookie|akzeptieren|ablehnen|mehr erfahren|read more|hier klicken|anmelden|login|logout|suche|search|sprache|language|öffnungszeiten|opening hours|anfahrt|wegbeschreibung|kontaktformular|schreib uns|schreiben sie|direkt kontakt|menü|menu|home|lesen sie|lesen|alle|unsere|ihr|ihre)$/i;

function extractServicesFromHeadings(headings: string[]): string[] {
  return headings
    .filter(h => !SERVICE_STOPWORDS.test(h.trim()))
    .filter(h => h.length >= 4 && h.length <= 52)
    .filter(h => !/^\d/.test(h))
    .filter(h => !/(https?|www\.|\.de|\.com)/i.test(h))
    .slice(0, 4);
}

function applyThemeColor(colors: Colors, themeColor: string): Colors {
  if (!themeColor || !/^#[0-9a-fA-F]{6}$/.test(themeColor)) return colors;
  // Check saturation — skip near-white, near-black, and gray tones
  const r = parseInt(themeColor.slice(1, 3), 16);
  const g = parseInt(themeColor.slice(3, 5), 16);
  const b = parseInt(themeColor.slice(5, 7), 16);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const saturation = max - min;
  const lightness = (max + min) / 2;
  if (saturation < 35 || lightness > 220 || lightness < 20) return colors;
  return {
    ...colors,
    accent: themeColor,
    accentSoft: themeColor + "18",
    cardBorder: themeColor + "28",
  };
}

function readableConfidenceLabel(score: number): string {
  if (score >= 82) return "hoch";
  if (score >= 62) return "mittel";
  return "vorsichtig";
}

function chooseDesignStyle(industry: IndustryKey, data: SiteData): RealProfile["designStyle"] {
  if (industry === "restaurant" || industry === "beauty") return "premium";
  if (industry === "handwerk") return "local";
  if (industry === "ecommerce" || industry === "immobilien") return "catalog";
  if (industry === "medizin" || industry === "kanzlei") return "calm";
  if (industry === "creative") return "editorial";
  const haystack = `${data.title ?? ""} ${data.description ?? ""} ${data.bodyText ?? ""}`.toLowerCase();
  if (/(shop|produkt|kollektion|objekt|angebot)/.test(haystack)) return "catalog";
  if (/(lokal|meister|service|notdienst|termin)/.test(haystack)) return "local";
  return hashStr(data.domain) % 2 === 0 ? "conversion" : "premium";
}

function buildRealProfile(data: SiteData, industry: IndustryKey): RealProfile {
  const base = PROFILES[industry];
  const confidence = industryConfidence(data, industry);

  // Brand name: API-extracted > domain-based
  const rawBrand = (data.brandName || "").trim();
  const brandName = rawBrand.length >= 2 && rawBrand.length <= 60
    ? rawBrand
    : extractBrand(data.domain);

  // Nav links: use real if ≥ 3 clean ones
  const realNav = (data.navLinks ?? []).filter(l =>
    l.length >= 2 && l.length <= 26 &&
    !/^(javascript|http|#|\s)/i.test(l) &&
    !/(impressum|datenschutz|agb|cookie)/i.test(l)
  );
  const navLinks = realNav.length >= 3 ? realNav.slice(0, 6) : base.navLinks;

  // CTA text: first real button text that isn't cookie/close noise
  const cleanCta = (data.ctaTexts ?? []).find(t =>
    t.length >= 4 && t.length <= 34 &&
    !/(cookie|akzeptier|schließ|close|ablehnen|agree|×|alle|ablehnen|nein)/i.test(t)
  );
  const heroCta = cleanCta || base.heroCta;

  // Services from real headings
  const realServices = extractServicesFromHeadings(data.allHeadings ?? []);
  const services = realServices.length >= 2 ? realServices : base.services;

  // Hero sub: use real meta description if it's useful
  const realDesc = (data.description ?? "").trim();
  const heroSub = realDesc.length >= 30 && realDesc.length <= 180
    ? realDesc
    : base.heroSub;

  // Hero headline always uses real brand name
  const heroHeadline = base.heroHeadline(brandName).split("\n");

  // Colors: apply theme-color override if meaningful
  const bestDetectedColor = (data.colors ?? [])[0] ?? data.themeColor ?? "";
  const colors = applyThemeColor(base.colors, bestDetectedColor);

  return {
    brandName,
    navLinks,
    heroCta,
    heroHeadline,
    heroSub,
    services,
    trust: base.trust,
    phone: data.phoneNumber ?? "",
    location: data.location ?? "",
    colors,
    label: base.label,
    direction: confidence < 62 ? `Neutral und branchennah, da die Analyse nur ${readableConfidenceLabel(confidence)} sicher ist` : base.direction,
    confidence,
    confidenceLabel: readableConfidenceLabel(confidence),
    images: data.images ?? [],
    palette: data.colors ?? [],
    snippets: data.textSnippets ?? [],
    layoutSeed: hashStr(`${data.domain}-${industry}-${brandName}`),
    designStyle: chooseDesignStyle(industry, data),
  };
}

function detectSpecificProblems(data: SiteData, industry: IndustryKey): [string, string] {
  const base = PROFILES[industry];
  const variant = hashStr(data.domain) % 3;

  // Detect actual problems from missing signals
  const hasPhone = !!(data.phoneNumber);
  const hasCta = (data.ctaTexts ?? []).filter(t =>
    !/(cookie|akzeptier|schließ|close|ablehnen)/i.test(t)
  ).length > 0;
  const hasNav = (data.navLinks ?? []).length >= 3;
  const hasDesc = (data.description ?? "").length > 20;

  const localIndustries: IndustryKey[] = ["handwerk", "restaurant", "medizin", "beauty", "kanzlei"];

  let problem = base.problems[variant];
  if (!hasPhone && localIndustries.includes(industry)) {
    problem = "Keine Telefonnummer prominent sichtbar – Kunden wählen stattdessen die Konkurrenz";
  } else if (!hasCta) {
    problem = "Kein klarer Handlungsaufruf – Besucher wissen nicht, was sie als Nächstes tun sollen";
  } else if (!hasNav) {
    problem = "Unklare Navigation – Besucher finden sich auf der Seite nicht zurecht";
  } else if (!hasDesc) {
    problem = "Keine Meta-Beschreibung – schlechte Auffindbarkeit in Google-Suchergebnissen";
  }

  return [problem, base.potentials[variant]];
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
  const raw = domain.split(".")[0].replace(/[-_]/g, " ");
  return raw.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function isValidUrl(url: string): boolean {
  const clean = url.trim().replace(/^https?:\/\//, "").replace(/^www\./, "");
  return /^[\w-]+(\.[\w-]+)+/.test(clean);
}

function locBadge(industry: IndustryKey, loc: string): string {
  const city = loc || "Frankfurt";
  switch (industry) {
    case "restaurant":   return `Täglich geöffnet · ${city}`;
    case "kanzlei":      return `Kanzlei · ${city}`;
    case "handwerk":     return `Meisterbetrieb · ${city} & Umgebung`;
    case "medizin":      return `Kassen- & Privatpatienten · ${city}`;
    case "immobilien":   return `Ihr Makler in ${city} & Region`;
    case "fitness":      return `${city} – dein Studio`;
    case "beauty":       return `Beauty & Wellness · ${city}`;
    case "coaching":     return `Persönliches Coaching · ${city}`;
    case "corporate":    return `Ihr Partner für nachhaltiges Wachstum · ${city}`;
    default:             return city;
  }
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
   MOCKUP TEMPLATES  (1440 × 900 — personalized)
═══════════════════════════════════════════════════════ */

/* ── THEME A: Dark Luxury (restaurant, kanzlei) ── */
function DarkLuxuryMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isRestaurant = industry === "restaurant";
  const badge = locBadge(industry, rp.location);

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -120, left: "50%", transform: "translateX(-50%)", width: 800, height: 600, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 65%)`, pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${c.accent}, ${c.accent}99)`, boxShadow: `0 4px 14px ${c.accent}44` }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18 }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 700, boxShadow: `0 4px 18px ${c.accent}44` }}>{rp.heroCta}</div>
      </div>

      <div style={{ display: "flex", gap: 56, padding: "60px 72px 44px", position: "relative", zIndex: 5 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 22, background: c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
            <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>{badge}</span>
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: -3, lineHeight: 1.04, marginBottom: 20 }}>
            {rp.heroHeadline.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>{rp.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 44 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "13px 28px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 24px ${c.accent}44` }}>{rp.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "13px 28px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {rp.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 7, background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 14px" }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.accent }} />
                <span style={{ color: c.bodyText, fontSize: 12, fontWeight: 500 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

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
            {rp.services.map(s => (
              <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${c.divider}` }}>
                <span style={{ color: c.heroText, fontSize: 14, fontWeight: 500 }}>{s}</span>
                <span style={{ color: c.accent, fontSize: 12 }}>→</span>
              </div>
            ))}
            <div style={{ background: c.accent, borderRadius: 10, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 16 }}>{rp.heroCta}</div>
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${rp.services.length},1fr)`, gap: 14, padding: "0 72px", position: "relative", zIndex: 5 }}>
        {rp.services.map((s, i) => (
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
function DarkBoldMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isFitness = industry === "fitness";
  const badge = locBadge(industry, rp.location);
  const phoneDisplay = rp.phone || (isFitness ? rp.heroCta : "Kostenlos anfragen");

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 400, background: `linear-gradient(180deg, ${c.accent}0c 0%, transparent 100%)`, pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 900, fontSize: 18, letterSpacing: isFitness ? 1 : -0.5, textTransform: isFitness ? "uppercase" : "none" }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        {isFitness ? (
          <div style={{ background: c.accent, color: "#000", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5 }}>{rp.heroCta}</div>
        ) : (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {rp.phone && <span style={{ color: c.accent, fontWeight: 800, fontSize: 14 }}>📞 {phoneDisplay}</span>}
            <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 22px", fontSize: 14, fontWeight: 700 }}>{rp.heroCta}</div>
          </div>
        )}
      </div>

      <div style={{ padding: "64px 72px 40px", position: "relative", zIndex: 5, display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          {!isFitness && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 20, background: c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
              <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>{badge}</span>
            </div>
          )}
          <div style={{ fontSize: isFitness ? 80 : 58, fontWeight: 900, letterSpacing: isFitness ? -2 : -2.5, lineHeight: 1.0, marginBottom: 22, textTransform: isFitness ? "uppercase" : "none" }}>
            {rp.heroHeadline.map((l, i) => (
              <div key={i} style={{ color: i === 2 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.65, maxWidth: 440, marginBottom: 32 }}>{rp.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "14px 32px", color: isFitness ? "#000" : "#fff", fontSize: 15, fontWeight: 800 }}>{rp.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 28px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {rp.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 10 }}>
                <span style={{ color: c.accent, fontSize: 14, fontWeight: 700 }}>✓</span>
                <span style={{ color: c.bodyText, fontSize: 12, fontWeight: 500 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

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
              {rp.services.map((s, i) => (
                <div key={s} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "18px 20px" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: i === 0 ? c.accent : `${c.accent}22`, marginBottom: 10 }} />
                  <div style={{ color: c.heroText, fontWeight: 700, fontSize: 14 }}>{s}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ margin: "0 72px", padding: "18px 24px", background: c.cardBg, borderRadius: 14, border: `1px solid ${c.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: c.bodyText, fontSize: 14 }}>
          {isFitness ? "Jetzt Mitglied werden – kein Jahresvertrag, jederzeit kündbar." : "Kostenloser Vor-Ort-Termin – wir kommen zu Ihnen."}
        </span>
        <div style={{ background: c.accent, borderRadius: 100, padding: "10px 22px", color: isFitness ? "#000" : "#fff", fontSize: 14, fontWeight: 700 }}>{rp.heroCta} →</div>
      </div>
    </div>
  );
}

/* ── THEME C: Light Professional (immobilien, medizin, corporate) ── */
function LightProfessionalMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isMedizin = industry === "medizin";
  const isImmobilien = industry === "immobilien";
  const badge = locBadge(industry, rp.location);

  const formFields: [string, string][] = isMedizin
    ? [["Name", "Max Mustermann"], ["Datum", "Heute wählen"], ["Anliegen", "Allgemein"]]
    : isImmobilien
      ? [["Ort / PLZ", rp.location || "Frankfurt"], ["Art", "Kaufen"], ["Budget", "bis 500.000 €"]]
      : [["Name", "Ihr Name"], ["E-Mail", "ihre@email.de"], ["Thema", "Kurz beschreiben…"]];

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 72px", background: c.navBg, borderBottom: `1px solid ${c.divider}`, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18 }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 24px", fontSize: 14, fontWeight: 700 }}>{rp.heroCta}</div>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${c.accentSoft} 0%, ${c.pageBg} 60%)`, padding: "60px 72px 44px", display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 20, background: `${c.accent}15`, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
            <span style={{ color: c.accent, fontSize: 12, fontWeight: 600 }}>{badge}</span>
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1.05, marginBottom: 20 }}>
            {rp.heroHeadline.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>{rp.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "13px 28px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 22px ${c.accent}33` }}>{rp.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "13px 26px", color: c.bodyText, fontSize: 15 }}>Mehr erfahren</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {rp.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: c.accent, fontWeight: 700, fontSize: 13 }}>✓</span>
                <span style={{ color: c.subtleText, fontSize: 13 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: 380, flexShrink: 0, background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 8px 40px rgba(0,0,0,0.1)", border: `1px solid ${c.cardBorder}` }}>
          <p style={{ color: c.heroText, fontWeight: 700, fontSize: 16, marginBottom: 18 }}>
            {isMedizin ? "Termin online buchen" : isImmobilien ? "Objekt suchen" : "Erstgespräch vereinbaren"}
          </p>
          {formFields.map(([l, p]) => (
            <div key={l} style={{ marginBottom: 12 }}>
              <div style={{ color: c.subtleText, fontSize: 11, fontWeight: 600, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.5 }}>{l}</div>
              <div style={{ background: c.pageBg, border: `1px solid ${c.cardBorder}`, borderRadius: 10, padding: "11px 14px", color: c.subtleText, fontSize: 14 }}>{p}</div>
            </div>
          ))}
          <div style={{ background: c.accent, borderRadius: 10, padding: "14px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 6 }}>{rp.heroCta} →</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${rp.services.length},1fr)`, gap: 14, padding: "22px 72px 0", borderTop: `1px solid ${c.divider}` }}>
        {rp.services.map((s, i) => (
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
function LightWarmMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isBeauty = industry === "beauty";
  const badge = locBadge(industry, rp.location);

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -100, right: -100, width: 600, height: 600, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", background: c.navBg, borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${c.accent}, ${c.accent}99)` }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 18, letterSpacing: -0.3 }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "11px 24px", fontSize: 14, fontWeight: 700 }}>{rp.heroCta}</div>
      </div>

      <div style={{ display: "flex", gap: 64, padding: "64px 72px 44px", alignItems: "center", position: "relative", zIndex: 5 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: c.accent, letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>{badge}</div>
          <div style={{ fontSize: 62, fontWeight: 900, letterSpacing: -3, lineHeight: 1.02, marginBottom: 20 }}>
            {rp.heroHeadline.map((l, i) => (
              <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
            ))}
          </div>
          <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.72, maxWidth: 400, marginBottom: 32 }}>{rp.heroSub}</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "14px 30px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 22px ${c.accent}33` }}>{rp.heroCta}</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 26px", color: c.bodyText, fontSize: 15 }}>Leistungen ansehen</div>
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {rp.trust.map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: c.accent, fontWeight: 700, fontSize: 12 }}>★</span>
                <span style={{ color: c.subtleText, fontSize: 12 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: 360, flexShrink: 0, background: "#fff", borderRadius: 20, padding: "28px", boxShadow: `0 12px 48px rgba(0,0,0,0.08)`, border: `1px solid ${c.divider}` }}>
          <p style={{ color: c.subtleText, fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 18 }}>
            {isBeauty ? "Unsere Behandlungen" : "Mein Angebot"}
          </p>
          {rp.services.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 0", borderBottom: i < rp.services.length - 1 ? `1px solid ${c.divider}` : "none" }}>
              <div>
                <div style={{ color: c.heroText, fontWeight: 600, fontSize: 14 }}>{s}</div>
                <div style={{ color: c.subtleText, fontSize: 12, marginTop: 2 }}>ab 60 min</div>
              </div>
              <div style={{ color: c.accent, fontWeight: 700, fontSize: 14 }}>ab 49 €</div>
            </div>
          ))}
          <div style={{ background: c.accent, borderRadius: 10, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 700, textAlign: "center", marginTop: 16 }}>{rp.heroCta} →</div>
        </div>
      </div>

      <div style={{ margin: "0 72px", padding: "18px 24px", background: "#fff", borderRadius: 14, border: `1px solid ${c.divider}`, display: "flex", justifyContent: "space-around", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        {rp.trust.map(t => (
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
function EditorialMockup({ rp }: { rp: RealProfile }) {
  const c = rp.colors;

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -80, left: "30%", width: 500, height: 500, background: `radial-gradient(ellipse, ${c.accent}18 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 72px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <span style={{ color: c.heroText, fontWeight: 900, fontSize: 20, letterSpacing: -0.5 }}>{rp.brandName}</span>
        <div style={{ display: "flex", gap: 36 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: "#000", borderRadius: 100, padding: "11px 26px", fontSize: 14, fontWeight: 800 }}>{rp.heroCta}</div>
      </div>

      <div style={{ padding: "60px 72px 40px", position: "relative", zIndex: 5 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 40 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: -5, lineHeight: 0.95, marginBottom: 28 }}>
              {rp.heroHeadline.map((l, i) => (
                <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ background: c.accent, borderRadius: 100, padding: "14px 30px", color: "#000", fontSize: 15, fontWeight: 800 }}>{rp.heroCta}</div>
              <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "14px 26px", color: c.bodyText, fontSize: 15 }}>Our Work</div>
            </div>
          </div>
          <div style={{ width: 380, flexShrink: 0, paddingTop: 10 }}>
            <div style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, marginBottom: 28 }}>{rp.heroSub}</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {rp.trust.map(t => (
                <div key={t} style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 16px", color: c.bodyText, fontSize: 12 }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12, padding: "0 72px" }}>
        {(rp.services.length >= 3 ? rp.services : ["Brand Identity", "Web Design", "Motion & Film"]).slice(0, 3).map((label, i) => (
          <div key={label} style={{ background: ["#1a0a22", "#0a1a22", "#220a14"][i] ?? "#111", borderRadius: 16, height: i === 0 ? 220 : 104, display: "flex", alignItems: "flex-end", padding: "16px 20px", border: `1px solid ${c.cardBorder}`, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg, ${c.accent}22, transparent)` }} />
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, position: "relative", zIndex: 1 }}>{label} →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── THEME F: Ecommerce ── */
function EcommerceMockup({ rp }: { rp: RealProfile }) {
  const c = rp.colors;

  return (
    <div style={{ width: 1440, height: 900, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 72px", background: "#fff", borderBottom: `1px solid ${c.divider}`, boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 17 }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {rp.navLinks.slice(0, 4).map(l => <span key={l} style={{ color: c.subtleText, fontSize: 14 }}>{l}</span>)}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ background: c.accentSoft, borderRadius: 100, padding: "8px 18px", color: c.heroText, fontSize: 13, fontWeight: 600 }}>🔍 Suchen</div>
          <div style={{ background: c.accent, color: "#fff", borderRadius: 100, padding: "8px 18px", fontSize: 13, fontWeight: 700 }}>🛒 Warenkorb</div>
        </div>
      </div>

      <div style={{ background: `linear-gradient(135deg, #f9fafb 0%, ${c.accentSoft} 100%)`, padding: "44px 72px", display: "flex", gap: 48, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ background: "#ef4444", color: "#fff", display: "inline-block", borderRadius: 100, padding: "5px 14px", fontSize: 12, fontWeight: 700, marginBottom: 16 }}>SALE – bis zu 40 % sparen</div>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1.05, marginBottom: 16 }}>
            {rp.heroHeadline.map((l, i) => <div key={i} style={{ color: c.heroText }}>{l}</div>)}
          </div>
          <div style={{ color: c.bodyText, fontSize: 16, marginBottom: 24 }}>{rp.heroSub}</div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ background: c.accent, borderRadius: 100, padding: "12px 28px", color: "#fff", fontSize: 15, fontWeight: 700 }}>{rp.heroCta} →</div>
            <div style={{ border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "12px 24px", color: c.bodyText, fontSize: 15 }}>Bestseller</div>
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
            {rp.trust.map(t => <span key={t} style={{ color: c.subtleText, fontSize: 12 }}>✓ {t}</span>)}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: 380, flexShrink: 0 }}>
          {rp.services.map((s, i) => (
            <div key={s} style={{ background: "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: "16px" }}>
              <div style={{ height: 70, background: `linear-gradient(135deg, ${c.accentSoft}, ${c.cardBorder})`, borderRadius: 10, marginBottom: 10 }} />
              <div style={{ color: c.heroText, fontSize: 12, fontWeight: 700 }}>{s}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                <span style={{ color: c.heroText, fontWeight: 800, fontSize: 14 }}>{["39,90 €", "24,90 €", "ab 9,90 €", "49,90 €"][i] ?? "ab 19,90 €"}</span>
                <div style={{ background: c.accent, borderRadius: 100, padding: "4px 10px", color: "#fff", fontSize: 11, fontWeight: 700 }}>+</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Mobile mockup (390 × 844) ── */
function MobileMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isDark = ["restaurant", "handwerk", "fitness", "kanzlei", "creative"].includes(industry);

  return (
    <div style={{ width: 390, height: 844, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 320, height: 320, background: `radial-gradient(ellipse, ${c.accent}20 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "62px 22px 18px", borderBottom: `1px solid ${c.divider}`, position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: c.accent }} />
          <span style={{ color: c.heroText, fontWeight: 800, fontSize: 15 }}>{rp.brandName}</span>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: isDark ? "rgba(255,255,255,0.07)" : "#f4f4f4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: c.subtleText, fontSize: 14 }}>☰</span>
        </div>
      </div>

      <div style={{ padding: "32px 22px 22px", position: "relative", zIndex: 5 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 16, background: isDark ? `${c.accent}12` : c.accentSoft, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "5px 12px" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.accent }} />
          <span style={{ color: c.accent, fontSize: 11, fontWeight: 600 }}>{rp.label}</span>
        </div>
        <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: -2, lineHeight: 1.06, marginBottom: 14 }}>
          {rp.heroHeadline.map((l, i) => (
            <div key={i} style={{ color: i === 1 ? c.accent : c.heroText }}>{l}</div>
          ))}
        </div>
        <div style={{ color: c.bodyText, fontSize: 14, lineHeight: 1.65, marginBottom: 22 }}>{rp.heroSub}</div>
        <div style={{
          background: c.accent, borderRadius: 100, padding: "13px 22px",
          color: isDark && industry === "fitness" ? "#000" : "#fff",
          fontSize: 15, fontWeight: 700, textAlign: "center",
          boxShadow: `0 6px 18px ${c.accent}38`, marginBottom: 16,
        }}>{rp.heroCta} →</div>
        <div style={{ display: "flex", background: isDark ? "rgba(255,255,255,0.04)" : "#fff", borderRadius: 12, overflow: "hidden", border: `1px solid ${c.cardBorder}`, boxShadow: isDark ? "none" : "0 2px 8px rgba(0,0,0,0.05)" }}>
          {rp.trust.slice(0, 3).map((t, i) => (
            <div key={t} style={{ flex: 1, padding: "11px 8px", textAlign: "center", borderRight: i < 2 ? `1px solid ${c.divider}` : "none" }}>
              <div style={{ color: c.heroText, fontSize: 11, fontWeight: 700 }}>{t.split(" ").slice(0, 2).join(" ")}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 22px", display: "flex", flexDirection: "column", gap: 8 }}>
        {rp.services.slice(0, 3).map(s => (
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

function MockImage({ rp, industry, variant = 0, style }: { rp: RealProfile; industry: IndustryKey; variant?: number; style?: React.CSSProperties }) {
  const c = rp.colors;
  const img = rp.images[(variant + rp.layoutSeed) % Math.max(1, rp.images.length)];
  const topics: Record<IndustryKey, string> = {
    restaurant: "Food / Ambiente", immobilien: "Objekt / Standort", handwerk: "Projekt / Arbeit",
    fitness: "Training / Studio", beauty: "Behandlung / Ergebnis", kanzlei: "Kanzlei / Beratung",
    medizin: "Praxis / Team", ecommerce: "Produkt / Kollektion", creative: "Case Study / Visual",
    coaching: "Person / Workshop", corporate: "Team / Leistung",
  };
  return (
    <div style={{
      borderRadius: 18,
      border: `1px solid ${c.cardBorder}`,
      overflow: "hidden",
      position: "relative",
      background: img
        ? `linear-gradient(135deg, ${c.accent}22, rgba(0,0,0,0.18)), url("${img.src}") center/cover`
        : `linear-gradient(135deg, ${c.accent}30, ${c.cardBorder}), linear-gradient(45deg, transparent 45%, ${c.accent}22 45%, ${c.accent}22 55%, transparent 55%)`,
      ...style,
    }}>
      <div style={{ position: "absolute", left: 16, bottom: 16, right: 16, color: "#fff", fontSize: 12, fontWeight: 800, textShadow: "0 2px 14px rgba(0,0,0,0.45)" }}>
        {img?.alt || topics[industry]}
      </div>
    </div>
  );
}

function SectionCard({ label, title, c, compact = false }: { label: string; title: string; c: Colors; compact?: boolean }) {
  return (
    <div style={{ background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 14, padding: compact ? "13px 14px" : "18px 20px" }}>
      <div style={{ width: compact ? 24 : 34, height: compact ? 24 : 34, borderRadius: 9, background: `${c.accent}24`, marginBottom: compact ? 8 : 12 }} />
      <div style={{ color: c.heroText, fontWeight: 800, fontSize: compact ? 12 : 15, lineHeight: 1.25 }}>{title}</div>
      <div style={{ color: c.subtleText, fontSize: compact ? 10 : 12, marginTop: 5 }}>{label}</div>
    </div>
  );
}

function DynamicDesktopMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const seed = rp.layoutSeed;
  const isDark = ["restaurant", "handwerk", "fitness", "kanzlei", "creative"].includes(industry);
  const split = seed % 3;
  const imageFirst = split === 1;
  const editorial = rp.designStyle === "editorial";
  const catalog = rp.designStyle === "catalog";
  const calm = rp.designStyle === "calm";
  const heroTitle = rp.heroHeadline.join(" ");
  const snippet = rp.snippets[seed % Math.max(1, rp.snippets.length)] || rp.heroSub;
  const bg = isDark
    ? `radial-gradient(circle at ${split === 2 ? "80% 10%" : "20% 0%"}, ${c.accent}26, transparent 36%), ${c.pageBg}`
    : `linear-gradient(135deg, ${c.pageBg}, ${c.accentSoft})`;

  return (
    <div style={{ width: 1440, height: 900, background: bg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: editorial ? "flex-start" : "space-between", gap: 36, padding: "24px 72px", borderBottom: `1px solid ${c.divider}`, background: isDark ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.68)", backdropFilter: "blur(14px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 230 }}>
          <div style={{ width: 32, height: 32, borderRadius: catalog ? 6 : 10, background: c.accent, boxShadow: `0 8px 24px ${c.accent}38` }} />
          <span style={{ color: c.heroText, fontWeight: 900, fontSize: editorial ? 22 : 18, letterSpacing: 0 }}>{rp.brandName}</span>
        </div>
        <div style={{ display: "flex", gap: editorial ? 42 : 28, marginLeft: editorial ? "auto" : 0 }}>
          {rp.navLinks.slice(0, 5).map(l => <span key={l} style={{ color: c.bodyText, fontSize: 14, fontWeight: 600 }}>{l}</span>)}
        </div>
        <div style={{ background: c.accent, color: industry === "fitness" ? "#050505" : "#fff", borderRadius: catalog ? 8 : 100, padding: "11px 24px", fontSize: 14, fontWeight: 800 }}>{rp.heroCta}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: imageFirst ? "0.95fr 1.05fr" : editorial ? "1.2fr .8fr" : "1fr .92fr", gap: 48, alignItems: "center", padding: "54px 72px 34px" }}>
        {imageFirst && <MockImage rp={rp} industry={industry} style={{ height: 424 }} />}
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: isDark ? `${c.accent}18` : "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "7px 15px", color: c.accent, fontSize: 12, fontWeight: 800, marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.accent }} />
            {locBadge(industry, rp.location)}
          </div>
          <div style={{ color: c.heroText, fontSize: editorial ? 78 : calm ? 54 : 62, lineHeight: editorial ? 0.96 : 1.04, fontWeight: 950, letterSpacing: 0, maxWidth: 650, marginBottom: 22 }}>
            {heroTitle}
          </div>
          <p style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.7, maxWidth: 510, margin: "0 0 30px" }}>{snippet}</p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 32 }}>
            <div style={{ background: c.accent, color: industry === "fitness" ? "#050505" : "#fff", borderRadius: catalog ? 8 : 100, padding: "14px 30px", fontSize: 15, fontWeight: 850 }}>{rp.heroCta}</div>
            <div style={{ color: c.bodyText, border: `1px solid ${c.cardBorder}`, borderRadius: catalog ? 8 : 100, padding: "14px 24px", fontSize: 15, fontWeight: 700 }}>{rp.phone || "Mehr erfahren"}</div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {rp.trust.slice(0, 3).map(t => <span key={t} style={{ color: c.bodyText, background: c.cardBg, border: `1px solid ${c.cardBorder}`, borderRadius: 100, padding: "8px 13px", fontSize: 12, fontWeight: 700 }}>{t}</span>)}
          </div>
        </div>
        {!imageFirst && (
          <div style={{ display: "grid", gridTemplateColumns: split === 2 ? "1fr" : "1fr 1fr", gap: 14 }}>
            <MockImage rp={rp} industry={industry} style={{ height: split === 2 ? 252 : 390, gridColumn: split === 2 ? "auto" : "span 2" }} />
            {rp.services.slice(0, 2).map((s, i) => <SectionCard key={s} label={i === 0 ? rp.heroCta : "Mehr erfahren"} title={s} c={c} />)}
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: catalog ? "1.2fr 1fr 1fr 1fr" : split === 2 ? "1fr 1fr" : "repeat(4,1fr)", gap: 14, padding: "0 72px" }}>
        {rp.services.slice(0, catalog ? 4 : split === 2 ? 2 : 4).map((s, i) => (
          <SectionCard key={s} label={["Leistung", "Vorteil", "Ablauf", "Kontakt"][i] ?? "Detail"} title={s} c={c} />
        ))}
      </div>
    </div>
  );
}

function DynamicTabletMockup({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  const c = rp.colors;
  const isDark = ["restaurant", "handwerk", "fitness", "kanzlei", "creative"].includes(industry);
  return (
    <div style={{ width: 820, height: 1180, background: c.pageBg, fontFamily: "-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ padding: "30px 38px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${c.divider}` }}>
        <span style={{ color: c.heroText, fontWeight: 900, fontSize: 22 }}>{rp.brandName}</span>
        <div style={{ background: c.accent, color: industry === "fitness" ? "#050505" : "#fff", borderRadius: 100, padding: "12px 22px", fontSize: 14, fontWeight: 800 }}>{rp.heroCta}</div>
      </div>
      <div style={{ padding: "42px 38px 26px" }}>
        <MockImage rp={rp} industry={industry} style={{ height: 310, marginBottom: 28 }} />
        <div style={{ color: c.accent, fontSize: 12, fontWeight: 900, marginBottom: 12, textTransform: "uppercase" }}>{rp.label}</div>
        <div style={{ color: c.heroText, fontSize: 50, lineHeight: 1.02, fontWeight: 950, letterSpacing: 0, marginBottom: 18 }}>{rp.heroHeadline.join(" ")}</div>
        <p style={{ color: c.bodyText, fontSize: 17, lineHeight: 1.65, margin: "0 0 26px" }}>{rp.heroSub}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {rp.services.slice(0, 4).map(s => <SectionCard key={s} label="Direkt erreichbar" title={s} c={c} compact />)}
        </div>
      </div>
      <div style={{ margin: "0 38px", padding: "18px 22px", background: isDark ? c.cardBg : "#fff", border: `1px solid ${c.cardBorder}`, borderRadius: 18, display: "flex", justifyContent: "space-between", color: c.bodyText, fontSize: 13, fontWeight: 700 }}>
        {rp.trust.slice(0, 3).map(t => <span key={t}>{t}</span>)}
      </div>
    </div>
  );
}

/* ── Dispatch mockup by industry ── */
function MockupDesktop({ industry, rp }: { industry: IndustryKey; rp: RealProfile }) {
  return <DynamicDesktopMockup industry={industry} rp={rp} />;
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════ */
const ANALYSIS_STEPS = [
  "Website wird abgerufen …",
  "Inhalte, Struktur und Markenfarben werden analysiert …",
  "Branche, Schwächen und Potenziale werden erkannt …",
  "Individuelles Redesign-Konzept wird erstellt …",
];
const STEP_MS = [700, 900, 900, 900];

const cardShadow = "0 4px 20px rgba(0,0,0,0.06)";
const h2style: React.CSSProperties = {
  fontSize: "clamp(26px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, margin: 0, color: "#0a0a0a",
};
const TRANSFORMATION_DISABLED = true;

export default function WebsiteTransformation() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [inputUrl, setInputUrl] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [industry, setIndustry] = useState<IndustryKey>("corporate");
  const [realProfile, setRealProfile] = useState<RealProfile | null>(null);
  const [specificProblem, setSpecificProblem] = useState("");
  const [specificPotential, setSpecificPotential] = useState("");

  const [revealInsights, setRevealInsights] = useState(false);
  const [revealPhone, setRevealPhone] = useState(false);
  const [revealDesktop, setRevealDesktop] = useState(false);
  const [revealTablet, setRevealTablet] = useState(false);
  const [revealCTA, setRevealCTA] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile" | null>(null);
  const mockupRefs = useRef<Record<string, HTMLDivElement | null>>({});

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
  const tabScale = 0.245;
  const tabW = Math.round(820 * tabScale);
  const tabH = Math.round(1180 * tabScale);
  const phoneScale = 0.360;
  const phoneW = Math.round(390 * phoneScale);
  const phoneH = Math.round(844 * phoneScale);

  const domain = url ? extractDomain(url) : "";

  const startAnalysis = useCallback(async () => {
    if (TRANSFORMATION_DISABLED) return;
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
    setRealProfile(null);
    setRevealInsights(false); setRevealPhone(false); setRevealDesktop(false);
    setRevealTablet(false); setRevealCTA(false);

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
    const rawIndustry = detectIndustry(sd);
    const rawProfile = buildRealProfile(sd, rawIndustry);
    const detectedIndustry = rawProfile.confidence < 50 ? "corporate" : rawIndustry;
    const rp = detectedIndustry === rawIndustry ? rawProfile : buildRealProfile(sd, "corporate");
    const [problem, potential] = detectSpecificProblems(sd, detectedIndustry);

    setSiteData(sd);
    setIndustry(detectedIndustry);
    setRealProfile(rp);
    setSpecificProblem(problem);
    setSpecificPotential(potential);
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
    }
  }, [phase]);

  const reset = () => {
    setPhase("idle"); setInputUrl(""); setUrl(""); setUrlError("");
    setCurrentStep(-1); setCompletedSteps([]); setSiteData(null);
    setRealProfile(null); setSpecificProblem(""); setSpecificPotential("");
    setPreviewDevice(null);
    setRevealInsights(false); setRevealPhone(false); setRevealDesktop(false);
    setRevealTablet(false); setRevealCTA(false);
  };

  const downloadMockup = (device: "desktop" | "tablet" | "mobile") => {
    const node = mockupRefs.current[device];
    if (!node || !realProfile) return;
    const width = device === "desktop" ? 1440 : device === "tablet" ? 820 : 390;
    const height = device === "desktop" ? 900 : device === "tablet" ? 1180 : 844;
    const html = node.innerHTML.replace(/&nbsp;/g, " ");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">${html}</div></foreignObject></svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${realProfile.brandName.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}-${device}-redesign.svg`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const btnPrimary: React.CSSProperties = {
    background: "#111", color: "#fff", border: "none", borderRadius: 100,
    padding: "13px 26px", fontSize: 14, fontWeight: 600, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 7,
    boxShadow: "0 4px 18px rgba(0,0,0,0.18)", transition: "opacity .15s", fontFamily: "inherit",
  };

  return (
    <section
      aria-disabled={TRANSFORMATION_DISABLED}
      style={{
        padding: "80px 24px 90px",
        position: "relative",
        background: TRANSFORMATION_DISABLED
          ? "linear-gradient(180deg,rgba(244,244,244,0) 0%,#eeeeee 18%,#e9e9e9 82%,rgba(244,244,244,0) 100%)"
          : "transparent",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          filter: TRANSFORMATION_DISABLED ? "grayscale(1)" : "none",
          opacity: TRANSFORMATION_DISABLED ? 0.62 : 1,
          position: "relative",
        }}
      >

        <div data-anim="up" style={{ textAlign: "center", marginBottom: phase === "idle" ? 48 : 36 }}>
          <div style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "6px 18px", fontSize: 13, fontWeight: 500, color: "#555", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 18 }}>
            Website Transformation
          </div>
          {TRANSFORMATION_DISABLED && (
            <div style={{ display: "inline-flex", marginLeft: 10, background: "#e5e5e5", border: "1px solid #d4d4d4", borderRadius: 100, padding: "6px 14px", fontSize: 12, fontWeight: 800, color: "#666", textTransform: "uppercase", letterSpacing: 0.6 }}>
              Noch nicht aktiviert
            </div>
          )}
          <h2 style={h2style}>
            Wie sieht deine Website<br />
            <span style={{
              color: TRANSFORMATION_DISABLED ? "rgba(120,120,120,0.22)" : "rgba(104, 132, 238, 0.35)",
              WebkitTextStroke: TRANSFORMATION_DISABLED ? "1.5px rgba(90,90,90,0.45)" : "1.5px rgba(82, 112, 228, 0.78)",
              textShadow: TRANSFORMATION_DISABLED ? "none" : "0 0 34px rgba(82, 112, 228, 0.38)",
            }}>in Zukunft aus?</span>
          </h2>
          {phase === "idle" && (
            <p style={{ fontSize: 17, color: "#666", lineHeight: 1.65, maxWidth: 480, margin: "16px auto 0" }}>
              Dieses Tool wird gerade überarbeitet. Bald kannst du hier deine URL eingeben und ein individuelles Redesign-Mockup auf Basis deiner echten Website sehen.
            </p>
          )}
        </div>

        {/* ── IDLE ── */}
        {phase === "idle" && (
          <div style={{ maxWidth: 680, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 10, pointerEvents: TRANSFORMATION_DISABLED ? "none" : "auto" }}>
            <div style={{
              background: TRANSFORMATION_DISABLED ? "#ededed" : "#fff", borderRadius: 18,
              border: urlError ? "1.5px solid #ef4444" : TRANSFORMATION_DISABLED ? "1.5px dashed rgba(0,0,0,0.22)" : "1.5px solid rgba(0,0,0,0.08)",
              width: "100%", boxSizing: "border-box",
              padding: "6px 6px 6px 22px", display: "flex", alignItems: "center", gap: 12,
              boxShadow: TRANSFORMATION_DISABLED ? "inset 0 0 0 1px rgba(255,255,255,0.55)" : "0 4px 24px rgba(0,0,0,0.07)", transition: "border-color 0.2s, box-shadow 0.2s",
            }}
              onFocusCapture={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(99,102,241,0.15)"; }}
              onBlurCapture={e => { e.currentTarget.style.borderColor = urlError ? "#ef4444" : "rgba(0,0,0,0.08)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.07)"; }}
            >
              <span style={{ color: "#bbb", fontSize: 16, flexShrink: 0 }}>🌐</span>
              <input
                type="url"
                placeholder="Website-Transformation ist bald verfügbar"
                value={inputUrl}
                onChange={e => { setInputUrl(e.target.value); setUrlError(""); }}
                onKeyDown={e => e.key === "Enter" && startAnalysis()}
                disabled={TRANSFORMATION_DISABLED}
                style={{ flex: "1 1 auto", minWidth: 0, background: "transparent", border: "none", outline: "none", color: TRANSFORMATION_DISABLED ? "#777" : "#111", fontSize: 15, fontFamily: "inherit", padding: "11px 0", cursor: TRANSFORMATION_DISABLED ? "not-allowed" : "text" }}
                autoComplete="url"
              />
              <button
                onClick={startAnalysis}
                disabled={TRANSFORMATION_DISABLED}
                style={{ ...btnPrimary, flex: "0 0 clamp(118px, 28%, 170px)", minWidth: 0, maxWidth: 170, justifyContent: "center", textAlign: "center", lineHeight: 1.25, padding: "12px 14px", background: TRANSFORMATION_DISABLED ? "#777" : "#111", boxShadow: TRANSFORMATION_DISABLED ? "none" : btnPrimary.boxShadow, opacity: TRANSFORMATION_DISABLED ? 0.75 : 1, cursor: TRANSFORMATION_DISABLED ? "not-allowed" : "pointer" }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
                onMouseLeave={e => e.currentTarget.style.opacity = TRANSFORMATION_DISABLED ? "0.75" : "1"}
              >
                In Bearbeitung
              </button>
            </div>
            {urlError && <p style={{ color: "#ef4444", fontSize: 13, margin: 0, paddingLeft: 4 }}>{urlError}</p>}
            <p style={{ color: "#888", fontSize: 12, textAlign: "center", margin: 0 }}>
              In Bearbeitung · Diese Funktion ist aktuell deaktiviert
            </p>
          </div>
        )}

        {/* ── ANALYZING ── */}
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
        {phase === "result" && realProfile && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

            {/* Insight cards — data sourced from real analysis */}
            <div className="resp-grid-4" style={{
              width: "100%", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 44,
              opacity: revealInsights ? 1 : 0,
              transform: revealInsights ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}>
              {[
                { label: "Erkannte Branche", value: `${realProfile.label} · Sicherheit ${realProfile.confidenceLabel}`, icon: "🎯", accent: "#6366f1" },
                { label: "Größtes Problem", value: specificProblem, icon: "⚠️", accent: "#ef4444" },
                { label: "Conversion-Potenzial", value: specificPotential, icon: "📈", accent: "#22c55e" },
                { label: "Designrichtung", value: realProfile.direction, icon: "✨", accent: "#f59e0b" },
              ].map(card => (
                <div key={card.label} style={{ background: "#fff", borderRadius: 18, padding: "20px", boxShadow: cardShadow }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 15 }}>{card.icon}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.2, textTransform: "uppercase" }}>{card.label}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#111", lineHeight: 1.55 }}>{card.value}</p>
                </div>
              ))}
            </div>

            {/* Before / After label row */}
            <div style={{
              display: "flex", alignItems: "center", gap: 12, marginBottom: 32, flexWrap: "wrap", justifyContent: "center",
              opacity: revealDesktop ? 1 : 0,
              transform: revealDesktop ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}>
              <span style={{ background: "#fff1f1", border: "1px solid #fecaca", borderRadius: 100, padding: "5px 14px", color: "#ef4444", fontSize: 12, fontWeight: 600 }}>
                Vorher: {domain}
              </span>
              <span style={{ color: "#ccc", fontSize: 16 }}>→</span>
              <span style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 100, padding: "5px 14px", color: "#16a34a", fontSize: 12, fontWeight: 600 }}>
                Nachher: {realProfile.brandName} – neu gestaltet
              </span>
              <button onClick={reset} style={{ background: "#f4f4f4", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 100, padding: "5px 14px", color: "#888", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#111"}
                onMouseLeave={e => e.currentTarget.style.color = "#888"}>
                Neue URL →
              </button>
            </div>

            {/* Device mockups */}
            <div className="wt-devices" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 28 }}>

              <div className="wt-phone" style={{
                opacity: revealPhone ? 1 : 0,
                transform: revealPhone ? "translateY(0) rotate(-2deg)" : "translateY(60px) rotate(-2deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <button aria-label="Smartphone Mockup öffnen" onClick={() => setPreviewDevice("mobile")} style={{ border: "none", background: "transparent", padding: 0, cursor: "zoom-in", borderRadius: 42, transition: "transform .18s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <PhoneFrame cW={phoneW} cH={phoneH}>
                    <Scaled w={390} h={844} scale={phoneScale}>
                      <div ref={el => { mockupRefs.current.mobile = el; }}>
                        <MobileMockup industry={industry} rp={realProfile} />
                      </div>
                    </Scaled>
                  </PhoneFrame>
                </button>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Smartphone</p>
              </div>

              <div style={{
                opacity: revealDesktop ? 1 : 0,
                transform: revealDesktop ? "translateY(0)" : "translateY(80px)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <button aria-label="Desktop Mockup öffnen" onClick={() => setPreviewDevice("desktop")} style={{ border: "none", background: "transparent", padding: 0, cursor: "zoom-in", borderRadius: 18, transition: "transform .18s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <LaptopFrame cW={deskW} cH={deskH}>
                    <Scaled w={1440} h={900} scale={deskScale}>
                      <div ref={el => { mockupRefs.current.desktop = el; }}>
                        <MockupDesktop industry={industry} rp={realProfile} />
                      </div>
                    </Scaled>
                  </LaptopFrame>
                </button>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Desktop</p>
              </div>

              <div className="wt-tablet" style={{
                opacity: revealTablet ? 1 : 0,
                transform: revealTablet ? "translateY(0) rotate(1.5deg)" : "translateY(60px) rotate(1.5deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <button aria-label="Tablet Mockup öffnen" onClick={() => setPreviewDevice("tablet")} style={{ border: "none", background: "transparent", padding: 0, cursor: "zoom-in", borderRadius: 24, transition: "transform .18s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <TabletFrame cW={tabW} cH={tabH}>
                    <Scaled w={820} h={1180} scale={tabScale}>
                      <div ref={el => { mockupRefs.current.tablet = el; }}>
                        <DynamicTabletMockup industry={industry} rp={realProfile} />
                      </div>
                    </Scaled>
                  </TabletFrame>
                </button>
                <p style={{ color: "#bbb", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 10, letterSpacing: 1.2, textTransform: "uppercase" }}>Tablet</p>
              </div>
            </div>

            {previewDevice && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Redesign Mockup Vorschau"
                onClick={() => setPreviewDevice(null)}
                style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(10,10,10,0.72)", backdropFilter: "blur(16px)", padding: "22px", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <div onClick={e => e.stopPropagation()} style={{ width: "min(1180px, 96vw)", maxHeight: "92vh", overflow: "auto", background: "#fff", borderRadius: 24, border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 30px 90px rgba(0,0,0,0.45)" }}>
                  <div style={{ position: "sticky", top: 0, zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", borderBottom: "1px solid #eee", background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)" }}>
                    <div>
                      <div style={{ color: "#111", fontSize: 13, fontWeight: 800 }}>{realProfile.brandName} Redesign</div>
                      <div style={{ color: "#888", fontSize: 12 }}>{previewDevice === "desktop" ? "Desktop Mockup" : previewDevice === "tablet" ? "Tablet Mockup" : "Smartphone Mockup"}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
                      <button onClick={() => downloadMockup(previewDevice)} style={{ background: "#111", color: "#fff", border: "none", borderRadius: 100, padding: "10px 16px", fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>Speichern</button>
                      <button onClick={() => setPreviewDevice(null)} style={{ background: "#f4f4f4", color: "#111", border: "1px solid #e6e6e6", borderRadius: 100, padding: "10px 16px", fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>Schließen</button>
                    </div>
                  </div>
                  <div style={{ padding: 22, display: "flex", justifyContent: "center", background: "#f4f4f4" }}>
                    {previewDevice === "desktop" && (
                      <Scaled w={1440} h={900} scale={typeof window !== "undefined" && window.innerWidth < 900 ? Math.min(0.56, (window.innerWidth - 70) / 1440) : 0.72}>
                        <MockupDesktop industry={industry} rp={realProfile} />
                      </Scaled>
                    )}
                    {previewDevice === "tablet" && (
                      <Scaled w={820} h={1180} scale={typeof window !== "undefined" && window.innerWidth < 900 ? Math.min(0.64, (window.innerWidth - 70) / 820) : 0.56}>
                        <DynamicTabletMockup industry={industry} rp={realProfile} />
                      </Scaled>
                    )}
                    {previewDevice === "mobile" && (
                      <Scaled w={390} h={844} scale={typeof window !== "undefined" && window.innerWidth < 520 ? Math.min(0.78, (window.innerWidth - 70) / 390) : 0.72}>
                        <MobileMockup industry={industry} rp={realProfile} />
                      </Scaled>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Debug info strip (only shown when fetch fails, helps UX) */}
            {siteData && !siteData.success && (
              <div style={{ marginTop: 20, padding: "10px 18px", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, fontSize: 12, color: "#92400e" }}>
                Hinweis: Die Website war nicht vollständig abrufbar ({siteData.error ?? "unbekannter Fehler"}). Das Redesign basiert auf dem Domainnamen.
              </div>
            )}

            {/* CTA */}
            <div style={{
              marginTop: 60, textAlign: "center", maxWidth: 580,
              opacity: revealCTA ? 1 : 0,
              transform: revealCTA ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}>
              <p style={{ color: "#888", fontSize: 14, margin: "0 0 10px" }}>Das könnte der neue Online-Auftritt von {realProfile.brandName} sein.</p>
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
