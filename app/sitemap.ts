import { MetadataRoute } from "next";
import { articles } from "./blog/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://moondesignz.eu";
  const now = new Date();

  const blogEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: new Date(a.updatedDate ?? a.publishDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    // Core
    { url: `${base}/`,                         lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/leistungen`,               lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    // Location pages
    { url: `${base}/webdesign-frankfurt`,      lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/webdesign-offenbach`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/webdesign-mainz`,          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/webdesign-darmstadt`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // SEO
    { url: `${base}/seo`,                      lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Industry pages
    { url: `${base}/webdesign-anwalt`,         lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/webdesign-restaurant`,     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/webdesign-coach`,          lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/webdesign-immobilienmakler`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    // Other pages
    { url: `${base}/referenzen`,               lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/webseiten`,                lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/ueber-mich`,               lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/kontakt`,                  lastModified: now, changeFrequency: "yearly",  priority: 0.7 },

    // Blog index
    { url: `${base}/blog`,                     lastModified: now, changeFrequency: "weekly",  priority: 0.8 },

    // Blog articles
    ...blogEntries,

    // Legal (low priority)
    { url: `${base}/impressum`,                lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/datenschutz`,              lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/cookies`,                  lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
  ];
}
