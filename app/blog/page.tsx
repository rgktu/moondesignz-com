import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./data";
import SiteNav from "../components/SiteNav";
import CookieNotice from "../CookieNotice";
import ArticleCard from "./ArticleCard";

export const metadata: Metadata = {
  title: "Blog – Webdesign, SEO & KI-Tipps für Unternehmen | moondesignz",
  description:
    "Der moondesignz Blog: Praxiswissen zu Webdesign, SEO, Performance und KI-Webentwicklung für Unternehmen in Frankfurt und ganz Deutschland. Keine Theorie – nur Tipps, die wirklich helfen.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog – Webdesign, SEO & KI-Tipps | moondesignz",
    description: "Praxiswissen zu Webdesign, SEO und KI-Entwicklung. Ehrlich, direkt, ohne Buzzwords.",
    url: "https://moondesignz.eu/blog",
    locale: "de_DE",
    type: "website",
    images: [{ url: "https://moondesignz.eu/og?title=Blog&sub=Webdesign%2C+SEO+%26+KI-Tipps", width: 1200, height: 630, alt: "moondesignz Blog" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://moondesignz.eu/blog",
  url: "https://moondesignz.eu/blog",
  name: "moondesignz Blog",
  description: "Praxiswissen zu Webdesign, SEO und KI-Webentwicklung.",
  publisher: { "@type": "Organization", name: "moondesignz", url: "https://moondesignz.eu" },
};

export default function BlogPage() {
  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav />

      <main>
        <section style={{ padding: "72px 24px 56px", maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "7px 18px", fontSize: 13, fontWeight: 700, color: "#333", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 28 }}>
            Wissen & Einblicke
          </p>
          <h1 style={{ fontSize: "clamp(30px,5vw,58px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 20px", color: "#0a0a0a" }}>
            Blog: Webdesign, SEO &<br />KI-Entwicklung
          </h1>
          <p style={{ fontSize: 17, color: "#666", lineHeight: 1.7, maxWidth: 540, margin: "0 auto" }}>
            Praxiswissen für Unternehmer. Kein Buzzword-Bingo, keine aufgewärmten Tipps – nur das, was wirklich hilft.
          </p>
        </section>

        <section style={{ padding: "0 24px 100px", maxWidth: 860, margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "32px 24px", background: "#f4f4f4" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#888" }}>© 2026 moondesignz – Webdesign Frankfurt</p>
          <div style={{ display: "flex", gap: 20 }}>
            {[["Leistungen", "/leistungen"], ["SEO", "/seo"], ["Kontakt", "/kontakt"], ["Impressum", "/impressum"]].map(([l, h]) => (
              <Link key={l} href={h} style={{ fontSize: 13, color: "#888", textDecoration: "none" }}>{l}</Link>
            ))}
          </div>
        </div>
      </footer>
      <CookieNotice />
    </div>
  );
}
