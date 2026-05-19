import { articles } from "../blog/data";

export const dynamic = "force-static";

function urlEntry(
  loc: string,
  lastmod: string,
  changefreq: string,
  priority: string
): string {
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

export function GET(): Response {
  const base = "https://moondesignz.eu";
  const today = "2026-05-19";

  const staticUrls = [
    urlEntry(`${base}/`, today, "weekly", "1.0"),
    urlEntry(`${base}/leistungen`, today, "monthly", "0.9"),
    urlEntry(`${base}/webdesign-frankfurt`, today, "monthly", "0.9"),
    urlEntry(`${base}/webdesign-offenbach`, today, "monthly", "0.8"),
    urlEntry(`${base}/webdesign-mainz`, today, "monthly", "0.8"),
    urlEntry(`${base}/webdesign-darmstadt`, today, "monthly", "0.8"),
    urlEntry(`${base}/seo`, today, "monthly", "0.8"),
    urlEntry(`${base}/webdesign-anwalt`, today, "monthly", "0.7"),
    urlEntry(`${base}/webdesign-restaurant`, today, "monthly", "0.7"),
    urlEntry(`${base}/webdesign-coach`, today, "monthly", "0.7"),
    urlEntry(`${base}/webdesign-immobilienmakler`, today, "monthly", "0.7"),
    urlEntry(`${base}/referenzen`, today, "monthly", "0.8"),
    urlEntry(`${base}/ueber-mich`, today, "monthly", "0.6"),
    urlEntry(`${base}/kontakt`, today, "monthly", "0.7"),
    urlEntry(`${base}/blog`, today, "weekly", "0.8"),
    urlEntry(`${base}/webseiten`, today, "monthly", "0.6"),
    urlEntry(`${base}/impressum`, today, "yearly", "0.3"),
    urlEntry(`${base}/datenschutz`, today, "yearly", "0.3"),
    urlEntry(`${base}/cookies`, today, "yearly", "0.3"),
  ];

  const blogUrls = articles.map((article) => {
    const lastmod = (article.updatedDate ?? article.publishDate).split("T")[0];
    return urlEntry(`${base}/blog/${article.slug}`, lastmod, "monthly", "0.7");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    [...staticUrls, ...blogUrls].join("\n"),
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
