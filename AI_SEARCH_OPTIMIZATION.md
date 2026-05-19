# AI Search Optimization – moondesignz.eu

Stand: 2026-05-19 | Ziel: Sichtbarkeit in Google AI Overviews, ChatGPT, Perplexity, Bing Copilot

---

## Was ist AI Search Optimization?

AI-Suchsysteme (Google AI Overviews, ChatGPT Search, Perplexity, Bing Copilot) extrahieren Antworten direkt aus Webseiten. Ziel ist es, als Quelle zitiert oder als direktes Ergebnis angezeigt zu werden. Das erfordert andere Signale als klassisches SEO.

---

## Implementierte Maßnahmen

### 1. AI Answer Blocks (Quick Answer Sections)

**Seiten:** `/leistungen`, `/webdesign-frankfurt`, `/seo`

Jede dieser Seiten enthält eine grün umrandete "Kurzantwort"-Sektion direkt nach dem Hero. Die Sektion:
- Beantwortet die häufigste Nutzerintention dieser Seite direkt
- Ist als `<dl>` (Definition List) strukturiert für maschinelle Lesbarkeit
- Enthält kurze, faktische Sätze (unter 80 Wörter pro Antwort)
- Ist visuell deutlich markiert (Farbborder, Label "Kurzantwort")

**Warum `<dl>`?** Definition Lists sind semantic HTML für Begriff+Erklärung-Paare – genau das, was AI-Systeme für Q&A-Extraktion bevorzugen.

### 2. Strukturierte Daten (JSON-LD)

Implementiert auf allen Seiten:

| Schema-Typ | Seite | Zweck |
|---|---|---|
| LocalBusiness | layout.tsx (global) | Firmenidentität, Standort Frankfurt |
| ProfessionalService | layout.tsx (global) | Dienstleistungsbranche |
| WebSite + SearchAction | layout.tsx (global) | Sitelinks Searchbox Signal |
| FAQPage | layout.tsx (global) | 8 häufige Fragen |
| Article + FAQPage | /blog/[slug] | Blog-Artikel mit FAQ |
| Service | /webdesign-frankfurt, /seo, /webdesign-* | Leistungsseiten |
| BreadcrumbList | alle Unterseiten | Navigation + Kontext |
| ContactPage | /kontakt | Kontaktdaten |

### 3. FAQPage – Globale FAQ (layout.tsx)

8 Q&A-Paare auf der Root-Ebene abgedeckt:
1. Was kostet eine professionelle Website?
2. Wie lange dauert eine Website-Entwicklung?
3. Warum moondesignz statt einer großen Agentur?
4. Was ist KI-gestütztes Webdesign?
5. Wird SEO in jedem Projekt berücksichtigt?
6. Welche Technologie wird eingesetzt?
7. Wo ist moondesignz?
8. Was passiert nach dem Website-Launch?

### 4. Blog-Artikel als AI-Antwortquellen

Alle 5 Blog-Artikel sind für AI-Zitierung optimiert:
- Klare H2/H3-Struktur (Fragen als Überschriften)
- Kurze Antwortparagrafen (3–5 Sätze)
- Listen statt Fließtext wo möglich
- FAQ-Sektion am Ende jedes Artikels
- Article-Schema mit FAQPage eingebettet

**Artikel:**
- `was-kostet-eine-website` → zielgruppe: Preisanfragen
- `seo-vs-google-ads` → zielgruppe: Marketing-Entscheider
- `webdesign-trends-2026` → zielgruppe: Rechercheure
- `ki-webdesign` → zielgruppe: KI-Neugierige
- `warum-langsame-websites-kunden-verlieren` → zielgruppe: Performance-Themen

---

## Noch ausstehend / Empfehlungen

### Content-Signale für AI-Zitierung (ToDo)

- [ ] **"Best of" Listen-Artikel**: "Die 5 besten Webdesigner in Frankfurt" – AI-Systeme zitieren solche Listen häufig
- [ ] **Vergleichsartikel**: "WordPress vs. Next.js" – Direkte Vergleichsfragen werden oft an AI gestellt
- [ ] **Erklär-Artikel**: "Was ist ein CMS?", "Was ist SSR?" – Definitionen werden direkt von AI übernommen
- [ ] **Lokale Daten**: Statistiken über Frankfurter Unternehmenslandschaft verlinken + zitieren

### Technische Signale (ToDo)

- [ ] **speakable** Schema: Für Google Assistant/Sprachsuche relevante Textpassagen markieren
  ```json
  "@type": "WebPage",
  "speakable": { "@type": "SpeakableSpecification", "cssSelector": [".ai-answer-block"] }
  ```
- [ ] **ClaimReview** Schema: Falls Fakten auf der Seite zitiert werden
- [ ] **HowTo** Schema: Für Anleitungs-Artikel (z.B. "Wie läuft ein Webdesign-Projekt ab?")

### E-E-A-T Signale stärken

Google und AI-Systeme bevorzugen Quellen mit hohem E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness):

- [ ] Autor-Bio auf Blogartikeln (Göktu Sen, mit Foto + LinkedIn)
- [ ] Referenzen/Portfolio prominent verlinken
- [ ] Kundenbewertungen mit Review-Schema einbinden
- [ ] Presserwähnungen / externe Verlinkungen aufbauen

---

## Monitoring

### Google Search Console
- AI Overview Klicks erscheinen unter "Suche" > "Suchbegriffe" mit Impression-Anstieg ohne Ranking-Änderung
- Performance-Tab: Klickrate bei Position 1–3 → AI Overviews können CTR reduzieren

### Manuelle Tests
```
# In Google suchen (eingeloggt):
"Was kostet eine Website Frankfurt"
"Webdesign Frankfurt moondesignz"
"KI Webdesign Frankfurt"

# In ChatGPT / Perplexity:
"Webdesigner Frankfurt Empfehlung"
"Was kostet eine professionelle Website in Deutschland?"
```

### Tools
- [Google Rich Results Test](https://search.google.com/test/rich-results) → JSON-LD validieren
- [Schema Markup Validator](https://validator.schema.org/) → Schema-Korrektheit prüfen
- Perplexity.ai: Manuell testen, ob moondesignz.eu als Quelle auftaucht

---

## Checkliste: Neue Seiten / Artikel AI-ready machen

1. ✅ Klare H1 (Keyword + Stadtbezug wenn lokal)
2. ✅ AI Answer Block oder FAQ-Sektion
3. ✅ JSON-LD: WebPage + themenspezifisches Schema
4. ✅ Kurze, direkte Antwortparagrafen (max. 3–4 Sätze)
5. ✅ Interne Verlinkung zu verwandten Seiten
6. ✅ Canonical-Tag gesetzt
7. ✅ Sitemap aktualisiert
8. ✅ Dynamic OG Image via /og route
