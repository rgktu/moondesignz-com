# SEO Migration: moondesigns → moondesignz

## Hintergrund

| | Alt | Neu |
|---|---|---|
| Domain | moondesigns.onepage.me | moondesignz.eu |
| Plattform | OnePage.io | Next.js / Vercel |
| Schreibweise | moondesigns | moondesignz |

---

## Aufgaben außerhalb des Codes

### 1. OnePage.io Redirect
- [ ] Einloggen auf onepage.me/moondesigns
- [ ] In den Einstellungen prüfen, ob ein Custom-Redirect möglich ist
- [ ] Falls ja: 301-Redirect auf https://moondesignz.eu setzen
- [ ] Falls kein technischer Redirect möglich: Prominenten Link auf der alten Seite setzen → "Diese Website ist jetzt unter moondesignz.eu erreichbar"

### 2. Google Search Console
- [ ] Property für moondesignz.eu hinzufügen (Typ: Domain oder URL-Präfix)
- [ ] DNS-TXT-Verifizierung über Cloudflare / Hosting-Provider
- [ ] Sitemap einreichen: https://moondesignz.eu/sitemap.xml
- [ ] Indexierung wichtiger Seiten manuell beantragen (URL-Inspektion)
- [ ] Alte Property moondesigns.onepage.me prüfen – falls vorhanden: als "Eigentumsrechte ändern" hinterlegen

### 3. Cloudflare (falls genutzt)
- [ ] DNS korrekt auf Vercel zeigen (A-Record oder CNAME)
- [ ] HTTPS erzwingen (Strict)
- [ ] Cache-Regeln für /api/ deaktivieren (dynamische Routen)
- [ ] Weiterleitung www.moondesignz.eu → moondesignz.eu prüfen (301)

### 4. Google Business Profile
- [ ] Eintrag für moondesignz anlegen oder bestehenden aktualisieren
- [ ] Kategorie: "Webdesigner" oder "IT-Dienstleistung"
- [ ] Adresse: Lilo-Günzler-Straße 1, 60529 Frankfurt am Main
- [ ] Website: https://moondesignz.eu
- [ ] Öffnungszeiten, Telefon, E-Mail eintragen
- [ ] Beschreibung: "moondesignz – Webdesign Frankfurt. KI-gestützte Websites für lokale Unternehmen."
- [ ] Fotos hochladen (Logo, Cover)

### 5. Backlinks aktualisieren
- [ ] Bestehende Backlinks auf moondesigns.onepage.me identifizieren (z.B. via Ahrefs, Google Search Console)
- [ ] Backlink-Inhaber direkt anschreiben und auf neue Domain hinweisen
- [ ] Eigene Profile aktualisieren: LinkedIn, XING, Instagram, andere Social-Media

### 6. Branding-Konsistenz
- Primäre Schreibweise: **moondesignz** (mit z)
- Alte Schreibweise moondesigns nicht aktiv verwenden
- Falls nötig, einen kurzen Hinweis: "moondesignz ist die Weiterentwicklung von moondesigns."
