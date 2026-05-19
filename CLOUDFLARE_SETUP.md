# Cloudflare Setup Guide – moondesignz.eu

## Voraussetzung: Cloudflare als DNS-Provider

Für optimale Performance empfehle ich, moondesignz.eu über Cloudflare zu routen (kostenloser Free-Plan reicht).

**Hosting:** Vercel (Next.js)  
**DNS/Proxy:** Cloudflare (optional, aber empfohlen)

---

## 1. Grundeinrichtung

### DNS-Einträge
```
Type: CNAME
Name: @
Target: cname.vercel-dns.com
Proxy: Proxied (orange Wolke)

Type: CNAME  
Name: www
Target: cname.vercel-dns.com
Proxy: Proxied (orange Wolke)
```

**Wichtig:** Bei Vercel + Cloudflare: SSL/TLS auf **Full (strict)** setzen, sonst redirect loops.

---

## 2. SSL/TLS Einstellungen

### Empfohlene Konfiguration
```
SSL/TLS → Overview: Full (strict)
SSL/TLS → Edge Certificates:
  ✓ Always Use HTTPS
  ✓ Automatic HTTPS Rewrites
  ✓ Minimum TLS Version: TLS 1.2
  ✓ TLS 1.3: Enabled
  ✓ HSTS: Enabled (max-age: 6 months, includeSubDomains: on, Preload: on)
```

---

## 3. Performance-Einstellungen

### Speed → Optimization

```
Speed → Optimization:
  ✓ Auto Minify:
    - JavaScript: ✓ (nur wenn Next.js nicht bereits minifiziert – bei Next.js nicht nötig)
    - CSS: ✓
    - HTML: ✓ (optional, kann Probleme mit inline JSON-LD verursachen – testen)
  
  ✓ Brotli: Enabled
    (Komprimierung für Textdateien – spart 15-25% gegenüber gzip)
  
  ✓ HTTP/2: Aktiv (automatisch bei Cloudflare)
  ✓ HTTP/3 (mit QUIC): Enabled
    (Schnellere Verbindungen bei Paketverlusten, besonders mobil wichtig)
  
  ✓ 0-RTT Connection Resumption: Enabled
    (Schnellere Reconnects für wiederkehrende Besucher)
  
  ✓ Enhanced HTTP/2 Prioritization: Enabled (Business-Plan)
```

### Early Hints (HTTP 103)
```
Speed → Optimization → Early Hints: Enabled
```
Sendet Link-Header mit Preload-Anweisungen bevor die HTML-Response fertig ist.

---

## 4. Caching-Einstellungen

### Cache-Regeln (empfohlen für Next.js)

```
Caching → Cache Rules:

Regel 1: Next.js Static Assets
  Wenn: URI Path starts with /_next/static/
  Dann: Cache Everything, TTL: 1 Jahr (365 Tage)
  
Regel 2: Images und Fonts
  Wenn: file extension matches .png, .jpg, .webp, .avif, .ico, .woff2, .woff
  Dann: Cache Everything, TTL: 30 Tage
  
Regel 3: API Routes – Nicht cachen
  Wenn: URI Path starts with /api/
  Dann: Bypass Cache

Regel 4: Dynamische Seiten (SSR) – Kurz cachen
  Wenn: URI Path starts with / (catch-all)
  Dann: Cache Everything, TTL: 4 Stunden
  (Next.js Static Pages werden von Vercel gecacht – Cloudflare als Edge-Layer)
```

### Browser Cache TTL
```
Caching → Configuration → Browser Cache TTL: 4 hours
```

---

## 5. Cloudflare APO (Automatic Platform Optimization)

**Für Next.js auf Vercel: Nicht notwendig**  
APO ist primär für WordPress optimiert. Next.js + Vercel hat eigenes CDN-Caching.

Falls trotzdem gewünscht:
```
Speed → Optimization → Automatic Platform Optimization: Disabled
(Kann mit Next.js ISR und Edge Runtime kollidieren)
```

---

## 6. Image Optimization

### Polish (Cloudflare Free)
```
Speed → Optimization → Polish:
  Lossless (komprimiert ohne Qualitätsverlust)
  
  ✓ WebP: Enabled
    (Automatische Konvertierung zu WebP für unterstützte Browser)
```

**Hinweis:** Next.js `next/image` konvertiert bereits zu WebP/AVIF. Cloudflare Polish ist zusätzliche Absicherung.

### Mirage (Cloudflare Pro)
```
Speed → Optimization → Mirage: Enabled (Pro Plan)
Lazy-Loading für Bilder basierend auf Netzwerkqualität des Nutzers.
```

---

## 7. Security-Einstellungen

### Empfohlen
```
Security → Settings:
  Security Level: Medium
  Bot Fight Mode: Enabled
  
Security → WAF (Web Application Firewall):
  Managed Rules: On
  Rate Limiting: Empfohlen für /api/ Routes
  
Rate Limiting Rule (Free Plan – Custom):
  URI: /api/*
  Rate: 10 Requests / 10 Sekunden
  Action: Block
```

---

## 8. Network-Einstellungen

```
Network:
  ✓ HTTP/3 (with QUIC): On
  ✓ IPv6 Compatibility: On
  ✓ WebSockets: On (für Next.js Dev-Server, Produktiv optional)
  ✓ 0-RTT Connection Resumption: On
  ✓ gRPC: Off (nicht benötigt)
  ✓ Pseudo IPv4: Off
```

---

## 9. Headers & Rules

### Security Headers (via Cloudflare Transform Rules)
```
Transform Rules → Modify Response Header:

Header: X-Frame-Options
Value: SAMEORIGIN

Header: X-Content-Type-Options  
Value: nosniff

Header: Referrer-Policy
Value: strict-origin-when-cross-origin

Header: Permissions-Policy
Value: camera=(), microphone=(), geolocation=()
```

**Hinweis:** Next.js setzt einige Security Headers bereits in `next.config.ts`. Keine Duplikate erstellen.

---

## 10. Analytics

```
Analytics & Logs:
  ✓ Web Analytics: Enabled (kostenlos, privacy-friendly)
  
  Alternatives: Vercel Analytics (bereits integriert)
```

---

## 11. Performance-Test nach Setup

### Tools
1. **PageSpeed Insights:** https://pagespeed.web.dev/?url=https://moondesignz.eu
2. **GTmetrix:** https://gtmetrix.com
3. **WebPageTest:** https://webpagetest.org

### Zielwerte
| Metrik | Ziel |
|---|---|
| Performance Score (Mobile) | 90+ |
| Performance Score (Desktop) | 95+ |
| LCP | < 2,5s |
| CLS | < 0,1 |
| TBT | < 200ms |
| TTFB | < 600ms |

---

## 12. Troubleshooting

### Häufige Probleme

**Problem: 526 Invalid SSL Certificate**  
Ursache: SSL auf "Flexible" statt "Full (strict)" bei Vercel+Cloudflare  
Lösung: SSL/TLS → Full (strict)

**Problem: Redirect-Loop**  
Ursache: Cloudflare und Vercel redirecten beide HTTP→HTTPS  
Lösung: Vercel HTTPS-Enforcement deaktivieren, nur Cloudflare "Always HTTPS" nutzen

**Problem: Stale Cache nach Deployment**  
Ursache: Cloudflare cached alte Seiten  
Lösung: Caching → Purge Cache → Purge Everything nach jedem Deployment (oder automatisch via Vercel-Cloudflare Integration)

### Vercel + Cloudflare Integration
```
Vercel Dashboard → Project Settings → Domains
→ Cloudflare Integration aktivieren für automatisches Cache-Purging nach Deployment
```
