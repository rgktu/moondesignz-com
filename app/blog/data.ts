export interface ContentBlock {
  type: "h2" | "h3" | "p" | "ul" | "ol" | "callout" | "table" | "cta";
  text?: string;
  items?: string[];
  variant?: "info" | "success" | "warning";
  headers?: string[];
  rows?: string[][];
  href?: string;
  label?: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  publishDate: string;
  updatedDate?: string;
  readingTime: number;
  tags: string[];
  relatedSlugs: string[];
  intro: string;
  blocks: ContentBlock[];
  faq?: { q: string; a: string }[];
}

export const articles: Article[] = [
  {
    slug: "was-kostet-eine-website",
    title: "Was kostet eine professionelle Website? Preisguide 2026",
    description:
      "Was kostet eine Website erstellen lassen in Deutschland? Von der Landing Page bis zur Business-Website – transparente Preise, Einflussfaktoren und worauf du wirklich achten musst.",
    publishDate: "2026-05-01",
    readingTime: 7,
    tags: ["Webdesign", "Preise", "Frankfurt", "Website erstellen"],
    relatedSlugs: ["ki-webdesign", "webdesign-trends-2026", "warum-langsame-websites-kunden-verlieren"],
    intro:
      "Eine der häufigsten Fragen, die ich bekomme: \"Was kostet eine Website?\" Die ehrliche Antwort: Es kommt drauf an. Aber mit diesem Guide bekommst du eine klare Orientierung – ohne Überraschungen.",
    blocks: [
      {
        type: "callout",
        variant: "info",
        text: "Kurzantwort: Eine Landing Page kostet ab 800 €, eine professionelle Business-Website ab 1.500 €. Maßgeschneiderte Lösungen beginnen bei 3.000 €. Im kostenlosen Erstgespräch bekommst du eine individuelle Kalkulation.",
      },
      { type: "h2", text: "Preisübersicht: Website erstellen lassen 2026" },
      {
        type: "table",
        headers: ["Typ", "Umfang", "Preis", "Dauer"],
        rows: [
          ["Landing Page", "1 Seite, klare CTA", "ab 800 €", "1–2 Wochen"],
          ["Business-Website", "4–8 Seiten, SEO-optimiert", "ab 1.500 €", "2–4 Wochen"],
          ["Maßlösung", "Komplex, KI, Shop, Portale", "ab 3.000 €", "4–8 Wochen"],
        ],
      },
      { type: "h2", text: "Was bestimmt den Preis einer Website?" },
      { type: "p", text: "Der Preis einer Website hängt von mehreren Faktoren ab. Nicht jede Website ist gleich – und das spiegelt sich im Preis wider." },
      {
        type: "ul",
        items: [
          "Umfang und Anzahl der Seiten – 1 Seite oder 20 Seiten machen einen erheblichen Unterschied",
          "Design-Aufwand – individuelles Design kostet mehr als ein angepasstes Template",
          "Funktionen – Buchungssystem, Kontaktformular, CRM-Anbindung, Mehrsprachigkeit",
          "SEO-Tiefe – technisches SEO, Local SEO, Content-Optimierung",
          "Technologie – Next.js, Framer, WordPress, individuell entwickelt",
          "Wartung und Support – einmalig oder mit laufender Betreuung",
        ],
      },
      { type: "h2", text: "Agentur vs. Freelancer vs. Baukasten" },
      { type: "h3", text: "Klassische Agentur" },
      { type: "p", text: "Große Agenturen rechnen schnell 5.000–15.000 € für eine Business-Website ab. Das liegt an Overheads, Projektmanagern und langen Prozessen. Für viele KMUs ist das zu teuer – und oft auch nicht nötig." },
      { type: "h3", text: "Freelancer" },
      { type: "p", text: "Ein erfahrener Freelancer kombiniert Agentur-Qualität mit persönlichem Service zu deutlich niedrigeren Preisen. Du kommunizierst direkt mit der Person, die deine Website baut. Das spart Zeit und Missverständnisse." },
      { type: "h3", text: "Baukästen (Wix, Squarespace, etc.)" },
      { type: "p", text: "Baukästen wirken günstig – aber die monatlichen Gebühren summieren sich. Dazu kommen Einschränkungen bei Performance, SEO-Tiefe und Individualität. Wer wächst, stößt schnell an die Grenzen." },
      { type: "h2", text: "Was bekommst du bei moondesignz?" },
      { type: "p", text: "Bei moondesignz bekommst du professionelle Webentwicklung mit Next.js und React – die gleiche Technologie, die große Unternehmen nutzen – zu fairen Freelancer-Preisen. Inklusive: technisches SEO, Core Web Vitals, mobiloptimiertes Design, 30 Tage Support nach Launch." },
      {
        type: "cta",
        text: "Kostenloses Erstgespräch buchen",
        href: "/#termin",
        label: "💬 Preis für dein Projekt anfragen",
      },
    ],
    faq: [
      { q: "Was kostet eine Landing Page?", a: "Eine professionelle Landing Page kostet bei moondesignz ab 800 €. In 1–2 Wochen umgesetzt, technisch SEO-optimiert und auf Conversion ausgelegt." },
      { q: "Was kostet eine komplette Business-Website?", a: "Eine Business-Website mit 4–8 Seiten, SEO-Optimierung, Kontaktformular und mobilem Design startet bei 1.500 €." },
      { q: "Gibt es monatliche Kosten?", a: "Nein – du bezahlst einmalig für die Entwicklung. Hosting (ab ca. 10–20 €/Monat) kommt dazu. Optionale Betreuungspakete sind möglich, aber kein Muss." },
      { q: "Wie lange dauert die Umsetzung?", a: "Landing Page: 1–2 Wochen. Business-Website: 2–4 Wochen. Durch KI-gestützte Prozesse arbeite ich schneller als klassische Agenturen." },
    ],
  },
  {
    slug: "seo-vs-google-ads",
    title: "SEO vs. Google Ads: Was lohnt sich wirklich für dein Unternehmen?",
    description:
      "SEO oder Google Ads – was ist besser für dein Budget? Eine ehrliche Gegenüberstellung für lokale Unternehmen. Kosten, Zeitrahmen und wann welche Strategie sinnvoll ist.",
    publishDate: "2026-05-05",
    readingTime: 6,
    tags: ["SEO", "Google Ads", "Marketing", "Frankfurt"],
    relatedSlugs: ["was-kostet-eine-website", "ki-webdesign", "webdesign-trends-2026"],
    intro:
      "\"Soll ich in SEO investieren oder einfach Google Ads schalten?\" Diese Frage höre ich regelmäßig. Die Antwort ist nicht so simpel wie \"Nimm das Günstigere\" – sie hängt von deinen Zielen, deinem Budget und deinem Zeitrahmen ab.",
    blocks: [
      {
        type: "callout",
        variant: "info",
        text: "Kurzantwort: SEO bringt langfristig mehr – aber Google Ads liefert sofortige Ergebnisse. Die beste Strategie für die meisten KMUs: Mit SEO als Basis starten und Ads gezielt für schnelle Kampagnen einsetzen.",
      },
      { type: "h2", text: "Was ist SEO?" },
      { type: "p", text: "SEO (Search Engine Optimization) bedeutet: Du optimierst deine Website so, dass Google sie bei relevanten Suchanfragen organisch – also kostenlos – anzeigt. Das dauert, lohnt sich aber langfristig erheblich: Einmal gut positioniert, generierst du Besucher ohne laufende Kosten." },
      { type: "h2", text: "Was sind Google Ads?" },
      { type: "p", text: "Google Ads (früher AdWords) ist bezahlte Werbung in den Suchergebnissen. Du bietest auf Keywords und zahlst pro Klick (CPC). Der Vorteil: Sofortige Sichtbarkeit. Der Nachteil: Wenn du das Budget stoppst, verschwindest du sofort." },
      { type: "h2", text: "SEO vs. Google Ads im direkten Vergleich" },
      {
        type: "table",
        headers: ["Kriterium", "SEO", "Google Ads"],
        rows: [
          ["Kosten", "Einmalig (Entwicklung/Optimierung)", "Laufend (pro Klick)"],
          ["Ergebnisse", "3–6 Monate bis Rankings", "Sofort sichtbar"],
          ["Nachhaltigkeit", "Langfristig, bleibt nach Investition", "Stoppt mit Budget"],
          ["Vertrauen", "Höher – organisch wirkt glaubwürdiger", "Geringer – als Werbung erkennbar"],
          ["Klickrate", "Organisch oft höher (60–70% der Klicks)", "Maximal 30–40% der Klicks"],
          ["Lokale Stärke", "Sehr stark via Local SEO", "Gut, aber teurer"],
        ],
      },
      { type: "h2", text: "Wann lohnt sich SEO mehr?" },
      {
        type: "ul",
        items: [
          "Du willst nachhaltige Sichtbarkeit ohne monatliche Werbekosten",
          "Du bist in einer lokalen Branche (Handwerk, Dienstleistung, Gastronomie)",
          "Du hast 3–6 Monate Zeit für Ergebnisse",
          "Dein Produkt oder Service wird aktiv bei Google gesucht",
          "Du willst langfristig Autorität und Vertrauen aufbauen",
        ],
      },
      { type: "h2", text: "Wann lohnen sich Google Ads mehr?" },
      {
        type: "ul",
        items: [
          "Du brauchst sofortige Ergebnisse (z.B. saisonales Angebot, Launch)",
          "Du testest ein neues Produkt oder eine neue Zielgruppe",
          "Du hast ein gesundes monatliches Budget (min. 500–1.000 €/Monat)",
          "Dein durchschnittlicher Auftragswert ist hoch genug, um den CPC zu rechtfertigen",
        ],
      },
      { type: "h2", text: "Meine Empfehlung für KMUs in Frankfurt" },
      { type: "p", text: "Für die meisten lokalen Unternehmen empfehle ich: Zuerst die Website technisch sauber aufstellen und SEO-optimieren. Das ist das Fundament. Google Ads kann ergänzend genutzt werden – aber eine schlecht optimierte Website verschwendet dein Ads-Budget, weil die Conversion-Rate niedrig bleibt." },
      {
        type: "cta",
        text: "SEO-Beratung anfragen",
        href: "/seo",
        label: "SEO-Leistungen ansehen →",
      },
    ],
    faq: [
      { q: "Was ist günstiger: SEO oder Google Ads?", a: "Langfristig ist SEO günstiger. Die initiale Investition ist einmalig. Google Ads erfordern dauerhaftes Budget – hörst du auf zu zahlen, verschwindest du sofort." },
      { q: "Wie lange dauert es, bis SEO Ergebnisse zeigt?", a: "In der Regel 3–6 Monate für erste Rankings. Local SEO in Frankfurt kann schneller gehen, besonders wenn die Konkurrenz schwach aufgestellt ist." },
      { q: "Kann ich beides gleichzeitig machen?", a: "Ja – und das ist oft die beste Strategie. SEO als Basis für langfristige Sichtbarkeit, Ads für schnelle Kampagnen und Skalierung." },
    ],
  },
  {
    slug: "webdesign-trends-2026",
    title: "Webdesign-Trends 2026: Was jetzt wirklich zählt",
    description:
      "Die wichtigsten Webdesign-Trends für 2026: KI-Integration, Performance-First, AI Search Optimierung und mehr. Was du jetzt für deine Website wissen und umsetzen musst.",
    publishDate: "2026-05-08",
    readingTime: 6,
    tags: ["Webdesign", "Trends", "2026", "KI", "Performance"],
    relatedSlugs: ["ki-webdesign", "warum-langsame-websites-kunden-verlieren", "was-kostet-eine-website"],
    intro:
      "Das Webdesign entwickelt sich schneller als je zuvor. 2026 trennen sich gute von mittelmäßigen Websites nicht mehr nur durch Design – sondern durch Technik, Intelligenz und Messbarkeit. Hier sind die Trends, die wirklich zählen.",
    blocks: [
      { type: "h2", text: "1. Performance ist kein Feature mehr – es ist die Basis" },
      { type: "p", text: "Google bewertet Websites seit 2021 nach Core Web Vitals. 2026 ist das kein Geheimnis mehr. Websites, die in 3+ Sekunden laden, verlieren sowohl Rankings als auch Nutzer. LCP unter 2,5 Sekunden ist kein Nice-to-have – es ist Pflicht." },
      { type: "h2", text: "2. KI-Integration in Design und Entwicklung" },
      { type: "p", text: "KI beschleunigt Webentwicklung erheblich. Professionelle Entwickler nutzen KI-Tools für Code-Generierung, Design-Iterationen und Content-Drafts. Das Ergebnis: Schnellere Umsetzung, günstigere Preise, ohne Qualitätsverlust. Kunden profitieren direkt – durch kürzere Projektlaufzeiten und bessere Ergebnisse." },
      { type: "h2", text: "3. AI Search Optimierung wird Pflicht" },
      { type: "p", text: "Google AI Overviews und ChatGPT greifen Websites direkt an, um Antworten zu generieren. Websites, die klare, strukturierte, zitierfähige Antworten auf häufige Fragen liefern, werden bevorzugt zitiert. Das bedeutet: FAQs, klare Absätze, strukturierte Daten (JSON-LD) und semantisch sauberer Content werden noch wichtiger." },
      { type: "h2", text: "4. Mobile-First ist jetzt Mobile-Only" },
      { type: "p", text: "Über 65% aller Suchanfragen kommen von mobilen Geräten. Google indexiert ausschließlich die mobile Version deiner Website. Eine Website, die auf dem Smartphone nicht gut funktioniert, existiert für Google praktisch nicht." },
      { type: "h2", text: "5. Minimalismus schlägt Effekte" },
      { type: "p", text: "Der Trend geht klar weg von überkomplizierten Animationen und hin zu klaren, schnellen, fokussierten Designs. Weniger Ablenkung, mehr Conversion. Der Nutzer soll innerhalb von 3 Sekunden verstehen: Was ist das hier? Was soll ich tun?" },
      { type: "h2", text: "6. Accessibility wird messbar bewertet" },
      { type: "p", text: "Der European Accessibility Act gilt ab 2025 auch für digitale Produkte. Barrierefreiheit ist kein optionales Extra mehr. Alt-Texte, Kontraste, Keyboard-Navigation und semantisches HTML werden technisch geprüft." },
      {
        type: "ul",
        items: [
          "Performance (Core Web Vitals) – LCP, CLS, INP optimieren",
          "KI-gestützte Entwicklung für Geschwindigkeit und Qualität",
          "AI Search Optimierung durch strukturierte Inhalte und FAQs",
          "Mobile-First Design als absolute Grundlage",
          "Klares, konversionsorientiertes Design ohne Overengineering",
          "Accessibility als technischer Standard",
        ],
      },
      {
        type: "cta",
        text: "Website nach aktuellen Standards entwickeln lassen",
        href: "/#termin",
        label: "💬 Kostenloses Erstgespräch buchen",
      },
    ],
    faq: [
      { q: "Was sind Core Web Vitals?", a: "Core Web Vitals sind drei Google-Metriken für Website-Performance: LCP (Ladezeit des größten Inhalts, Ziel: unter 2,5s), CLS (Layout-Stabilität, Ziel: unter 0,1) und INP (Interaktivität). Sie beeinflussen direkt das Google-Ranking." },
      { q: "Was ist der European Accessibility Act?", a: "Der EAA ist eine EU-Richtlinie, die digitale Produkte für alle zugänglich machen soll. Seit 2025 gilt er auch für Websites kommerzieller Anbieter. Accessibility ist also kein optionales Feature mehr." },
    ],
  },
  {
    slug: "ki-webdesign",
    title: "KI-gestütztes Webdesign: Was es bedeutet und warum es deinen Wettbewerbsvorteil ist",
    description:
      "Was ist KI-gestütztes Webdesign wirklich? Wie KI in der Webentwicklung eingesetzt wird, welche Vorteile das für Kunden bedeutet – und was es nicht ist.",
    publishDate: "2026-05-10",
    readingTime: 5,
    tags: ["KI", "Webdesign", "Webentwicklung", "Technologie"],
    relatedSlugs: ["webdesign-trends-2026", "was-kostet-eine-website", "warum-langsame-websites-kunden-verlieren"],
    intro:
      "\"KI-gestützt\" klingt nach Marketing-Buzz. Aber dahinter steckt ein echter Unterschied in Qualität, Geschwindigkeit und Ergebnis. Lass mich erklären, was das konkret bedeutet – ohne Buzzwords.",
    blocks: [
      {
        type: "callout",
        variant: "info",
        text: "Kurzantwort: KI-gestütztes Webdesign bedeutet, dass KI-Tools im Design- und Entwicklungsprozess eingesetzt werden – für schnellere Umsetzung, bessere Ergebnisse und niedrigere Kosten. Das Ergebnis ist immer individuell und qualitätsgesichert.",
      },
      { type: "h2", text: "Was KI-gestütztes Webdesign NICHT ist" },
      { type: "p", text: "Es bedeutet nicht, dass ein Algorithmus automatisch deine Website baut und der Entwickler nichts tut. Es bedeutet nicht, dass die Qualität leidet. Und es bedeutet definitiv nicht, dass du eine generische Vorlage bekommst." },
      { type: "h2", text: "Was KI-gestütztes Webdesign wirklich bedeutet" },
      {
        type: "ul",
        items: [
          "KI-Tools assistieren bei Code-Generierung – fehlerfreier, schneller, dokumentierter",
          "Design-Varianten werden schneller entwickelt und getestet",
          "Content-Drafts entstehen schneller und werden dann individuell verfeinert",
          "Technische SEO-Checks laufen automatisiert mit",
          "Performance-Optimierungen werden systematisch angewendet",
        ],
      },
      { type: "h2", text: "Welche konkreten Vorteile hast du als Kunde?" },
      { type: "h3", text: "Schnellere Umsetzung" },
      { type: "p", text: "Eine Landing Page in 1–2 Wochen, eine Business-Website in 2–4 Wochen. Klassische Agenturen brauchen für dasselbe Ergebnis oft das Doppelte." },
      { type: "h3", text: "Niedrigere Kosten" },
      { type: "p", text: "Weniger Entwicklungszeit bedeutet niedrigere Kosten. Ich gebe diese Effizienz direkt an meine Kunden weiter. Das macht professionelle Next.js-Entwicklung erschwinglich für KMUs." },
      { type: "h3", text: "Höhere Qualität" },
      { type: "p", text: "KI-assistierter Code hat weniger Fehler und wird konsistenter umgesetzt. Automatisierte Checks stellen sicher, dass technisches SEO, Performance und Zugänglichkeit eingehalten werden." },
      { type: "h2", text: "Für wen ist das besonders sinnvoll?" },
      { type: "p", text: "KI-gestützte Webentwicklung lohnt sich besonders für kleine und mittlere Unternehmen, die Agentur-Qualität wollen, aber keine Agentur-Preise zahlen können oder wollen. Und für Projekte, die schnell gehen müssen – ohne Qualitätskompromisse." },
      {
        type: "cta",
        text: "Projekt besprechen",
        href: "/#termin",
        label: "💬 KI-gestützte Website anfragen",
      },
    ],
    faq: [
      { q: "Merkt man, dass die Website KI-gestützt entwickelt wurde?", a: "Nein – das Ergebnis ist eine professionell entwickelte, individuelle Website. KI ist das Werkzeug, nicht das Produkt." },
      { q: "Ist KI-gestütztes Webdesign günstiger?", a: "Ja. Durch effizientere Prozesse kann ich professionelle Next.js-Entwicklung zu fairen Preisen anbieten – ohne Abstriche bei Qualität oder Individualität." },
    ],
  },
  {
    slug: "warum-langsame-websites-kunden-verlieren",
    title: "Warum eine langsame Website Kunden kostet – und was du dagegen tun kannst",
    description:
      "Jede Sekunde zählt: Langsame Websites verlieren Besucher, Rankings und Umsatz. Was Google misst, warum Core Web Vitals wichtig sind und wie du deine Website schneller machst.",
    publishDate: "2026-05-15",
    readingTime: 6,
    tags: ["Performance", "Core Web Vitals", "SEO", "Conversion"],
    relatedSlugs: ["webdesign-trends-2026", "seo-vs-google-ads", "ki-webdesign"],
    intro:
      "\"Meine Website lädt doch schnell genug.\" Das höre ich oft. Aber was \"schnell genug\" für den Nutzer bedeutet, deckt sich selten mit dem, was Google und die Realität messen. Und der Unterschied kostet echte Kunden.",
    blocks: [
      {
        type: "callout",
        variant: "warning",
        text: "Fakt: Laut Google-Studien verlassen 53% der mobilen Nutzer eine Website, wenn sie länger als 3 Sekunden lädt. Jede Sekunde zusätzliche Ladezeit erhöht die Absprungrate um ca. 32%.",
      },
      { type: "h2", text: "Was misst Google genau?" },
      { type: "p", text: "Google bewertet Websites seit 2021 nach drei Core Web Vitals – messbaren Metriken für Nutzererfahrung:" },
      {
        type: "table",
        headers: ["Metrik", "Was sie misst", "Zielwert"],
        rows: [
          ["LCP (Largest Contentful Paint)", "Ladezeit des größten sichtbaren Elements", "< 2,5 Sekunden"],
          ["CLS (Cumulative Layout Shift)", "Layoutverschiebungen beim Laden", "< 0,1"],
          ["INP (Interaction to Next Paint)", "Reaktionszeit auf Nutzereingaben", "< 200ms"],
        ],
      },
      { type: "h2", text: "Was passiert bei schlechten Core Web Vitals?" },
      {
        type: "ul",
        items: [
          "Niedrigere Google-Rankings – Performance ist direkter Rankingfaktor",
          "Höhere Absprungraten – Nutzer warten nicht",
          "Schlechtere Conversion – aus weniger Besuchern werden noch weniger Kunden",
          "Schlechtere Google Ads Performance – niedrigere Quality Scores, höhere CPCs",
          "Schlechteres Mobile Ranking – Google indexiert mobile-first",
        ],
      },
      { type: "h2", text: "Die häufigsten Ursachen für langsame Websites" },
      { type: "h3", text: "Unoptimierte Bilder" },
      { type: "p", text: "Ein unkomprimiertes Foto mit 4 MB blockt alles andere. Bilder sollten im WebP-Format, lazy-loaded und in passenden Größen ausgeliefert werden. Next.js macht das automatisch richtig." },
      { type: "h3", text: "Zu viel JavaScript" },
      { type: "p", text: "Jedes Plugin, jeder Tracker, jedes Widget lädt JavaScript. Je mehr Scripts, desto länger die Wartezeit. Moderne Frameworks wie Next.js minimieren und optimieren JS automatisch." },
      { type: "h3", text: "Kein CDN / langsames Hosting" },
      { type: "p", text: "Der Server-Standort matters. Ein Server in den USA liefert Inhalte für Frankfurt-Besucher langsamer als eines auf Vercel/Cloudflare mit globalem CDN." },
      { type: "h3", text: "Veraltete CMS-Systeme" },
      { type: "p", text: "WordPress mit 30 Plugins, unoptimiert und auf günstigem Shared-Hosting – das ist die häufigste Kombination für schlechte Performance. Kein Angriff auf WordPress, aber die Realität zeigt: Viele WordPress-Sites schneiden bei Core Web Vitals schlecht ab." },
      { type: "h2", text: "Wie misst du deine aktuelle Performance?" },
      {
        type: "ul",
        items: [
          "PageSpeed Insights (pagespeed.web.dev) – kostenloses Google-Tool",
          "Google Search Console → Core Web Vitals Bericht",
          "WebPageTest.org – detaillierter Wasserfallchart",
        ],
      },
      {
        type: "cta",
        text: "Performance-Optimierung anfragen",
        href: "/kontakt",
        label: "Website analysieren lassen →",
      },
    ],
    faq: [
      { q: "Was ist ein guter PageSpeed Score?", a: "90+ ist sehr gut. 75–89 ist akzeptabel. Unter 75 solltest du aktiv optimieren. Wichtiger als der Score sind aber die einzelnen Core Web Vitals – LCP, CLS und INP." },
      { q: "Kann man eine bestehende Website nachträglich optimieren?", a: "Ja, aber es hängt von der Technologie ab. WordPress-Seiten lassen sich durch Plugins und Konfiguration verbessern. Für maximale Performance empfehle ich einen Rebuild mit Next.js." },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelated(slugs: string[]): Article[] {
  return articles.filter((a) => slugs.includes(a.slug));
}
