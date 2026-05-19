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
  metadataBase: new URL("https://www.moondesignz.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description:
      "KI-gestützte Webentwicklung in Frankfurt. Mehr Conversion, mehr Leads, mehr Umsatz.",
    url: "https://www.moondesignz.com",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://www.moondesignz.com/#localbusiness",
  name: "moondesignz",
  description:
    "Webdesign, SEO und KI-gestützte Webentwicklung in Frankfurt am Main. moondesignz erstellt moderne, günstige Webseiten, Landing Pages und Conversion-starke Websites für lokale Unternehmen.",
  url: "https://www.moondesignz.com",
  logo: "https://www.moondesignz.com/Moondesignz.png",
  image: "https://www.moondesignz.com/Frankfurt%20Webseiten%20kaufen.png",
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
    name: "Göktu Sen",
    jobTitle: "Webentwickler und Webdesigner",
  },
  areaServed: [
    { "@type": "City", name: "Frankfurt am Main" },
    { "@type": "AdministrativeArea", name: "Rhein-Main-Gebiet" },
    { "@type": "Country", name: "Deutschland" },
  ],
  serviceType: [
    "Webdesign",
    "Webentwicklung",
    "KI-gestützte Lösungen",
    "SEO",
    "Landing Page",
    "Conversion Optimierung",
    "Günstige Webseiten",
    "Webseiten kaufen Frankfurt",
  ],
  knowsAbout: [
    "Webdesign Frankfurt",
    "Webseiten kaufen",
    "günstige Webseiten",
    "SEO Frankfurt",
    "Next.js",
    "Conversion Optimierung",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+4917621175016",
    email: "goektu.sen@gmail.com",
    contactType: "customer service",
    areaServed: "DE",
    availableLanguage: ["de"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
