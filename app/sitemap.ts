import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://moondesignz.eu";
  const now = new Date();

  return [
    { url: `${base}/`,                   lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/leistungen`,         lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/webdesign-frankfurt`,lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/seo`,                lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/referenzen`,         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/webseiten`,          lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/ueber-mich`,         lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/kontakt`,            lastModified: now, changeFrequency: "yearly",  priority: 0.7 },
    { url: `${base}/impressum`,          lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/datenschutz`,        lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/cookies`,            lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
  ];
}
