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
    relatedSlugs: ["was-kostet-eine-website", "ki-webdesign", "local-seo-frankfurt"],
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
    relatedSlugs: ["fehler-unternehmenswebsites", "seo-vs-google-ads", "webdesign-trends-2026"],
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
  {
    slug: "fehler-unternehmenswebsites",
    title: "Die 7 häufigsten Fehler bei Unternehmenswebsites – und wie du sie vermeidest",
    description:
      "Viele Unternehmenswebsites verlieren täglich potenzielle Kunden – durch dieselben vermeidbaren Fehler. Hier sind die 7 größten Probleme und wie du sie erkennst.",
    publishDate: "2026-05-17",
    readingTime: 7,
    tags: ["Webdesign", "Fehler", "Conversion", "UX"],
    relatedSlugs: ["warum-langsame-websites-kunden-verlieren", "was-kostet-eine-website", "vertrauen-moderne-websites"],
    intro:
      "Nach Dutzenden Website-Projekten und noch mehr Gesprächen mit Unternehmern erkenne ich immer wieder dieselben Muster. Hier sind die Fehler, die ich am häufigsten sehe – und die echte Kunden kosten.",
    blocks: [
      { type: "h2", text: "Fehler 1: Keine klare Aussage in den ersten 3 Sekunden" },
      { type: "p", text: "Der häufigste Fehler überhaupt: Ein Besucher landet auf der Startseite und versteht in den ersten Sekunden nicht, was das Unternehmen macht, für wen es das macht, und warum er hier richtig ist. Statt einer klaren Aussage gibt es einen vagen Slogan wie \"Wir bringen Ihr Unternehmen auf das nächste Level.\"" },
      { type: "p", text: "Was funktioniert: Eine konkrete H1, die das Angebot benennt. Ein kurzer Satz darunter, der die Zielgruppe anspricht. Ein klarer Button, was als nächstes zu tun ist." },
      { type: "h2", text: "Fehler 2: Keine Handlungsaufforderung (oder zu viele)" },
      { type: "p", text: "Entweder gibt es keinen CTA – oder es gibt fünf auf einmal. Beide Extremen funktionieren schlecht. Ohne CTA weiß der Nutzer nicht, was er tun soll. Mit fünf CTAs weiß er es auch nicht – weil er entscheiden muss." },
      { type: "p", text: "Faustregel: Eine primäre Handlungsaufforderung pro wichtigem Seitenabschnitt. \"Jetzt anfragen\", \"Kostenloses Gespräch buchen\" – direkt und spezifisch." },
      { type: "h2", text: "Fehler 3: Zu langsam auf dem Smartphone" },
      { type: "p", text: "Über 65% aller Suchanfragen kommen von mobilen Geräten. Wenn eine Website auf dem Desktop gut aussieht, aber auf dem Smartphone 6 Sekunden lädt oder schlecht bedienbar ist, verliert sie den Großteil ihrer potenziellen Kunden – und Google bewertet die mobile Version." },
      {
        type: "callout",
        variant: "warning",
        text: "Teste deine Website jetzt: Öffne sie auf deinem Smartphone. Ist die Schrift lesbar ohne Zoomen? Lässt sich das Kontaktformular einfach ausfüllen? Lädt sie in unter 3 Sekunden? Wenn nicht – hier verlierst du Kunden.",
      },
      { type: "h2", text: "Fehler 4: Kein lokaler Bezug bei lokalen Unternehmen" },
      { type: "p", text: "Ein Handwerker, Arzt oder Berater in Frankfurt, der auf seiner Website nirgends Frankfurt erwähnt, wird bei lokalen Suchanfragen kaum gefunden. Google ordnet Websites geografisch ein – und braucht dafür Signale: Stadtname im Text, Google Business Profil, strukturierte Adressdaten." },
      { type: "h2", text: "Fehler 5: Generische Stockfotos statt echter Eindrücke" },
      { type: "p", text: "Menschen kaufen von Menschen. Websites mit echten Fotos des Teams, des Büros, der Arbeit bauen mehr Vertrauen auf als austauschbare Stockbilder. Das gilt besonders für Dienstleister, bei denen der persönliche Kontakt zählt." },
      { type: "h2", text: "Fehler 6: Kein oder schwacher sozialer Beweis" },
      { type: "p", text: "Besucher, die eine Seite zum ersten Mal sehen, fragen sich unbewusst: Kann ich diesem Unternehmen vertrauen? Hat das jemand schon probiert? Fehlen Referenzen, Bewertungen oder Kundenstimmen, bleibt diese Frage unbeantwortet – und viele gehen dann einfach zur Konkurrenz." },
      { type: "h2", text: "Fehler 7: Technische SEO-Probleme" },
      { type: "p", text: "Fehlende oder doppelte Canonical-Tags, keine Sitemap, kein robots.txt, falsche H1-Struktur – all das macht es Google schwer, die Seite korrekt zu indexieren. Viele Websites haben diese Probleme, ohne es zu wissen. Ein technischer SEO-Audit deckt sie auf." },
      {
        type: "ul",
        items: [
          "Keine klare Aussage auf der Startseite",
          "Fehlende oder überhäufte CTAs",
          "Schlechte Mobile-Performance",
          "Kein lokaler Bezug (bei lokalen Unternehmen)",
          "Nur Stockfotos, kein echter Eindruck",
          "Fehlender sozialer Beweis",
          "Technische SEO-Fehler",
        ],
      },
      {
        type: "cta",
        text: "Website auf diese Fehler prüfen lassen",
        href: "/#termin",
        label: "💬 Kostenloses Website-Audit anfragen",
      },
    ],
    faq: [
      { q: "Wie finde ich heraus, ob meine Website technische Fehler hat?", a: "Google Search Console zeigt dir Indexierungsfehler und Core Web Vitals. PageSpeed Insights bewertet die Performance. Für ein vollständiges Bild empfehle ich ein professionelles SEO-Audit." },
      { q: "Was kostet ein Website-Audit bei moondesignz?", a: "Ein technisches SEO-Audit ist ab 300 € erhältlich. Dabei analysiere ich alle relevanten technischen und inhaltlichen Faktoren und liefere eine priorisierte Maßnahmenliste." },
      { q: "Kann man diese Fehler ohne Neuaufbau beheben?", a: "Viele Fehler lassen sich ohne Neuaufbau korrigieren. Bei sehr alten oder technisch limitierten Websites ist ein Rebuild jedoch der effizientere Weg." },
    ],
  },
  {
    slug: "vertrauen-moderne-websites",
    title: "Wie moderne Websites Vertrauen aufbauen – bevor jemand anruft",
    description:
      "Vertrauen entsteht im ersten Eindruck. Wie moderne Unternehmenswebsites Glaubwürdigkeit aufbauen, welche Elemente dabei entscheidend sind – und was viele Websites falsch machen.",
    publishDate: "2026-05-18",
    readingTime: 6,
    tags: ["Webdesign", "Vertrauen", "Conversion", "UX"],
    relatedSlugs: ["fehler-unternehmenswebsites", "warum-langsame-websites-kunden-verlieren", "was-kostet-eine-website"],
    intro:
      "Bevor ein potenzieller Kunde anruft, hat er bereits entschieden, ob er dir traut. Diese Entscheidung trifft er in Sekunden – basierend auf dem, was er auf deiner Website sieht, fühlt und liest. So funktioniert Vertrauen online.",
    blocks: [
      { type: "h2", text: "Vertrauen ist keine Emotion – es ist eine Bewertung" },
      { type: "p", text: "Wir denken, Vertrauen entstehe durch gute Gespräche. Online entsteht es anders: durch visuelle Konsistenz, konkrete Belege, erkennbare Kompetenz und das Fehlen von Warnsignalen. Ein Besucher scaniert deine Website in 5–10 Sekunden – und trifft dabei eine unbewusste Entscheidung." },
      { type: "h2", text: "Was Vertrauen online auslöst" },
      { type: "h3", text: "1. Echte Personen, echte Gesichter" },
      { type: "p", text: "Ein Bild von dir oder deinem Team ist mehr wert als zehn Stock-Fotos lächelnder Menschen in Anzügen. Kunden kaufen von Menschen, nicht von Logos. Eine Seite \"Über mich\" oder \"Über uns\" mit echten Fotos und einem kurzen, menschlichen Text schlägt jede Hochglanzbroschüre." },
      { type: "h3", text: "2. Konkrete Ergebnisse statt vager Versprechen" },
      { type: "p", text: "\"Wir liefern Qualität\" bedeutet nichts. \"Ich habe für Bäckerei Müller eine neue Website gebaut – sie hat 40% mehr Onlinebestellungen generiert\" – das ist konkret, nachvollziehbar, glaubwürdig. Zeige Referenzen, Projekte, messbare Ergebnisse." },
      { type: "h3", text: "3. Bewertungen und Kundenstimmen" },
      { type: "p", text: "Eine Google-Bewertung mit 4,9 Sternen und 20 echten Rezensionen ist einer der stärksten Vertrauenssignale, die eine lokale Website haben kann. Wenn du diese nicht auf deiner Website zeigst, vergibst du einen enormen Hebel." },
      { type: "h3", text: "4. Sichtbare Erreichbarkeit" },
      { type: "p", text: "Telefonnummer und E-Mail gut sichtbar im Header oder Footer. Nicht versteckt, nicht hinter einem Formular. Allein die sichtbare Erreichbarkeit erhöht die Conversion-Rate erheblich – sie signalisiert: Hier ist ein echtes Unternehmen." },
      { type: "h3", text: "5. Professionelles, konsistentes Design" },
      { type: "p", text: "Inkonsistente Schriften, verschiedene Farben auf jeder Seite, Bilder mit unterschiedlichen Qualitäten – das wirkt unprofessionell. Professionelles Design ist kein Selbstzweck. Es signalisiert: Hier arbeitet jemand mit Sorgfalt." },
      { type: "h2", text: "Was Vertrauen zerstört" },
      {
        type: "ul",
        items: [
          "Veraltete Copyright-Angaben im Footer (z.B. \"© 2019\")",
          "Defekte Links oder Seiten mit \"Coming Soon\"",
          "Impressum nicht auffindbar oder unvollständig",
          "Stockfotos, die klar nach Stock aussehen",
          "Rechtschreibfehler und inkonsistente Texte",
          "Fehlende HTTPS / unsichere Verbindung",
        ],
      },
      { type: "h2", text: "Vertrauen ist systematisch aufbaubar" },
      { type: "p", text: "Das ist die gute Nachricht: Vertrauen entsteht nicht durch Zufall. Es ist das Ergebnis gezielter Entscheidungen in Design, Inhalt und Struktur. Eine Website, die Vertrauen aufbaut, konvertiert besser – unabhängig davon, wie viel Traffic sie hat." },
      {
        type: "cta",
        text: "Website auf Vertrauenssignale prüfen",
        href: "/#termin",
        label: "💬 Kostenloses Erstgespräch buchen",
      },
    ],
    faq: [
      { q: "Wie wichtig ist ein Impressum für das Vertrauen?", a: "Sehr wichtig – auch rechtlich. Ein fehlendes oder unvollständiges Impressum ist nicht nur abmahnfähig, es signalisiert auch mangelnde Professionalität. Besucher, die es nicht finden, zweifeln oft an der Seriosität." },
      { q: "Soll ich Preise auf meiner Website nennen?", a: "Ja, wenn möglich – zumindest als Richtwert. Preistransparenz ist ein starkes Vertrauenssignal. Besucher, die keine Preisangabe finden, verlassen die Seite oft, weil sie das als intransparent empfinden." },
    ],
  },
  {
    slug: "local-seo-frankfurt",
    title: "Local SEO Frankfurt: Wie du bei Google gefunden wirst, wenn Kunden in deiner Nähe suchen",
    description:
      "Local SEO erklärt: Wie lokale Suchmaschinenoptimierung für Unternehmen in Frankfurt am Main funktioniert – Google Business Profil, lokale Keywords, NAP-Konsistenz und mehr.",
    publishDate: "2026-05-19",
    readingTime: 8,
    tags: ["Local SEO", "SEO", "Frankfurt", "Google Business"],
    relatedSlugs: ["seo-vs-google-ads", "fehler-unternehmenswebsites", "warum-langsame-websites-kunden-verlieren"],
    intro:
      "\"Webdesigner Frankfurt\" – wenn jemand das bei Google eingibt, will er jemanden in Frankfurt finden. Ob du dabei auftauchst, hängt nicht vom Zufall ab. Es hängt davon ab, wie gut deine Website und dein Google-Profil für lokale Suchen optimiert sind.",
    blocks: [
      {
        type: "callout",
        variant: "info",
        text: "Kurzantwort: Local SEO ist die Optimierung deiner Online-Präsenz für ortsbezogene Suchanfragen. Ziel ist es, in der lokalen Suche und bei Google Maps gefunden zu werden, wenn potenzielle Kunden in deiner Nähe nach deinem Angebot suchen.",
      },
      { type: "h2", text: "Was ist der Unterschied zwischen SEO und Local SEO?" },
      { type: "p", text: "Klassisches SEO zielt auf allgemeine Keywords ab – z.B. \"Website erstellen lassen\". Local SEO fokussiert auf geografisch gebundene Suchen – z.B. \"Website erstellen lassen Frankfurt\" oder nur \"Webdesigner\" mit automatischem Standortbezug durch Google." },
      { type: "p", text: "Google erkennt bei vielen Suchanfragen automatisch eine lokale Absicht, auch wenn kein Stadtname genannt wird. \"Zahnarzt\" oder \"Friseur\" löst Google Maps-Ergebnisse aus – basierend auf dem Standort des Nutzers." },
      { type: "h2", text: "Der Google 3-Pack: Das wichtigste Ergebnis bei lokalen Suchen" },
      { type: "p", text: "Ganz oben in den lokalen Suchergebnissen erscheint das sogenannte \"Local Pack\" – drei Einträge aus Google Maps. Diese Einträge bekommen erheblich mehr Klicks als klassische organische Ergebnisse. Um hier aufzutauchen, braucht es ein optimiertes Google Business Profil." },
      { type: "h2", text: "Die wichtigsten Local SEO Faktoren" },
      { type: "h3", text: "1. Google Business Profil" },
      { type: "p", text: "Das Google Business Profil ist der wichtigste Hebel für lokale Sichtbarkeit. Vollständige Angaben, regelmäßige Beiträge, echte Bewertungen und korrekte Öffnungszeiten sind Pflicht. Unvollständige oder veraltete Profile verlieren gegen optimierte Wettbewerber." },
      { type: "h3", text: "2. NAP-Konsistenz (Name, Address, Phone)" },
      { type: "p", text: "Name, Adresse und Telefonnummer müssen auf der Website, im Google Business Profil und in lokalen Verzeichnissen exakt übereinstimmen. Abweichungen – selbst kleinere wie \"Str.\" vs. \"Straße\" – schwächen das lokale Signal." },
      { type: "h3", text: "3. Lokale Keywords auf der Website" },
      { type: "p", text: "\"Webdesigner Frankfurt am Main\" muss natürlich auf deiner Website vorkommen – im Titel, in Überschriften, im Text. Aber Vorsicht: Keywords sollten organisch im Kontext erscheinen, nicht als Listen eingefügt werden. Google erkennt Keyword-Stuffing." },
      { type: "h3", text: "4. Strukturierte Daten (JSON-LD)" },
      { type: "p", text: "Mit strukturierten Daten vom Typ LocalBusiness teilst du Google maschinenlesbar mit: Was du machst, wo du bist, wie du erreichbar bist. Das ist ein direktes Signal für das lokale Ranking." },
      { type: "h3", text: "5. Echte lokale Bewertungen" },
      { type: "p", text: "Bewertungen sind ein starker Rankingfaktor für lokale Suchen. Unternehmen mit vielen, aktuellen Bewertungen ranken höher. Bitte zufriedene Kunden aktiv um eine Google-Bewertung – das ist eine der effektivsten Local SEO-Maßnahmen überhaupt." },
      { type: "h2", text: "Local SEO für Frankfurt am Main – was spezifisch ist" },
      { type: "p", text: "Frankfurt ist eine Wirtschaftsmetropole mit hoher Unternehmensdichte. Der Wettbewerb bei lokalen Suchen ist entsprechend intensiver als in kleineren Städten. Gleichzeitig bedeutet das: Wer sein Local SEO korrekt aufstellt, hat einen echten Wettbewerbsvorteil gegenüber der Mehrheit, die es vernachlässigt." },
      {
        type: "ul",
        items: [
          "Google Business Profil vollständig ausfüllen und regelmäßig aktiv nutzen",
          "NAP exakt konsistent auf allen Plattformen",
          "Lokale Keywords natürlich in Seiteninhalte integrieren",
          "Strukturierte Daten (LocalBusiness JSON-LD) implementieren",
          "Bewertungen aktiv sammeln und auf Google-Bewertungen antworten",
          "Auf lokalen Verzeichnissen (Gelbe Seiten, Das Örtliche, Yelp) präsent sein",
        ],
      },
      {
        type: "cta",
        text: "Local SEO für dein Unternehmen einrichten",
        href: "/seo",
        label: "SEO-Leistungen ansehen →",
      },
    ],
    faq: [
      { q: "Wie lange dauert es, bis Local SEO Wirkung zeigt?", a: "Erste Verbesserungen bei Google Maps und lokalen Suchen zeigen sich oft schneller als bei klassischem SEO – manchmal in 4–8 Wochen. Grundvoraussetzung ist ein vollständiges, aktives Google Business Profil." },
      { q: "Brauche ich ein Google Business Profil, wenn ich keine Ladenöffnung habe?", a: "Ja. Auch Dienstleister ohne Ladenfläche können ein Google Business Profil als Dienstleistungsbereich anlegen. Du gibst an, in welchem Radius du tätig bist, ohne deine genaue Adresse zu zeigen." },
      { q: "Was ist NAP-Konsistenz?", a: "NAP steht für Name, Address, Phone. Google vergleicht diese Angaben auf deiner Website, deinem Google Business Profil und anderen Online-Verzeichnissen. Abweichungen schwächen dein lokales Ranking-Signal." },
      { q: "Wie bekomme ich mehr Google-Bewertungen?", a: "Frage zufriedene Kunden direkt darum – persönlich, per E-Mail oder per WhatsApp. Sende ihnen den direkten Link zu deinem Google Business Profil. Die meisten geben gerne eine Bewertung, wenn man sie konkret darum bittet." },
    ],
  },
  {
    slug: "warum-websites-keine-kunden-bringen",
    title: "Warum viele Websites keine Kunden bringen – obwohl sie gut aussehen",
    description:
      "Eine schöne Website reicht nicht. Viele Unternehmenswebsites sehen professionell aus, aber konvertieren kaum. Hier sind die echten Gründe – und was wirklich hilft.",
    publishDate: "2026-05-19",
    readingTime: 7,
    tags: ["Conversion", "Webdesign", "UX", "SEO"],
    relatedSlugs: ["fehler-unternehmenswebsites", "vertrauen-moderne-websites", "seo-vs-google-ads"],
    intro:
      "Ich spreche regelmäßig mit Unternehmern, die enttäuscht sind: \"Wir haben eine neue Website gemacht – aber es kommen immer noch kaum Anfragen.\" Das Problem ist selten das Design. Es ist fast immer eines von wenigen anderen Dingen.",
    blocks: [
      { type: "h2", text: "Problem 1: Die Website wird nicht gefunden" },
      { type: "p", text: "Eine Website, die niemand besucht, kann keine Kunden bringen – egal wie gut sie ist. Viele Websites werden gebaut, aber nie aktiv für Suchmaschinen optimiert. Das Ergebnis: Sie rankt auf Seite 3–5, wo kaum noch jemand schaut." },
      { type: "p", text: "Was hilft: Technisches SEO von Anfang an, korrekte Seitenstruktur, lokale Keywords, Google Business Profil. SEO ist kein Addon – es sollte von Beginn an eingebaut sein." },
      { type: "h2", text: "Problem 2: Die Website spricht die Falschen an" },
      { type: "p", text: "Eine Website, die an jeden appelliert, spricht am Ende niemanden an. \"Wir bieten umfassende Dienstleistungen für alle Bereiche\" ist keine Positionierung. Ein Besucher, der nach einem konkreten Problem sucht, findet sich in solchen Texten nicht wieder – und geht." },
      { type: "p", text: "Was hilft: Klare Zielgruppenansprache. Sprich direkt die Menschen an, die du als Kunden willst. Beschreibe ihr Problem, bevor du deine Lösung erklärst." },
      { type: "h2", text: "Problem 3: Der Weg zur Anfrage ist zu lang" },
      { type: "p", text: "Je mehr Klicks zwischen dem ersten Eindruck und der Kontaktaufnahme liegen, desto weniger Anfragen kommen an. Viele Websites vergraben das Kontaktformular tief im Menü, lassen keine einfache E-Mail-Möglichkeit zu oder haben keine Telefonnummer sichtbar." },
      {
        type: "callout",
        variant: "success",
        text: "Faustregel: Ein Besucher sollte innerhalb von 2 Klicks von jeder Seite aus eine Anfrage senden können. Alles, was komplizierter ist, kostet Anfragen.",
      },
      { type: "h2", text: "Problem 4: Kein Grund, jetzt zu handeln" },
      { type: "p", text: "\"Kontaktieren Sie uns für ein unverbindliches Gespräch\" – das ist kein Grund, jetzt zu handeln. Warum heute und nicht nächste Woche? Konkrete Angebote, freie Zeitfenster, begrenzte Verfügbarkeit oder ein klarer Mehrwert für schnelles Handeln erzeugen Dringlichkeit." },
      { type: "h2", text: "Problem 5: Die Website lädt zu langsam" },
      { type: "p", text: "Über 53% der mobilen Nutzer verlassen eine Seite, die länger als 3 Sekunden lädt. Performance ist kein technisches Detail – es ist direkte Conversion-Optimierung. Eine Sekunde weniger Ladezeit kann die Conversion-Rate um 7% erhöhen." },
      { type: "h2", text: "Problem 6: Kein Vertrauen aufgebaut" },
      { type: "p", text: "Keine Referenzen, kein Team, keine Bewertungen, kein konkreter Beweis, dass das Unternehmen das kann, was es behauptet. Ohne Vertrauenssignale verlassen potenzielle Kunden die Seite, bevor sie Kontakt aufnehmen." },
      { type: "h2", text: "Die ehrliche Diagnose" },
      { type: "p", text: "Die meisten Websites, die keine Kunden bringen, scheitern nicht am Design. Sie scheitern daran, dass sie nicht gefunden werden, die falsche Sprache sprechen, den Weg zur Anfrage kompliziert machen oder kein Vertrauen aufbauen. Das alles lässt sich beheben – oft auch ohne kompletten Neuaufbau." },
      {
        type: "ul",
        items: [
          "SEO: Wird die Website überhaupt gefunden?",
          "Positionierung: Spricht sie die richtige Zielgruppe an?",
          "Conversion-Pfad: Wie viele Klicks bis zur Anfrage?",
          "Dringlichkeit: Gibt es einen Grund, jetzt zu handeln?",
          "Performance: Lädt die Website schnell genug?",
          "Vertrauen: Gibt es Belege für Kompetenz und Seriosität?",
        ],
      },
      {
        type: "cta",
        text: "Website analysieren lassen",
        href: "/#termin",
        label: "💬 Kostenloses Website-Audit buchen",
      },
    ],
    faq: [
      { q: "Kann man eine Website verbessern, ohne sie komplett neu zu bauen?", a: "In vielen Fällen ja. Texte, CTAs, Seitenstruktur und technisches SEO lassen sich oft ohne Neuaufbau verbessern. Bei sehr alten oder technisch limitierten Websites ist ein Rebuild der effizientere Weg." },
      { q: "Wie messe ich, ob meine Website Kunden bringt?", a: "Google Analytics zeigt dir Seitenaufrufe und Absprungraten. Google Search Console zeigt, für welche Keywords du sichtbar bist. Am direktesten: Frage neue Anfragen, wie sie auf dich aufmerksam wurden." },
      { q: "Was ist eine gute Conversion-Rate für eine Unternehmenswebsite?", a: "Das hängt von der Branche und dem Angebot ab. Als grobe Orientierung: 1–3% Conversion (Besucher zu Anfragen) ist für viele lokale Dienstleister ein realistisches und gutes Ziel." },
    ],
  },
  {
    slug: "responsive-design-pflicht",
    title: "Warum responsives Webdesign heute Pflicht ist – nicht Option",
    description:
      "Über 65% aller Webseitenbesuche kommen vom Smartphone. Warum responsives Design kein Nice-to-have mehr ist, was es bedeutet, und welche Konsequenzen eine nicht-mobile Website hat.",
    publishDate: "2026-05-19",
    readingTime: 5,
    tags: ["Webdesign", "Mobile", "Responsive", "Core Web Vitals"],
    relatedSlugs: ["warum-langsame-websites-kunden-verlieren", "webdesign-trends-2026", "fehler-unternehmenswebsites"],
    intro:
      "\"Unsere Website sieht auf dem Desktop gut aus.\" Das höre ich regelmäßig von Unternehmern, wenn ich ihre Seite aufmache – und auf dem Smartphone ein Layout sehe, das kaum benutzbar ist. 2026 ist das keine Kleinigkeit mehr.",
    blocks: [
      {
        type: "callout",
        variant: "info",
        text: "Kurzantwort: Responsives Design bedeutet, dass sich eine Website automatisch an verschiedene Bildschirmgrößen anpasst – Smartphone, Tablet, Desktop. Google indexiert seit 2021 ausschließlich die mobile Version einer Website. Eine nicht-mobile Website ist ein SEO-Problem.",
      },
      { type: "h2", text: "Was ist responsives Webdesign?" },
      { type: "p", text: "Responsive Design bedeutet: Eine Website passt sich automatisch an die Bildschirmgröße des Geräts an. Auf dem Smartphone wird die Schrift größer, Navigation klappt sich ein, Inhalte stapeln sich vertikal – statt nebeneinander. Das passiert durch CSS-Technologien wie Flexbox, Grid und Media Queries." },
      { type: "p", text: "Das Gegenteil: Eine feste Breite, die auf dem Desktop gut aussieht, auf dem Smartphone aber klein oder abgeschnitten erscheint – mit horizontalem Scrollen und unlesbarem Text." },
      { type: "h2", text: "Warum Mobile-First kein Trend ist, sondern Standard" },
      { type: "p", text: "Google hat 2021 auf Mobile-First Indexierung umgestellt. Das bedeutet: Google bewertet und indexiert primär die mobile Version deiner Website. Wenn die mobile Version fehlerhaft oder minderwertig ist, leidet das gesamte Ranking – nicht nur auf Mobilgeräten." },
      {
        type: "table",
        headers: ["Gerät", "Anteil der Webbesuche", "Relevanz"],
        rows: [
          ["Smartphone", "65–70%", "Primäres Gerät für die meisten Nutzer"],
          ["Desktop", "25–30%", "Hauptsächlich Büro, B2B-Recherche"],
          ["Tablet", "5–7%", "Sekundär, aber relevant"],
        ],
      },
      { type: "h2", text: "Was passiert, wenn deine Website nicht responsive ist?" },
      {
        type: "ul",
        items: [
          "Schlechtere Google-Rankings – Mobile-First Indexierung bestraft nicht-mobile Seiten",
          "Höhere Absprungraten – Besucher, die nichts lesen können, gehen sofort",
          "Schlechtere Core Web Vitals – CLS und LCP leiden unter nicht-mobilem Layout",
          "Weniger Anfragen – Formulare und CTAs auf dem Smartphone kaum nutzbar",
          "Schlechtere Google Ads Qualität – Non-responsive Seiten bekommen niedrigere Quality Scores",
        ],
      },
      { type: "h2", text: "Responsive Design vs. separates Mobile-Layout" },
      { type: "p", text: "Früher gab es oft separate mobile Versionen (m.website.de). Das ist heute keine gute Idee mehr. Zwei verschiedene Domains bedeuten zwei verschiedene SEO-Entitäten, Duplicate Content-Risiko und doppelten Pflegeaufwand. Responsives Design in einer einzigen Codebase ist die moderne, wartbare Lösung." },
      { type: "h2", text: "Wie teste ich, ob meine Website responsiv ist?" },
      {
        type: "ul",
        items: [
          "Google Search Console → Mobile Usability Report",
          "Chrome DevTools → Responsive Design Modus (F12 → Toggle Device)",
          "Google PageSpeed Insights → zeigt mobile und desktop Score getrennt",
          "Einfach das Smartphone nehmen und die eigene Website öffnen",
        ],
      },
      { type: "p", text: "Bei moondesignz ist Mobile-First kein Extra. Es ist der Ausgangspunkt jedes Projekts. Wir entwickeln mobile zuerst – und skalieren dann nach oben." },
      {
        type: "cta",
        text: "Mobile-Tauglichkeit meiner Website prüfen lassen",
        href: "/#termin",
        label: "💬 Kostenloses Website-Audit buchen",
      },
    ],
    faq: [
      { q: "Was ist der Unterschied zwischen responsivem und adaptivem Design?", a: "Responsives Design passt sich fließend an jede Bildschirmgröße an (mit CSS). Adaptives Design hat vordefinierte Breakpoints und verschiedene feste Layouts. Responsiv ist heute Standard und wartungsärmer." },
      { q: "Macht WordPress automatisch responsive Websites?", a: "Das hängt vom Theme ab. Moderne WordPress-Themes sind responsiv – ältere nicht. Selbst mit responsivem Theme können schlechte Plugins und Inhaltselemente das Layout auf Mobilgeräten brechen." },
      { q: "Ist meine Website automatisch responsiv, wenn ich einen Baukasten nutze?", a: "Baukästen wie Wix oder Squarespace liefern responsive Templates – aber die Kontrolle über mobile Darstellung und Performance ist eingeschränkt. Custom-Entwicklung mit Next.js gibt volle Kontrolle." },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelated(slugs: string[]): Article[] {
  return articles.filter((a) => slugs.includes(a.slug));
}
