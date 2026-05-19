# Google Search Console Guide – moondesignz.eu

## Einrichtung & Verifizierung

### Property einrichten
1. Gehe zu: https://search.google.com/search-console
2. Klicke **Property hinzufügen**
3. Wähle **Domain** (empfohlen) oder **URL-Präfix**
4. Eingabe: `moondesignz.eu` (Domain) oder `https://moondesignz.eu` (URL-Präfix)
5. Verifizierungsmethode: DNS-TXT-Eintrag (bei Domain-Property) oder HTML-Tag (bei URL-Präfix)

---

## 1. Sitemap einreichen

### Schritt-für-Schritt
1. Search Console → **Sitemaps** (linkes Menü)
2. In das Eingabefeld: `sitemap.xml` eingeben
3. Klicke **Senden**

**Sitemap URL:** `https://moondesignz.eu/sitemap.xml`

Die Sitemap wird automatisch von Next.js generiert (`app/sitemap.ts`) und enthält:
- Startseite (Priority 1.0)
- Leistungsseiten (Priority 0.9)
- Location Pages (Priority 0.8-0.9)
- SEO-Seite (Priority 0.8)
- Industry Pages (Priority 0.7)
- Blog-Index (Priority 0.8)
- Blog-Artikel (Priority 0.7)
- Sonstige Seiten (Priority 0.3-0.7)

### Sitemap prüfen
```
https://moondesignz.eu/sitemap.xml
```
Erwartete Anzahl URLs: ~25-30 URLs

---

## 2. URL Inspection Tool

### Verwendung
1. Search Console → URL oben in die Suchleiste eingeben
2. URL prüfen und ggf. **Indexierung beantragen**

### Prioritäre URLs zum Indexieren
```
https://moondesignz.eu/
https://moondesignz.eu/webdesign-frankfurt
https://moondesignz.eu/leistungen
https://moondesignz.eu/seo
https://moondesignz.eu/referenzen
https://moondesignz.eu/blog
```

---

## 3. Rich Results prüfen

### Wo prüfen
- **Rich Results Test:** https://search.google.com/test/rich-results
- Search Console → **Suchergebnisse** → **Rich-Suchergebnisse**

### Implementierte Schema-Typen
| Seite | Schema-Typ | Erwartetes Rich Result |
|---|---|---|
| Startseite | LocalBusiness, Organization, FAQPage | FAQ Snippet, Knowledge Panel |
| /blog/[slug] | Article, FAQPage, BreadcrumbList | Article Rich Result, FAQ, Breadcrumb |
| /seo | WebPage, Service, BreadcrumbList | Breadcrumb |
| /webdesign-frankfurt | WebPage, Service, BreadcrumbList | Breadcrumb |
| /leistungen | WebPage, ItemList | Breadcrumb |

### Testen
```
https://search.google.com/test/rich-results?url=https://moondesignz.eu/
https://search.google.com/test/rich-results?url=https://moondesignz.eu/blog/was-kostet-eine-website
https://search.google.com/test/rich-results?url=https://moondesignz.eu/webdesign-frankfurt
```

---

## 4. Coverage-Report

### Zu überwachen
1. Search Console → **Indexierung** → **Seiten**
2. Prüfe:
   - **Indexiert** — alle wichtigen Seiten sollten hier sein
   - **Ausgeschlossen** — prüfe, ob wichtige Seiten unbeabsichtigt ausgeschlossen sind
   - **Fehler** — behebe alle Crawl-Fehler sofort

### Erwartete Ausschlüsse (korrekt)
- `/api/*` — durch robots.txt disallowed (korrekt)
- `/manage-booking` — durch robots.txt disallowed (korrekt)
- `/confirm-reschedule` — durch robots.txt disallowed (korrekt)

### Häufige Fehler und Lösungen
| Fehler | Ursache | Lösung |
|---|---|---|
| Canonical zeigt auf andere URL | Falsche canonical in Page | Canonical in metadata prüfen |
| Crawl-Fehler 404 | Defekte interne Links | Links prüfen und korrigieren |
| Duplicate without canonical | Fehlende canonical | `alternates.canonical` in Page-Metadata setzen |

---

## 5. Core Web Vitals in Search Console

### Wo finden
Search Console → **Erfahrung** → **Core Web Vitals**

### Zielwerte
| Metrik | Gut | Muss verbessert werden | Schlecht |
|---|---|---|---|
| LCP (Largest Contentful Paint) | < 2,5s | 2,5–4s | > 4s |
| CLS (Cumulative Layout Shift) | < 0,1 | 0,1–0,25 | > 0,25 |
| INP (Interaction to Next Paint) | < 200ms | 200–500ms | > 500ms |

### Verbesserungsmaßnahmen bei Problemen
- **LCP hoch:** Bilder mit `priority` prop in next/image, Preload Hero-Image
- **CLS hoch:** Bildgrößen explizit angeben (width/height), keine Layout-Shifts durch nachladeende Inhalte
- **INP hoch:** JavaScript reduzieren, Event-Handler optimieren

---

## 6. Performance Reports

### Wichtige Metriken verfolgen
1. Search Console → **Leistung** → **Suchergebnisse**
2. Zeitraum: Letzten 3 Monate
3. Metriken: Klicks, Impressionen, CTR, Position

### Wichtige Dimensionen
- **Abfragen:** Welche Keywords generieren Traffic?
- **Seiten:** Welche Seiten performen am besten?
- **Länder:** Woher kommt der Traffic?
- **Geräte:** Desktop vs. Mobile vs. Tablet

### Target-Keywords überwachen
```
webdesign frankfurt
webdesign offenbach
seo frankfurt
website erstellen frankfurt
webdesign für anwälte frankfurt
moondesignz
```

---

## 7. Indexierungsstrategie

### Prioritäten
1. **Money Pages zuerst indexieren:**
   - /webdesign-frankfurt
   - /leistungen
   - /seo
   
2. **Blog-Artikel einreichen** nach Veröffentlichung:
   - URL Inspection → Indexierung beantragen
   - Maximal 10 Anfragen/Tag

3. **Location und Industry Pages:**
   - Nach Money Pages
   - Werden über Sitemap automatisch gecrawlt

### Indexierungstiming
- Neue Seiten: URL Inspection → Indexierung beantragen (sofort)
- Sitemap-Update: Automatisch erkannt in 1–3 Tagen
- Content-Updates: Bei wichtigen Updates erneut URL Inspection

---

## 8. Monatliche Routine

- [ ] Coverage-Report prüfen (neue Fehler?)
- [ ] Core Web Vitals Report prüfen
- [ ] Performance-Bericht: Klicks/Impressionen Trend
- [ ] Neue Blog-Artikel zur Indexierung einreichen
- [ ] Ranking-Positionen für Target-Keywords prüfen
- [ ] Rich Results auf Fehler prüfen
