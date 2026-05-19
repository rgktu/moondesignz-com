import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle, getRelated, type ContentBlock } from "../data";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import CookieNotice from "../../CookieNotice";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const ogImage = `https://moondesignz.eu/og?title=${encodeURIComponent(article.title)}&sub=${encodeURIComponent(article.tags[0] ?? "moondesignz Blog")}&tag=Blog`;
  return {
    title: `${article.title} | moondesignz Blog`,
    description: article.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://moondesignz.eu/blog/${slug}`,
      locale: "de_DE",
      type: "article",
      publishedTime: article.publishDate,
      authors: ["Göktu Sen"],
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.title }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [ogImage] },
  };
}

function renderBlock(block: ContentBlock, i: number) {
  const key = i;
  switch (block.type) {
    case "h2":
      return <h2 key={key} style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 800, letterSpacing: -0.8, margin: "40px 0 14px", color: "#0a0a0a" }}>{block.text}</h2>;
    case "h3":
      return <h3 key={key} style={{ fontSize: 18, fontWeight: 700, margin: "26px 0 10px", color: "#111" }}>{block.text}</h3>;
    case "p":
      return <p key={key} style={{ fontSize: 16, color: "#444", lineHeight: 1.8, margin: "0 0 16px" }}>{block.text}</p>;
    case "ul":
      return (
        <ul key={key} style={{ padding: "0 0 0 4px", margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 8, listStyle: "none" }}>
          {block.items?.map((item, j) => (
            <li key={j} style={{ fontSize: 15, color: "#444", lineHeight: 1.7, display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ color: "#22c55e", fontWeight: 800, flexShrink: 0, marginTop: 2 }}>✓</span> {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} style={{ padding: "0 0 0 20px", margin: "0 0 20px" }}>
          {block.items?.map((item, j) => (
            <li key={j} style={{ fontSize: 15, color: "#444", lineHeight: 1.7, marginBottom: 6 }}>{item}</li>
          ))}
        </ol>
      );
    case "callout": {
      const bg = block.variant === "warning" ? "#fff7ed" : block.variant === "success" ? "#f0fdf4" : "#eff6ff";
      const border = block.variant === "warning" ? "#fed7aa" : block.variant === "success" ? "#bbf7d0" : "#bfdbfe";
      const color = block.variant === "warning" ? "#92400e" : block.variant === "success" ? "#14532d" : "#1e3a8a";
      return (
        <div key={key} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 14, padding: "18px 22px", margin: "20px 0" }}>
          <p style={{ margin: 0, fontSize: 15, color, lineHeight: 1.7 }}>{block.text}</p>
        </div>
      );
    }
    case "table":
      return (
        <div key={key} style={{ overflowX: "auto", margin: "20px 0" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f4f4f4" }}>
                {block.headers?.map((h, j) => (
                  <th key={j} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, color: "#111", borderBottom: "2px solid #e5e5e5", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows?.map((row, ri) => (
                <tr key={ri} style={{ borderBottom: "1px solid #f0f0f0" }}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{ padding: "12px 16px", color: "#444", lineHeight: 1.5 }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <div key={key} style={{ background: "#f9f9f9", borderRadius: 14, padding: "24px", margin: "28px 0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#111" }}>{block.text}</p>
          <Link href={block.href ?? "/"} style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "12px 22px", fontSize: 14, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}>{block.label}</Link>
        </div>
      );
    default:
      return null;
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelated(article.relatedSlugs).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `https://moondesignz.eu/blog/${slug}`,
    url: `https://moondesignz.eu/blog/${slug}`,
    headline: article.title,
    description: article.description,
    datePublished: article.publishDate,
    dateModified: article.updatedDate ?? article.publishDate,
    author: { "@type": "Person", name: "Göktu Sen", url: "https://moondesignz.eu/ueber-mich" },
    publisher: { "@type": "Organization", name: "moondesignz", url: "https://moondesignz.eu", logo: { "@type": "ImageObject", url: "https://moondesignz.eu/Moondesignz.png" } },
    image: `https://moondesignz.eu/og?title=${encodeURIComponent(article.title)}&tag=Blog`,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: "https://moondesignz.eu/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://moondesignz.eu/blog" },
      { "@type": "ListItem", position: 3, name: article.title, item: `https://moondesignz.eu/blog/${slug}` },
    ]},
    ...(article.faq ? {
      mainEntity: {
        "@type": "FAQPage",
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    } : {}),
  };

  return (
    <div style={{ background: "#f4f4f4", minHeight: "100vh", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif", color: "#111" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav />

      <main>
        {/* ── Breadcrumb ── */}
        <nav style={{ padding: "20px 24px 0", maxWidth: 760, margin: "0 auto" }} aria-label="Breadcrumb">
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", gap: 6, alignItems: "center", fontSize: 13, color: "#aaa" }}>
            <li><Link href="/" style={{ color: "#aaa", textDecoration: "none" }}>Startseite</Link></li>
            <li style={{ color: "#ddd" }}>›</li>
            <li><Link href="/blog" style={{ color: "#aaa", textDecoration: "none" }}>Blog</Link></li>
            <li style={{ color: "#ddd" }}>›</li>
            <li style={{ color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 240 }}>{article.title}</li>
          </ol>
        </nav>

        {/* ── Header ── */}
        <header style={{ padding: "36px 24px 48px", maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
            {article.tags.map((tag) => (
              <span key={tag} style={{ background: "#fff", borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 600, color: "#555", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>{tag}</span>
            ))}
          </div>
          <h1 style={{ fontSize: "clamp(26px,4.5vw,44px)", fontWeight: 900, letterSpacing: -1.5, margin: "0 0 18px", color: "#0a0a0a", lineHeight: 1.1 }}>{article.title}</h1>
          <div style={{ display: "flex", gap: 16, alignItems: "center", color: "#aaa", fontSize: 13 }}>
            <span>von <Link href="/ueber-mich" style={{ color: "#666", fontWeight: 600, textDecoration: "none" }}>Göktu Sen</Link></span>
            <span>·</span>
            <span>{formatDate(article.publishDate)}</span>
            <span>·</span>
            <span>{article.readingTime} Min. Lesezeit</span>
          </div>
        </header>

        {/* ── Article body ── */}
        <article style={{ padding: "0 24px 60px", maxWidth: 760, margin: "0 auto" }}>
          {/* Intro */}
          <p style={{ fontSize: 18, color: "#333", lineHeight: 1.75, margin: "0 0 32px", fontWeight: 500 }}>{article.intro}</p>

          {/* Content blocks */}
          {article.blocks.map((block, i) => renderBlock(block, i))}

          {/* FAQ */}
          {article.faq && article.faq.length > 0 && (
            <section style={{ marginTop: 48 }}>
              <h2 style={{ fontSize: "clamp(20px,3vw,26px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 20px", color: "#0a0a0a" }}>Häufige Fragen</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {article.faq.map((item, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                    <p style={{ margin: "0 0 8px", fontWeight: 700, fontSize: 15, color: "#111" }}>{item.q}</p>
                    <p style={{ margin: 0, fontSize: 14, color: "#666", lineHeight: 1.7 }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* ── Author Box ── */}
        <section style={{ padding: "0 24px 40px", maxWidth: 760, margin: "0 auto" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", display: "flex", alignItems: "center", gap: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.05)", flexWrap: "wrap" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#111", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 22, fontWeight: 900, color: "#fff" }}>G</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 15, color: "#111" }}>Göktu Sen</p>
              <p style={{ margin: "0 0 8px", fontSize: 13, color: "#888" }}>Webentwickler & SEO-Experte · Frankfurt am Main</p>
              <p style={{ margin: 0, fontSize: 13, color: "#666", lineHeight: 1.65 }}>
                Ich entwickle KI-gestützte Websites mit Next.js für Unternehmen in Frankfurt und der Rhein-Main-Region.{" "}
                <Link href="/ueber-mich" style={{ color: "#111", fontWeight: 600, textDecoration: "underline" }}>Mehr über mich →</Link>
              </p>
            </div>
          </div>
        </section>

        {/* ── Related articles ── */}
        {related.length > 0 && (
          <section style={{ padding: "0 24px 60px", maxWidth: 760, margin: "0 auto" }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 16px", color: "#0a0a0a" }}>Weitere Artikel</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {related.map((rel) => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`} style={{ textDecoration: "none" }}>
                  <div style={{ background: "#fff", borderRadius: 14, padding: "18px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#111" }}>{rel.title}</p>
                      <p style={{ margin: 0, fontSize: 13, color: "#aaa" }}>{rel.readingTime} Min. · {rel.tags[0]}</p>
                    </div>
                    <span style={{ color: "#888", fontSize: 18, flexShrink: 0 }}>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section style={{ padding: "0 24px 100px", maxWidth: 680, margin: "0 auto" }}>
          <div style={{ background: "#111", borderRadius: 20, padding: "40px 36px", textAlign: "center" }}>
            <p style={{ color: "#888", fontSize: 13, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 1, fontWeight: 700 }}>moondesignz Frankfurt</p>
            <h2 style={{ color: "#fff", fontSize: "clamp(20px,3vw,30px)", fontWeight: 800, letterSpacing: -0.8, margin: "0 0 12px" }}>Dein Projekt umsetzen lassen?</h2>
            <p style={{ color: "#888", fontSize: 15, margin: "0 0 24px" }}>Kostenloses Erstgespräch – 20 Minuten, keine Verpflichtung.</p>
            <Link href="/#termin" style={{ display: "inline-block", background: "#fff", color: "#111", borderRadius: 100, padding: "13px 26px", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
              💬 Termin buchen →
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieNotice />
    </div>
  );
}
