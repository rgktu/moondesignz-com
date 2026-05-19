import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
  description:
    "Webdesign Frankfurt mit KI: moondesignz entwickelt Websites, die konvertieren und Umsatz bringen. Jetzt kostenloses Erstgespräch buchen.",
  keywords: [
    "Webdesign Frankfurt",
    "Webentwickler Frankfurt",
    "KI-gestützte Websites",
    "Website erstellen Frankfurt",
    "Webseiten kaufen Frankfurt",
    "günstige Webseiten Frankfurt",
    "günstige Website erstellen lassen",
    "Landing Page Frankfurt",
    "SEO Frankfurt",
    "moondesignz",
  ],
  metadataBase: new URL("https://moondesignz.eu"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description:
      "KI-gestützte Webentwicklung in Frankfurt. Mehr Conversion, mehr Leads, mehr Umsatz.",
    url: "https://moondesignz.eu",
    siteName: "moondesignz",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/Frankfurt%20Webseiten%20kaufen.png",
        width: 1200,
        height: 630,
        alt: "moondesignz Webdesign Frankfurt - Webseiten kaufen und günstige Websites erstellen lassen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description:
      "KI-gestützte Webentwicklung in Frankfurt. Mehr Conversion, mehr Leads, mehr Umsatz.",
    images: ["/Frankfurt%20Webseiten%20kaufen.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1 },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://moondesignz.eu/#website",
  url: "https://moondesignz.eu",
  name: "moondesignz",
  description: "Webdesign Frankfurt – KI-gestützte Websites, die Umsatz bringen.",
  publisher: { "@type": "Organization", name: "moondesignz", url: "https://moondesignz.eu" },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://moondesignz.eu/?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://moondesignz.eu/#faq",
  mainEntity: [
    { "@type": "Question", name: "Was kostet eine professionelle Website in Frankfurt?", acceptedAnswer: { "@type": "Answer", text: "Die Kosten hängen vom Umfang ab. Eine Landing Page startet ab 800 €, eine komplette Business-Website ab 1.500 €. Im kostenlosen Erstgespräch erhältst du eine transparente Kalkulation – ohne versteckte Kosten." } },
    { "@type": "Question", name: "Wie lange dauert die Entwicklung meiner Website?", acceptedAnswer: { "@type": "Answer", text: "Eine Landing Page ist in 1–2 Wochen fertig, eine komplexe Website in 3–4 Wochen. KI-gestützte Prozesse machen die Entwicklung deutlich schneller als bei klassischen Agenturen." } },
    { "@type": "Question", name: "Was bedeutet KI-gestütztes Webdesign?", acceptedAnswer: { "@type": "Answer", text: "KI-Tools werden im Design- und Entwicklungsprozess eingesetzt, um schneller, präziser und kreativer zu arbeiten. Das senkt Kosten und Entwicklungszeit – ohne Abstriche bei Qualität oder Individualität." } },
    { "@type": "Question", name: "Bietet moondesignz SEO an?", acceptedAnswer: { "@type": "Answer", text: "Ja. Technisches SEO ist in jedes Projekt integriert: Canonical-Tags, Sitemap, robots.txt, strukturierte Daten (JSON-LD), Core Web Vitals, saubere H1-Struktur und interne Verlinkung – standardmäßig in jeder Website." } },
    { "@type": "Question", name: "Erstellt moondesignz auch Landing Pages?", acceptedAnswer: { "@type": "Answer", text: "Ja. Landing Pages gehören zu den häufigsten Projekten. Sie starten ab 800 € und sind in 1–2 Wochen fertig." } },
    { "@type": "Question", name: "Kann eine bestehende Website optimiert werden?", acceptedAnswer: { "@type": "Answer", text: "Absolut. moondesignz bietet SEO-Audits, Performance-Optimierungen und UX-Verbesserungen für bestehende Websites an." } },
    { "@type": "Question", name: "Arbeitet moondesignz nur in Frankfurt?", acceptedAnswer: { "@type": "Answer", text: "Nein. moondesignz ist in Frankfurt am Main ansässig, betreut aber Kunden aus der gesamten Rhein-Main-Region und deutschlandweit digital." } },
    { "@type": "Question", name: "Gibt es Support nach dem Launch?", acceptedAnswer: { "@type": "Answer", text: "Ja. Jedes Projekt beinhaltet 30 Tage Support nach Launch. Darüber hinaus gibt es monatliche Betreuungspakete auf Wunsch." } },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://moondesignz.eu/#localbusiness",
      name: "moondesignz",
      description: "Webdesign, SEO und KI-gestützte Webentwicklung in Frankfurt am Main. moondesignz entwickelt moderne Websites und Landing Pages für lokale Unternehmen.",
      url: "https://moondesignz.eu",
      logo: { "@type": "ImageObject", url: "https://moondesignz.eu/Moondesignz.png", width: 512, height: 512 },
      image: "https://moondesignz.eu/og?title=moondesignz&sub=Webdesign+Frankfurt",
      email: "goektu.sen@gmail.com",
      telephone: "+4917621175016",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Lilo-Günzler-Straße 1",
        postalCode: "60529",
        addressLocality: "Frankfurt am Main",
        addressRegion: "Hessen",
        addressCountry: "DE",
      },
      founder: {
        "@type": "Person",
        "@id": "https://moondesignz.eu/ueber-mich#person",
        name: "Göktu Sen",
        jobTitle: "Webentwickler und Webdesigner",
        url: "https://moondesignz.eu/ueber-mich",
        knowsAbout: ["Webdesign", "SEO", "Next.js", "React", "TypeScript", "KI-Webentwicklung"],
      },
      areaServed: [
        { "@type": "City", name: "Frankfurt am Main" },
        { "@type": "City", name: "Offenbach am Main" },
        { "@type": "City", name: "Darmstadt" },
        { "@type": "City", name: "Mainz" },
        { "@type": "AdministrativeArea", name: "Rhein-Main-Gebiet" },
        { "@type": "Country", name: "Deutschland" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Webdesign & SEO Leistungen",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Webdesign Frankfurt", url: "https://moondesignz.eu/webdesign-frankfurt" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Frankfurt", url: "https://moondesignz.eu/seo" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing Pages", url: "https://moondesignz.eu/leistungen#landing-pages" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "KI-gestützte Webentwicklung", url: "https://moondesignz.eu/leistungen#ki-integration" } },
        ],
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+4917621175016",
        email: "goektu.sen@gmail.com",
        contactType: "customer service",
        areaServed: "DE",
        availableLanguage: ["de", "en"],
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      priceRange: "€€",
    },
    {
      "@type": "Organization",
      "@id": "https://moondesignz.eu/#organization",
      name: "moondesignz",
      url: "https://moondesignz.eu",
      logo: "https://moondesignz.eu/Moondesignz.png",
      sameAs: [
        "https://www.instagram.com/moondesignz.eu",
        "https://www.tiktok.com/@moondesignz.eu",
        "https://share.google/gDRjeVa6tVqEmp1YS",
      ],
      founder: { "@id": "https://moondesignz.eu/ueber-mich#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
