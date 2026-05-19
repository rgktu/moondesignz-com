# SEO Migration Guide: moondesignz.onepage.me → moondesignz.eu

## Übersicht

**Alte Domain:** `moondesignz.onepage.me`  
**Neue Domain:** `https://moondesignz.eu`  
**Migrationstyp:** Vollständige Domain-Migration mit permanenten 301-Redirects

---

## 1. 301 Redirect-Strategie

### Priorität: Sehr hoch
301-Redirects signalisieren Google, dass der Inhalt dauerhaft umgezogen ist und übertragen bis zu 90-99% des Link-Equity auf die neue URL.

### Implementierung

Da `moondesignz.onepage.me` auf der Onepage-Plattform gehostet ist, können keine Server-seitigen Redirects von dort konfiguriert werden. Die Migration erfolgt daher durch:

1. **Canonical-Tags auf moondesignz.eu** — alle Seiten zeigen auf sich selbst als canonical
2. **Google Search Console** — neue Property für moondesignz.eu einrichten
3. **Backlink-Migration** — bestehende Backlinks auf moondesignz.onepage.me manuell/per Outreach auf moondesignz.eu umleiten

### next.config.ts Redirects (falls Subdomain Zugriff möglich)
```js
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://moondesignz.eu/:path*',
        permanent: true, // 301
        has: [{ type: 'host', value: 'moondesignz.onepage.me' }],
      },
    ];
  },
};
```

---

## 2. Google Re-Indexierung

### Schritte nach der Migration

1. **Google Search Console** für `https://moondesignz.eu` verifizieren
2. Sitemap einreichen: `https://moondesignz.eu/sitemap.xml`
3. Wichtige URLs einzeln per **URL Inspection Tool** indexieren lassen
4. Nach 2–4 Wochen Coverage-Report prüfen

### Erwarteter Zeitrahmen
- Erste Indexierung: 1–3 Tage nach Sitemap-Einreichung
- Vollständige Indexierung: 2–6 Wochen
- Ranking-Stabilisierung: 4–12 Wochen

---

## 3. Canonical Migration

### Konfiguration moondesignz.eu (bereits korrekt)
Alle Canonical-Tags sind in `app/layout.tsx` (via `metadataBase: new URL("https://moondesignz.eu")`) und in jeder Page-Komponente als `alternates: { canonical: "/path" }` gesetzt.

```
/ → https://moondesignz.eu/
/leistungen → https://moondesignz.eu/leistungen
/webdesign-frankfurt → https://moondesignz.eu/webdesign-frankfurt
/seo → https://moondesignz.eu/seo
/blog/[slug] → https://moondesignz.eu/blog/[slug]
```

### Zu prüfen
- Kein doppelter Content zwischen moondesignz.onepage.me und moondesignz.eu
- Google Search Console Coverage-Bericht auf Duplicate-Canonical-Fehler prüfen

---

## 4. Backlink-Migration

### Warum wichtig
Links von anderen Websites auf `moondesignz.onepage.me` übertragen kein Link-Equity auf `moondesignz.eu` — außer es gibt 301-Redirects (von der Onepage-Plattform nicht möglich).

### Maßnahmen
1. **Backlink-Analyse** mit Ahrefs, SEMrush oder Google Search Console (Links-Report)
2. Hochwertige Backlinks identifizieren
3. **Outreach** an verlinkende Websites: Bitte um Aktualisierung des Links auf moondesignz.eu
4. Eigene Verzeichnisse und Profile aktualisieren

### Bereits aktualisiert
- Google Business Profil → moondesignz.eu ✓
- Instagram → moondesignz.eu ✓
- TikTok → moondesignz.eu ✓

---

## 5. Duplicate-Content-Risiken

| Risiko | Wahrscheinlichkeit | Maßnahme |
|---|---|---|
| Onepage-Content parallel indexiert | Mittel | Google Search Console alte Domain-Property deindexieren |
| Doppelte Seiten auf moondesignz.eu | Niedrig | Canonical-Tags korrekt gesetzt |
| Blog-Inhalte doppelt | Keine | Blog existiert nur auf moondesignz.eu |

---

## 6. Alte URLs identifizieren (moondesignz.onepage.me)

Da moondesignz.onepage.me eine Single-Page-Website war, gibt es keine tiefen URL-Hierarchien. Typische Struktur:
- `moondesignz.onepage.me/` → Startseite
- `moondesignz.onepage.me/#contact` → Kontaktbereich (Anchor-Links, nicht indexiert)
- `moondesignz.onepage.me/#portfolio` → Portfolio (Anchor-Link)

Anchor-Links (#) werden von Google nicht als eigene Seiten indexiert.

---

## 7. Migrations-Checkliste

- [x] Neue Domain moondesignz.eu live
- [x] SSL-Zertifikat aktiv (HTTPS)
- [x] Alle Canonical-Tags korrekt gesetzt
- [x] Sitemap.xml aktuell (`https://moondesignz.eu/sitemap.xml`)
- [x] robots.txt korrekt konfiguriert
- [x] Google Business Profil auf moondesignz.eu
- [x] Social-Media-Profile (Instagram, TikTok) auf moondesignz.eu
- [ ] Google Search Console für moondesignz.eu verifiziert und Sitemap eingereicht
- [ ] Backlink-Analyse durchgeführt (Ahrefs/GSC)
- [ ] Hochwertige Backlinks auf moondesignz.eu aktualisiert
- [ ] 4 Wochen: Coverage-Report prüfen
- [ ] 8 Wochen: Ranking-Vergleich durchführen
- [ ] Alte Onepage-Domain: Deindexierung oder Weiterleitung einrichten
