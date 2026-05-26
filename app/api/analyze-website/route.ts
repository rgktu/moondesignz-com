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

function extractBodyText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 5000)
    .toLowerCase();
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
    const html = raw.slice(0, 200_000);

    return NextResponse.json({
      success: true,
      domain,
      title: extractTag(html, "title") || extractMeta(html, "og:title"),
      description: extractMeta(html, "description") || extractMeta(html, "og:description"),
      h1: extractTag(html, "h1"),
      ogTitle: extractMeta(html, "og:title"),
      ogDesc: extractMeta(html, "og:description"),
      bodyText: extractBodyText(html),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Fetch-Fehler";
    return NextResponse.json({ success: false, error: msg });
  }
}
