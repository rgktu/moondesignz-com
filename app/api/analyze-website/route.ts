import { NextRequest, NextResponse } from "next/server";

function extractTag(html: string, tag: string): string {
  const m = html.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return m ? m[1].replace(/<[^>]+>/g, "").trim().slice(0, 200) : "";
}

function extractMeta(html: string, name: string): string {
  const a = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=["']([^"']{0,300})`, "i"));
  const b = html.match(new RegExp(`<meta[^>]+content=["']([^"']{0,300})["'][^>]+(?:name|property)=["']${name}["']`, "i"));
  return (a?.[1] ?? b?.[1] ?? "").trim();
}

function absolutizeUrl(src: string, origin: string): string {
  try { return new URL(src, origin).toString(); }
  catch { return src; }
}

function decodeEntities(t: string): string {
  return t
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function extractBodyText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 5000)
    .toLowerCase();
}

function extractBrandName(html: string, title: string, domain: string): string {
  // og:site_name
  const snA = html.match(/<meta[^>]+(?:name|property)=["']og:site_name["'][^>]+content=["']([^"']{1,80})["']/i);
  const snB = html.match(/<meta[^>]+content=["']([^"']{1,80})["'][^>]+(?:name|property)=["']og:site_name["']/i);
  const sn = decodeEntities((snA?.[1] ?? snB?.[1] ?? "").trim());
  if (sn && sn.length >= 2) return sn;

  // Title before separator
  if (title) {
    const sep = title.match(/^(.{2,50}?)\s*[|\-–—·•]\s/);
    if (sep?.[1]?.trim() && sep[1].trim().length >= 2) return sep[1].trim();
    if (title.length <= 50) return title.trim();
  }

  // JSON-LD name
  const ldM = html.match(/"name"\s*:\s*"([^"]{2,80})"/);
  if (ldM?.[1]) return decodeEntities(ldM[1].trim());

  // Domain fallback with dash/underscore handling
  const raw = domain.split(".")[0].replace(/[-_]/g, " ");
  return raw.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function extractAllHeadings(html: string): string[] {
  const result: string[] = [];
  for (const tag of ["h1", "h2", "h3"]) {
    const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
    let m;
    while ((m = regex.exec(html)) !== null) {
      const text = decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
      if (text.length >= 3 && text.length <= 100) result.push(text);
    }
  }
  return result.slice(0, 20);
}

function extractNavLinks(html: string): string[] {
  const navM = html.match(/<nav[^>]*>([\s\S]*?)<\/nav>/i);
  const source = navM?.[1] ?? html.slice(0, 12000);
  const links: string[] = [];
  const aR = /<a[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = aR.exec(source)) !== null) {
    const href = m[1];
    const inner = decodeEntities(m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (!inner || inner.length < 2 || inner.length > 28) continue;
    if (/^(javascript:|mailto:|tel:|#)/.test(href)) continue;
    if (/\d{4,}/.test(inner)) continue;
    if (/(impressum|datenschutz|agb|privacy|legal|cookie|sitemap)/i.test(href)) continue;
    if (/^(×|☰|›|‹|»|«|\.|,)/.test(inner)) continue;
    links.push(inner);
  }
  return [...new Set(links)].slice(0, 7);
}

function extractPhoneNumber(html: string): string {
  const m = html.match(/(\+49[\s\-.]?[\d][\d\s\-./]{7,20}|\b0[\d]{3,5}[\s\/\-.]?[\d\s\-./]{4,15})/);
  if (!m) return "";
  return m[0].replace(/\s+/g, " ").trim().slice(0, 25);
}

function extractThemeColor(html: string): string {
  const a = html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i);
  const b = html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']theme-color["']/i);
  const color = (a?.[1] ?? b?.[1] ?? "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(color)) return color;
  if (/^#[0-9a-fA-F]{3}$/.test(color)) {
    // Expand 3-char hex
    return "#" + color[1] + color[1] + color[2] + color[2] + color[3] + color[3];
  }
  return "";
}

function extractImages(html: string, origin: string): { src: string; alt: string }[] {
  const images: { src: string; alt: string }[] = [];
  const og = extractMeta(html, "og:image") || extractMeta(html, "twitter:image");
  if (og) images.push({ src: absolutizeUrl(decodeEntities(og), origin), alt: "Hero image" });

  const imgR = /<img[^>]+>/gi;
  let m;
  while ((m = imgR.exec(html)) !== null) {
    const tag = m[0];
    const src = tag.match(/\s(?:src|data-src|data-lazy-src)=["']([^"']+)["']/i)?.[1] ?? "";
    if (!src || src.startsWith("data:") || src.endsWith(".svg")) continue;
    const alt = tag.match(/\salt=["']([^"']{0,120})["']/i)?.[1] ?? "";
    const width = Number(tag.match(/\swidth=["']?(\d{2,5})/i)?.[1] ?? 0);
    const height = Number(tag.match(/\sheight=["']?(\d{2,5})/i)?.[1] ?? 0);
    const looksUseful = width === 0 || height === 0 || width * height > 20_000;
    if (looksUseful) images.push({ src: absolutizeUrl(decodeEntities(src), origin), alt: decodeEntities(alt).trim() });
  }

  const seen = new Set<string>();
  return images.filter(img => {
    if (seen.has(img.src)) return false;
    seen.add(img.src);
    return true;
  }).slice(0, 10);
}

function extractColors(html: string): string[] {
  const colors = new Map<string, number>();
  const add = (color: string) => {
    const normalized = color.length === 4
      ? "#" + color[1] + color[1] + color[2] + color[2] + color[3] + color[3]
      : color.toLowerCase();
    const r = parseInt(normalized.slice(1, 3), 16);
    const g = parseInt(normalized.slice(3, 5), 16);
    const b = parseInt(normalized.slice(5, 7), 16);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const lightness = (max + min) / 2;
    const saturation = max - min;
    if (lightness < 18 || lightness > 238 || saturation < 18) return;
    colors.set(normalized, (colors.get(normalized) ?? 0) + 1);
  };

  html.match(/#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\b/g)?.forEach(add);
  html.match(/rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)/gi)?.forEach(rgb => {
    const nums = rgb.match(/\d{1,3}/g)?.map(Number) ?? [];
    if (nums.length === 3) add("#" + nums.map(n => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0")).join(""));
  });

  return [...colors.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c).slice(0, 8);
}

function extractTextSnippets(html: string): string[] {
  const snippets: string[] = [];
  const source = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");
  const tags = ["p", "li"];
  for (const tag of tags) {
    const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
    let m;
    while ((m = regex.exec(source)) !== null) {
      const text = decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
      if (text.length >= 35 && text.length <= 170 && !/(cookie|datenschutz|impressum|copyright)/i.test(text)) {
        snippets.push(text);
      }
    }
  }
  return [...new Set(snippets)].slice(0, 12);
}

function extractSchemaType(html: string): string {
  const blocks = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  if (!blocks) return "";
  for (const block of blocks) {
    const jsonStr = block.replace(/<script[^>]*>|<\/script>/gi, "").trim();
    try {
      const parsed = JSON.parse(jsonStr);
      const type = parsed["@type"] ?? parsed["@graph"]?.[0]?.["@type"];
      if (type) return Array.isArray(type) ? type[0] : String(type);
    } catch { /* skip */ }
  }
  return "";
}

function extractLocation(html: string, bodyText: string): string {
  const ldCity = html.match(/"addressLocality"\s*:\s*"([^"]{2,60})"/i);
  if (ldCity) return decodeEntities(ldCity[1].trim());
  const plzCity = bodyText.match(/\b\d{5}\s+([a-zäöüß]{3,}(?:[\s-][a-zäöüß]{3,})?)/i);
  if (plzCity) {
    const c = plzCity[1].trim();
    return c.charAt(0).toUpperCase() + c.slice(1);
  }
  const cities = "frankfurt|münchen|berlin|hamburg|köln|düsseldorf|stuttgart|dortmund|essen|leipzig|bremen|hannover|dresden|nürnberg|duisburg|bochum|wuppertal|bielefeld|bonn|mannheim|karlsruhe|augsburg|wiesbaden|mainz|rostock|kassel|darmstadt|offenbach|heidelberg|freiburg|kiel|erfurt|aachen|halle|chemnitz|magdeburg|lübeck|oberhausen|braunschweig|münster|saarbrücken";
  const inCity = bodyText.match(new RegExp(`(?:in|aus|bei|für|raum)\\s+(${cities})`, "i"));
  if (inCity) return inCity[1].charAt(0).toUpperCase() + inCity[1].slice(1);
  return "";
}

function extractCtaTexts(html: string): string[] {
  const texts: string[] = [];
  const btnR = /<button[^>]*>([\s\S]*?)<\/button>/gi;
  let m;
  while ((m = btnR.exec(html)) !== null) {
    const t = decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (t.length >= 3 && t.length <= 40) texts.push(t);
  }
  const ctaR = /<a[^>]+class=["'][^"']*(?:btn|button|cta)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;
  while ((m = ctaR.exec(html)) !== null) {
    const t = decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (t.length >= 3 && t.length <= 40) texts.push(t);
  }
  return [...new Set(texts)].slice(0, 6);
}

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();
    if (!url) return NextResponse.json({ error: "URL fehlt" }, { status: 400 });

    let full = url.trim();
    if (!full.startsWith("http")) full = "https://" + full;

    let domain = "";
    try { domain = new URL(full).hostname.replace(/^www\./, ""); }
    catch { return NextResponse.json({ success: false, error: "Ungültige URL", domain: full }); }

    const res = await fetch(full, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "de-DE,de;q=0.9,en;q=0.8",
        "Accept-Encoding": "gzip, deflate",
        "Cache-Control": "no-cache",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json({ success: false, error: `HTTP ${res.status}`, domain });
    }

    const ct = res.headers.get("content-type") ?? "";
    if (!ct.includes("html")) {
      return NextResponse.json({ success: false, error: "Kein HTML", domain });
    }

    const raw = await res.text();
    const html = raw.slice(0, 250_000);

    const title = extractTag(html, "title") || extractMeta(html, "og:title");
    const bodyText = extractBodyText(html);
    const origin = new URL(full).origin;

    return NextResponse.json({
      success: true,
      domain,
      title,
      description: decodeEntities(extractMeta(html, "description") || extractMeta(html, "og:description")),
      h1: extractTag(html, "h1"),
      bodyText,
      // Enriched extraction
      brandName: extractBrandName(html, title, domain),
      allHeadings: extractAllHeadings(html),
      navLinks: extractNavLinks(html),
      ctaTexts: extractCtaTexts(html),
      phoneNumber: extractPhoneNumber(html),
      themeColor: extractThemeColor(html),
      schemaType: extractSchemaType(html),
      location: extractLocation(html, bodyText),
      images: extractImages(html, origin),
      colors: extractColors(html),
      textSnippets: extractTextSnippets(html),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Fetch-Fehler";
    return NextResponse.json({ success: false, error: msg });
  }
}
