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
    "moondesignz ist dein Webentwickler in Frankfurt mit KI-gestützten Lösungen. Wir entwickeln Websites, die konvertieren – strategisch, messbar und auf Wachstum ausgelegt.",
  keywords: [
    "Webdesign Frankfurt",
    "Webentwickler Frankfurt",
    "KI-gestützte Websites",
    "Website erstellen Frankfurt",
    "Landing Page Frankfurt",
    "SEO Frankfurt",
    "moondesignz",
  ],
  metadataBase: new URL("https://moondesignz.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description:
      "KI-gestützte Webentwicklung in Frankfurt. Mehr Conversion, mehr Leads, mehr Umsatz.",
    url: "https://moondesignz.com",
    siteName: "moondesignz",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webdesign Frankfurt – KI-gestützte Websites | moondesignz",
    description:
      "KI-gestützte Webentwicklung in Frankfurt. Mehr Conversion, mehr Leads, mehr Umsatz.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1 },
  },
  icons: {
    icon: "/moondesignz-tab-logo.png",
    shortcut: "/moondesignz-tab-logo.png",
    apple: "/moondesignz-tab-logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "moondesignz",
  description:
    "Webdesign und KI-gestützte Webentwicklung in Frankfurt am Main",
  url: "https://moondesignz.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Frankfurt am Main",
    addressRegion: "Hessen",
    addressCountry: "DE",
  },
  areaServed: { "@type": "City", name: "Frankfurt am Main" },
  serviceType: [
    "Webdesign",
    "Webentwicklung",
    "KI-gestützte Lösungen",
    "SEO",
    "Landing Page",
    "Conversion Optimierung",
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
