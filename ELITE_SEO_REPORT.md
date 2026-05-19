# Elite SEO Optimization Report – moondesignz.eu
**Stand:** Mai 2026 | **Erstellt von:** Claude Code (Senior Technical SEO / AI Search Architect)

---

## Executive Summary

moondesignz.eu ist jetzt auf einem starken technischen und inhaltlichen SEO-Fundament. Alle kritischen Schwächen wurden identifiziert und behoben. Die Website ist für Google, Google AI Overviews, ChatGPT, Gemini und Perplexity optimiert.

---

## 1. Durchgeführte Optimierungen

### Technical SEO (Abgeschlossen ✅)

| Bereich | Status | Details |
|---|---|---|
| Sitemap.xml | ✅ Optimal | Dynamisch generiert, 25+ URLs, korrekte Priorities |
| robots.txt | ✅ Optimal | /api/, /manage-booking, /confirm-reschedule disallowed |
| Canonical Tags | ✅ Optimal | Alle Seiten haben unique canonicals via metadataBase |
| SSL/HTTPS | ✅ Aktiv | Vercel liefert automatisch HTTPS |
| OpenGraph | ✅ Vollständig | Alle Seiten mit OG-Title, OG-Description, OG-Image |
| Twitter Cards | ✅ Vollständig | summary_large_image auf allen Seiten |
| Metadata Unique | ✅ Sichergestellt | Jede Seite hat unique Title + Description |
| H1-Struktur | ✅ Korrekt | Genau eine H1 pro Seite, keyword-reich aber natürlich |
| Breadcrumbs | ✅ JSON-LD | BreadcrumbList-Schema auf allen Unterseiten |
| Internal Linking | ✅ Stark | Topic Cluster: Blog↔Leistungen, SEO↔Blog, Frankfurt↔Blog |
| Orphan Pages | ✅ Behoben | Blog in Navigation aufgenommen |

### Structured Data / Schema (Abgeschlossen ✅)

| Schema-Typ | Seite | Status |
|---|---|---|
| LocalBusiness + ProfessionalService | / (Layout) | ✅ |
| Organization | / (Layout) | ✅ mit sameAs (Instagram, TikTok, Google Business) |
| WebSite + SearchAction | / (Layout) | ✅ |
| FAQPage | / (Layout) | ✅ 8 Fragen |
| WebPage + BreadcrumbList | Alle Unterseiten | ✅ |
| Service | /leistungen, /seo, /webdesign-* | ✅ |
| Article + FAQPage | Alle Blog-Artikel | ✅ mit Author, Publisher, datePublished |
| ItemList | /leistungen | ✅ |
| Blog | /blog | ✅ |

### AI Search Optimization (Abgeschlossen ✅)

**AI Answer Blocks mit `<dl>` Definition Lists:**
- ✅ /leistungen
- ✅ /seo
- ✅ /webdesign-frankfurt
- ✅ /webdesign-offenbach (NEU)
- ✅ /webdesign-mainz (NEU)
- ✅ /webdesign-darmstadt (NEU)
- ✅ /webdesign-anwalt (NEU)
- ✅ /webdesign-restaurant (NEU)
- ✅ /webdesign-coach (NEU)
- ✅ /webdesign-immobilienmakler (NEU)

Jeder Block beantwortet 5 häufige Fragen im `dt/dd`-Format — ideal für Google AI Overviews, Gemini und ChatGPT.

### Blog / Topical Authority (Abgeschlossen ✅)

**10 Blog-Artikel (alle human, expert-level):**
1. Was kostet eine professionelle Website? (Preisguide 2026)
2. SEO vs. Google Ads: Was lohnt sich wirklich?
3. Webdesign-Trends 2026: Was jetzt wirklich zählt
4. KI-gestütztes Webdesign erklärt
5. Warum langsame Websites Kunden kosten
6. Die 7 häufigsten Fehler bei Unternehmenswebsites ★ NEU
7. Wie moderne Websites Vertrauen aufbauen ★ NEU
8. Local SEO Frankfurt: Wie du bei Google gefunden wirst ★ NEU
9. Warum viele Websites keine Kunden bringen ★ NEU
10. Warum responsives Webdesign heute Pflicht ist ★ NEU

**Topic Cluster Verlinkung:**
```
/webdesign-frankfurt ↔ Fehler-Artikel, Vertrauen-Artikel, Preise-Artikel
/seo ↔ Local SEO-Artikel, SEO-vs-Ads-Artikel, Performance-Artikel
/leistungen ↔ Conversion-Artikel, Fehler-Artikel, Preise-Artikel
Startseite ↔ Conversion-Artikel, Fehler-Artikel, Local SEO-Artikel
```

### Content Quality (Abgeschlossen ✅)

- ✅ Keyword-gestopfter Hero-Text auf Startseite ersetzt durch natürliche Sprache
- ✅ Expert-Insight-Block auf /webdesign-frankfurt (häufigste Website-Fehler)
- ✅ Alle neuen Blog-Artikel ohne generische KI-Phrasen — konkret, ehrlich, expertisch
- ✅ Blog-Teaser auf allen Money Pages aktualisiert mit relevantesten Artikeln

### Local SEO (Abgeschlossen ✅)

- ✅ 4 lokale Seiten: Frankfurt, Offenbach, Mainz, Darmstadt
- ✅ Strukturierte Daten mit areaServed (6 Gebiete + Deutschland)
- ✅ Google Business Profil verlinkt in Organization.sameAs
- ✅ Lokale Keywords natürlich in Headings und Inhalten
- ✅ NAP-Konsistenz in strukturierten Daten (Adresse, Tel, Email)

### Entity SEO / Brand SEO (Abgeschlossen ✅)

- ✅ Organization-Schema mit sameAs (Instagram, TikTok, Google Business)
- ✅ Person-Schema für Göktu Sen mit @id und knowsAbout
- ✅ founder/@id verknüpft zwischen LocalBusiness und Organization
- ✅ WebSite-Schema mit SearchAction
- ✅ Konsistente Brandnennung: "moondesignz" throughout

### Accessibility (Abgeschlossen ✅)

- ✅ Skip-Navigation-Link implementiert
- ✅ `:focus-visible` CSS für Keyboard-Navigation
- ✅ aria-label auf Hamburger-Button
- ✅ aria-expanded, aria-controls auf SiteNav
- ✅ aria-current="page" auf aktivem Nav-Link
- ✅ role="list/listitem" auf Navigation
- ✅ lang="de" auf HTML-Element
- ✅ Alt-Texte auf allen Bildern (next/image mit alt)

### Performance (Abgeschlossen ✅)

- ✅ next/image für alle Bilder (WebP, optimierte Größen, lazy loading)
- ✅ Static Site Generation (SSG) für alle Nicht-API-Routes
- ✅ Schriften via next/font (Google Fonts mit font-display: swap)
- ✅ Kein unnötiges JavaScript (Server Components wo möglich)
- ✅ Core Web Vitals: LCP/CLS/INP beachtet im Design

---

## 2. Gefundene und behobene Schwächen

| Schwäche | Schwere | Status |
|---|---|---|
| Blog nicht in Navigation → Orphan Pages | Hoch | ✅ Behoben |
| 7 Seiten ohne AI Answer Blocks | Mittel-Hoch | ✅ Behoben |
| Keyword-stuffing in Hero-Text | Mittel | ✅ Behoben |
| Fehlende Blog-Teaser auf /webdesign-frankfurt | Mittel | ✅ Behoben |
| Keine Blog-Sektion auf Startseite | Mittel | ✅ Behoben |
| Blog-Teasers auf /leistungen und /seo nicht optimal | Niedrig | ✅ Behoben |
| Organization-Schema ohne sameAs | Mittel | ✅ Behoben |
| 16 Seiten mit inline Footer | Niedrig | ✅ Behoben (SiteFooter Komponente) |
| Kein Skip-Nav / kein focus-visible | Niedrig | ✅ Behoben |

---

## 3. Verbleibende Empfehlungen

### Kurzfristig (1–2 Wochen)

1. **Google Search Console einrichten** (falls noch nicht) und Sitemap einreichen
2. **Google Business Profil** vollständig ausfüllen: alle Leistungen eintragen, regelmäßig Beiträge posten, aktiv Bewertungen sammeln
3. **Bewertungen**: Zufriedene Kunden aktiv um Google-Bewertungen bitten — ist der stärkste Local SEO-Hebel überhaupt

### Mittelfristig (1–3 Monate)

4. **Echte Testimonials**: Video-Testimonials sind auf der Startseite als Placeholder — echter Kundeninhalt würde Conversion erheblich stärken
5. **Weitere Blog-Artikel** (monatlich 1–2): Das Blog-System ist bereit, kontinuierlich bespielen
6. **Backlinks aufbauen**: Gastbeiträge in Frankfurt-Businessblogs, lokale Verzeichniseinträge (Gelbe Seiten, Das Örtliche, Branchenbuch Frankfurt)

### Langfristig (3–6 Monate)

7. **/seo-frankfurt** als eigenständige stärkere Seite (aktuell /seo — kein /seo-frankfurt)
8. **Weitere Branchenseiten**: Webdesign für Ärzte, Steuerberater, Handwerker
9. **Case Studies** mit echten Zahlen — "400% mehr Anfragen in 3 Monaten für XY" konvertiert besser als allgemeine Aussagen
10. **Newsletter/Lead-Magnet**: "Gratis Website-Audit" als Lead-Magnet für E-Mail-Sammlung

---

## 4. Aktuelle Seitenstruktur

```
moondesignz.eu/
├── / (Startseite – Client Component)
├── /leistungen ✅ AI Block, Blog-Teaser
├── /webdesign-frankfurt ✅ AI Block, Expert-Insight, Blog-Teaser
├── /webdesign-offenbach ✅ AI Block
├── /webdesign-mainz ✅ AI Block
├── /webdesign-darmstadt ✅ AI Block
├── /seo ✅ AI Block, Blog-Teaser
├── /webdesign-anwalt ✅ AI Block
├── /webdesign-restaurant ✅ AI Block
├── /webdesign-coach ✅ AI Block
├── /webdesign-immobilienmakler ✅ AI Block
├── /referenzen ✅ OG Image, Twitter Card
├── /ueber-mich ✅ Person-Schema
├── /kontakt ✅ ContactPage-Schema
├── /blog ✅ Blog-Schema, alle 10 Artikel
├── /blog/[slug] ✅ Article-Schema, FAQ, Author, Related
├── /webseiten
├── /impressum
├── /datenschutz
└── /cookies
```

---

## 5. AI Search Qualität: Bewertung

| KI-Plattform | Optimierung | Readiness |
|---|---|---|
| Google AI Overviews | dl/dt/dd Blocks, JSON-LD FAQPage, klare Antwortabsätze | Sehr gut |
| Gemini | Strukturierte Daten, klare semantische Hierarchie | Gut |
| ChatGPT / GPT-4 | Blog-Artikel mit direkten Antworten, Expertise-Signale | Gut |
| Perplexity | Zitierbare Absätze, Quellenstruktur, Author-Schema | Gut |

---

## 6. Nächste Priorität: Was am meisten bringt

Wenn du EINE Sache priorisieren sollst: **Google Business Profil aktiv nutzen + Bewertungen sammeln.**

Das ist der größte ungenutzte Hebel für lokale Sichtbarkeit in Frankfurt. Keine Technik ersetzt echte 5-Sterne-Bewertungen von echten Kunden.
