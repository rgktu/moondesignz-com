"use client";
import Link from "next/link";
import type { Article } from "./data";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article>
      <Link href={`/blog/${article.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
        <div
          style={{ background: "#fff", borderRadius: 20, padding: "32px 36px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)", transition: "box-shadow 0.2s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.11)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            {article.tags.slice(0, 3).map((tag) => (
              <span key={tag} style={{ background: "#f4f4f4", borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 600, color: "#555" }}>{tag}</span>
            ))}
          </div>
          <h2 style={{ fontSize: "clamp(18px,2.5vw,22px)", fontWeight: 800, letterSpacing: -0.5, margin: "0 0 12px", color: "#0a0a0a", lineHeight: 1.3 }}>{article.title}</h2>
          <p style={{ fontSize: 15, color: "#666", lineHeight: 1.65, margin: "0 0 16px" }}>{article.description}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 13, color: "#aaa" }}>{formatDate(article.publishDate)}</span>
            <span style={{ fontSize: 13, color: "#aaa" }}>·</span>
            <span style={{ fontSize: 13, color: "#aaa" }}>{article.readingTime} Min. Lesezeit</span>
            <span style={{ marginLeft: "auto", fontSize: 14, fontWeight: 700, color: "#111" }}>Lesen →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
