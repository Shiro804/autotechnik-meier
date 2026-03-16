# Dokumentation: Brückner Meisterbetrieb GmbH

Update: 2026-03-08 18:30

---

## Status

| Feld | Wert |
|---|---|
| Firma | Brückner Meisterbetrieb GmbH |
| Branche | SHK (Sanitär, Heizung, Klima) |
| Standort | Nürnberg, Bayern |
| Framework | Next.js 16.1.6 / React 19.2.3 |
| Package | `temp-projekt` v0.1.0 |
| Domain | brueckner-shk.de |
| Fortschritt | **42 / 42 Tasks erledigt** (100%) |
| Pipeline | completed (2026-03-08) |
| Production URL | https://brueckner-meisterbetrieb.vercel.app |

---

## Aktive Features

| Feature | Status | Bemerkung |
|---|---|---|
| cookieConsent | ✅ | Basis – immer aktiv |
| contactForm | ✅ | Basis – immer aktiv |
| faq | ✅ | Basis – immer aktiv |
| funnel | ✅ | Multi-Step Conversion |
| testimonials | ✅ | 4 Kundenbewertungen, 4.8/5 (280 Reviews) |
| team | ✅ | 3 Mitglieder + Azubi-Sektion |
| references | ✅ | 5 Projekte mit Vorher/Nachher-Slider |
| gallery | ✅ | Bildergalerie |
| googleMaps | ✅ | OpenStreetMap (DSGVO-konform) |
| seo | ✅ | Sitemap, Meta-Tags, OG/Twitter |
| structuredData | ✅ | JSON-LD HomeAndConstructionBusiness |
| blog | ❌ | Deaktiviert – Seiten vorhanden, nicht indexiert |
| pricing | ❌ | Deaktiviert – Komponente vorhanden |
| analytics | ❌ | Deaktiviert – erst nach GA4/Plausible-Einrichtung |
| newsletter | ❌ | Deaktiviert – nicht implementiert |
| portfolio | ❌ | Deaktiviert – `references: true` deckt dies ab |

---

## Seitenstruktur

| Route | Seite | Status |
|---|---|---|
| `/` | Startseite | ✅ |
| `/leistungen` | Leistungsübersicht | ✅ |
| `/leistungen/badsanierung` | Badsanierung Detail | ✅ |
| `/leistungen/heizung-waermepumpe` | Heizung & Wärmepumpe Detail | ✅ |
| `/leistungen/sanitaer` | Sanitär Detail | ✅ |
| `/leistungen/notdienst` | Notdienst Detail | ✅ |
| `/leistungen/[slug]` | Leistungsdetail (dynamisch) | 🔧 Fallback |
| `/badausstellung` | Badausstellung | ✅ |
| `/ueber-uns` | Über uns | ✅ |
| `/team` | Team | ✅ |
| `/referenzen` | Referenzen | ✅ |
| `/kontakt` | Kontakt | ✅ |
| `/konfigurator` | Badsanierungs-Konfigurator | ✅ |
| `/beratung` | Beratungs-Funnel | ✅ (nicht indexiert) |
| `/impressum` | Impressum | ✅ |
| `/datenschutz` | Datenschutz | ✅ |
| `/agb` | AGB | ⚠️ Anwalt-Review nötig |
| `/blog` | Blog-Übersicht | 🔧 Feature deaktiviert |
| `/blog/[slug]` | Blog-Artikel | 🔧 Feature deaktiviert |

---

## Config-Status

| Datei | Status | Bemerkung |
|---|---|---|
| `src/config/site.config.ts` | ✅ | Vollständig befüllt |
| `src/config/features.config.ts` | ✅ | Vollständig konfiguriert |
| `src/config/theme.config.ts` | ✅ | Navy/Orange/Beige-Palette |
| `src/config/services.config.ts` | ✅ | 4 Services (Badsanierung, Heizung, Sanitär, Notdienst) |
| `src/config/seo.config.ts` | ✅ | Finale SEO-Werte |
| `src/config/legal.config.ts` | ⚠️ | HRB-Nummer fehlt |
| `src/config/navigation.config.ts` | ✅ | Navigation komplett |
| `src/config/team.config.ts` | ✅ | 3 Mitglieder |
| `src/config/design.config.ts` | ✅ | Layout & Animationen |
| `src/config/funnel.config.ts` | ✅ | Finale Werte |
| `src/config/testimonials.config.ts` | ✅ | 4 Bewertungen |
| `src/types/index.ts` | ✅ | Erweitert (gallery, googleMaps, funFact, since, whatsapp) |

---

## Änderungsprotokoll

### TASK-001 – Types erweitern
- Geändert: `src/types/index.ts`, `src/config/features.config.ts`
- Was: `FeatureToggle` um `gallery` + `googleMaps` erweitert; `TeamMember` um `funFact?` + `since?`; `SiteConfig.social` um `whatsapp?`. Drei pre-existing Build-Fehler behoben (LucideIcons-Cast, Zod 4 `errorMap`-API).

### TASK-002 – site.config.ts befüllen
- Geändert: `src/config/site.config.ts`
- Was: Alle Platzhalter ersetzt mit Firmendaten (Brückner Meisterbetrieb GmbH, Nürnberg), Kontakt, Öffnungszeiten und Social-Links (Instagram, Facebook, WhatsApp).

### TASK-003 – theme.config.ts anpassen
- Geändert: `src/config/theme.config.ts`
- Was: Farben auf Brückner-Farbpalette gesetzt (Navy `#1C2B39`, Orange `#E8762B`, Warm-Beige `#F4F1ED`); `designPreset` bleibt `'corporate'`.

### TASK-004 – features.config.ts aktualisieren
- Geändert: `src/config/features.config.ts`
- Was: Feature-Werte angepasst: `references`, `seo`, `structuredData`, `gallery`, `googleMaps` auf `true` gesetzt.

### TASK-005 – services.config.ts befüllen
- Geändert: `src/config/services.config.ts`
- Was: `services`-Array komplett ersetzt mit 4 realen Services: Badsanierung & Badneubau, Heizung & Wärmepumpe, Sanitär & Installation, 24h Notdienst.

### TASK-006 – team.config.ts befüllen
- Geändert: `src/config/team.config.ts`
- Was: `members`-Array ersetzt mit 3 realen Mitgliedern (Thomas Brückner – Geschäftsführer, Michael Brückner – Technischer Leiter, Sandra Wiegand – Büroleitung); `showEmail`/`showPhone` auf `false`.

### TASK-007 – testimonials.config.ts befüllen
- Geändert: `src/config/testimonials.config.ts`
- Was: `testimonials`-Array ersetzt mit 4 Bewertungen (Familie Eckstein, Gerhard K., Petra & Jörg S., Hausverwaltung Riedel); `averageRating: 4.8`, `totalReviews: 280`, `googleReviewsUrl` gesetzt.

### TASK-008 – seo.config.ts befüllen
- Geändert: `src/config/seo.config.ts`
- Was: `defaultTitle`, `description`, `openGraph.images[0].alt` auf finale Brückner-Texte gesetzt; `localKeywords` auf 8 lokale SHK-Keywords erweitert.

### TASK-009 – legal.config.ts befüllen
- Geändert: `src/config/legal.config.ts`
- Was: `impressum.responsible` auf `Thomas Brückner` gesetzt, `taxId` auf `DE245678912`, `registerNumber` als `[HRB-NUMMER]`-Platzhalter, `profession` auf `Installateur und Heizungsbaumeister`, `supervisoryAuthority` auf `Handwerkskammer Mittelfranken`; `hostingProvider` auf `Vercel Inc.`, `emailProvider` auf `Resend (resend.com)`.

### TASK-010 – navigation.config.ts anpassen
- Geändert: `src/config/navigation.config.ts`
- Was: `mainNav` neu geordnet (Badausstellung + Referenzen ergänzt, Blog entfernt); Footer-Spalten mit abwechslungsreichen Ankertexten; `ctaButton.label` auf `'Kostenlose Beratung'`.

### TASK-011 – design.config.ts anpassen
- Geändert: `src/config/design.config.ts`
- Was: `header.logoType` -> `'image'`, `hero.variant` -> `'centered'`, `sections.servicesColumns` -> `4`, `sections.cardStyle` -> `'shadow'`.

### TASK-012 – funnel.config.ts anpassen
- Geändert: `src/config/funnel.config.ts`
- Was: `title`/`subtitle` aktualisiert; Step-1-Labels gekürzt; `floatingCta.label` -> `'Kostenlose Beratung'`, `stickyHeaderCta.label` -> `'Beratung anfragen'`.

### TASK-013 – globals.css CSS-Variablen aktualisieren
- Geändert: `src/app/globals.css`
- Was: `:root`-Block auf Brückner-Farbpalette aktualisiert (Navy `#1C2B39`, Orange `#E8762B`, Warm-Beige `#F4F1ED`).

### TASK-014 – layout.tsx Fonts ändern
- Geändert: `src/app/layout.tsx`, `src/lib/seo.ts`
- Was: `Playfair_Display` durch `Outfit` (Gewichte 400/500/600/700) ersetzt; `icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' }` in `generateSeoMetadata()` ergänzt.

### TASK-015 – Notdienst-Banner erstellen (Sonderwunsch 1)
- Geändert: `src/components/layout/emergency-banner.tsx` (neu), `src/app/layout.tsx`
- Was: Client-Komponente `EmergencyBanner` erstellt – Desktop: oranges Banner oben (40px) mit Phone-Icon und Telefon-Link; Mobile: `fixed bottom-0 z-50`-Sticky-Bar mit pulsierendem Phone-Icon. In `layout.tsx` vor dem Header eingebunden.

### TASK-016 – Banner in layout.tsx integrieren
- Geändert: `src/app/layout.tsx` (bereits durch TASK-015 erledigt)
- Was: `EmergencyBanner` war bereits importiert und als erstes Kind in `<body>` vor `<Header />` gerendert.

### TASK-017 – Header-Komponente anpassen
- Geändert: `src/components/layout/header.tsx`
- Was: Logo-Fallback auf "BRÜCKNER / Meisterbetrieb"; CTA-Button auf `bg-accent`-Stil; Desktop-Dropdown für Leistungen (hover-basiert); Mobile-Dropdown; Telefon im Mobile-Menü ergänzt.

### TASK-018 – Footer-Komponente anpassen
- Geändert: `src/components/layout/footer.tsx`
- Was: Logo-Bereich auf "BRÜCKNER MEISTERBETRIEB / Ihr SHK-Meisterbetrieb in Nürnberg seit 1987" umgestellt; Kontaktdaten mit klickbaren Links; Social-Icons (Instagram, Facebook); Copyright-Zeile 2026.

### TASK-019 – Meisterbetrieb-Vertrauensleiste erstellen (Sonderwunsch 5)
- Geändert: `src/components/sections/trust-badges.tsx` (neu)
- Was: Server Component `TrustBadges` mit 6 Vertrauens-Badges (Icon + Text) auf `bg-secondary`-Hintergrund; Grid `cols-2 / md:cols-3 / lg:cols-6`; Icons in `text-accent` Orange.

### TASK-020 – FAQ-Section mit Kundenfragen befüllen
- Geändert: `src/components/sections/faq.tsx`
- Was: `defaultItems` auf 7 reale SHK-Kundenfragen ersetzt; Plus/Minus-Icon (`text-accent`); offenes Element erhält `border-l-4 border-l-accent`.

### TASK-021 – Hero-Section konfigurieren
- Geändert: `src/components/sections/hero.tsx`, `src/app/page.tsx`
- Was: Centered-Variant überarbeitet: h1 `Ihr SHK-Meisterbetrieb in Nürnberg`, zwei CTA-Buttons (primär `bg-accent`, sekundär `border-2 border-primary`).

### TASK-022 – Homepage page.tsx zusammenstellen
- Geändert: `src/app/page.tsx`
- Was: `TrustBadges` nach Hero eingefügt; `BlogPreview`-Block entfernt; `export const metadata` mit OG und Twitter ergänzt. Section-Reihenfolge: Hero -> TrustBadges -> Stats -> ServicesGrid -> Testimonials -> CtaBanner -> Faq -> ContactSection.

### TASK-023 – Leistungen-Übersichtsseite
- Geändert: `src/app/(marketing)/leistungen/page.tsx`
- Was: h1 `Unsere Leistungen`; Grid 1->2 Spalten; Karten mit Features-Liste und CheckCircle-Icons; CTA als `text-accent`-Link.

### TASK-024 – Badsanierung-Detailseite
- Geändert: `src/app/(marketing)/leistungen/badsanierung/page.tsx` (neu)
- Was: Statische Detailseite mit 1139 Wörtern, 8 Abschnitte (h2), interne Links zu `/badausstellung`, `/kontakt`, `/leistungen/sanitaer`; externe Links zu HWK Mittelfranken und KfW. CTA-Box mit Konfigurator-Button.

### TASK-025 – Heizung & Wärmepumpe Detailseite
- Geändert: `src/app/(marketing)/leistungen/heizung-waermepumpe/page.tsx` (neu)
- Was: Statische Detailseite mit 800+ Wörtern, 8 Abschnitte, BAFA/KfW-Förderung 2026; externe Links zu BAFA und Verbraucherzentrale. Platzhalter für Energieberatungs-Rechner (TASK-034).

### TASK-026 – Sanitär-Detailseite
- Geändert: `src/app/(marketing)/leistungen/sanitaer/page.tsx` (neu)
- Was: Statische Detailseite mit 800+ Wörtern, 8 Abschnitte, externe Links zu DVGW und N-ERGIE Wasserqualität.

### TASK-027 – Notdienst-Detailseite
- Geändert: `src/app/(marketing)/leistungen/notdienst/page.tsx` (neu)
- Was: Statische Detailseite mit 800+ Wörtern; große orangefarbene Notfall-Box oben; Sicherheitshinweise zu Gasgeruch; externe Links zu SWM und Fachverband SHK Bayern.

### TASK-028 – Badausstellung-Seite (Sonderwunsch – neue Seite)
- Geändert: `src/app/(marketing)/badausstellung/page.tsx` (neu)
- Was: Neue Seite für die Badausstellung: Was Sie erwartet (4 Karten), 3D-Badplanung, Öffnungszeiten, Anfahrt. 3 Bildplatzhalter für Ausstellungsfotos. CTA: Termin vereinbaren -> `/kontakt`.

### TASK-029 – Über-uns-Seite
- Geändert: `src/app/(marketing)/ueber-uns/page.tsx`
- Was: ~500 Wörter, 4 Abschnitte: Geschichte (Gründung 1987), Werte, Was uns auszeichnet (6 Karten), Einzugsgebiet. Interne Links zu `/team`, `/referenzen`, `/badausstellung`.

### TASK-030 – Team-Seite mit Werkstatt-Charme (Sonderwunsch 6)
- Geändert: `src/app/(marketing)/team/page.tsx` (komplett neu), `src/app/(marketing)/team/layout.tsx` (neu)
- Was: Team-Seite als Client Component; Mitglieder-Karten mit Fun-Fact-Box (`bg-secondary`); Azubi-Sektion mit Vorteilen-Liste und mailto-CTA. Metadata in separatem `layout.tsx`.

### TASK-031 – Referenzen-Seite mit Vorher/Nachher-Slider (Sonderwunsch 3)
- Geändert: `src/components/shared/before-after-slider.tsx` (neu), `src/app/(marketing)/referenzen/page.tsx`
- Was: `BeforeAfterSlider` Client Component (clip-path, Keyboard-Support, ARIA-Slider). 5 Projektkarten mit Slider und Projekt-Details. 10 Unsplash-Stockfotos unter `/public/images/referenzen/`.

### TASK-032 – Kontakt-Seite
- Geändert: `src/app/(marketing)/kontakt/page.tsx`, `src/components/forms/contact-form.tsx`
- Was: Zwei-Spalten-Layout; Betreff-Feld als Select; Kontaktdaten mit Icons; Karten-Platzhalter für TASK-035.

### TASK-033 – Badsanierungs-Konfigurator (Sonderwunsch 2)
- Geändert: `src/components/funnel/bath-configurator.tsx` (neu), `src/app/(funnel)/konfigurator/page.tsx` (neu)
- Was: 5-stufiger visueller Wizard (Raumgröße, Stil, Ausstattung, Zusammenfassung, Kontaktformular). Preiskalkulation: Basis 1.500 EUR/m2 + Extras. AnimatePresence-Transitions. 4 Stilfotos nach `/public/images/konfigurator/`.

### TASK-034 – Energieberatungs-Rechner (Sonderwunsch 4)
- Geändert: `src/components/sections/energy-calculator.tsx` (neu), `src/app/(marketing)/leistungen/heizung-waermepumpe/page.tsx`
- Was: Client Component mit Wohnfläche/Baujahr/Heizungstyp-Eingaben; 3 Ergebnis-Karten (Einsparung, Förderung bis 15.000 EUR, Amortisation). In Heizungsseite integriert.

### TASK-035 – Einsatzgebiet-Karte (Sonderwunsch 7)
- Geändert: `src/components/sections/service-area-map.tsx` (neu), `src/app/(marketing)/kontakt/page.tsx`
- Was: DSGVO-konforme OpenStreetMap-Karte mit Consent-Layer. Platzhalter bis Nutzer zustimmt; OSM-iframe lädt Nürnberg-Karte (Äußere Sulzbacher Str. 29). Overlay mit Einsatzgebiet-Städten.

### TASK-036 – Impressum-Seite
- Geändert: `src/app/(legal)/impressum/page.tsx`
- Was: Firmenname, Adresse, Tel/E-Mail als klickbare Links, Berufsbezeichnung, OS-Plattform-Link. Title via `generateSeoMetadata`.

### TASK-037 – Datenschutz-Seite
- Geändert: `src/app/(legal)/datenschutz/page.tsx`
- Was: Vollständige DSGVO-konforme Datenschutzerklärung mit 10 h2-Abschnitten (Verantwortlicher, Rechte Art. 15-21, Datenerfassung, Kontaktformular Art. 6 lit. b, Cookie-Consent, Hosting Vercel, E-Mail Resend, OpenStreetMap, SSL, Änderungsvorbehalt). `noIndex: true`.

### TASK-038 – Sitemap und Robots.ts aktualisieren
- Geändert: `src/app/sitemap.ts`, `src/app/robots.ts`
- Was: Sitemap auf 14 statische Seiten mit korrekten `priority`-Werten (Homepage 1.0, Leistungen 0.9, Marketing 0.7, Legal 0.3). `/beratung` und `/api/` in robots.ts disallowed.

### TASK-039 – Structured Data und SEO-Metadaten
- Geändert: `src/components/seo/structured-data.tsx`
- Was: `HomeAndConstructionBusiness`-Schema mit vollständigen Daten (address, geo, openingHours, areaServed, aggregateRating 4.8/280, sameAs Instagram+Facebook).

### TASK-040 – 404-Seite anpassen
- Geändert: `src/app/not-found.tsx`
- Was: h1 `Seite nicht gefunden`; 4 Links (Startseite, Leistungen, Kontakt, Notdienst tel:); "404" als dekorativer Hintergrundtext in `text-accent/30`.

### TASK-041 – Platzhalter-Review (Finalisierung)
- Gescannte Dateien: gesamte `src/` – Vollscan mit 15+ Suchmustern
- Ergebnis: **0 neue Platzhalter gefunden** – Codebase ist produktionsbereit
- Einziger verbleibender Platzhalter: `legal.config.ts:11 -> registerNumber` (HRB-Nummer – Kundendaten erforderlich)
- `npm run build` fehlerfrei | `npm run lint` fehlerfrei

### TASK-042 – DOCS.md finalisieren
- Geändert: `DOCS.md`
- Was: Vollständige Finalisierung der Projektdokumentation. Alle 42 Tasks dokumentiert.

### 2026-03-08 – DOCS.md-Update (Post-Completion)
- DOCS.md auf neues Format umgestellt (Feature-Tabelle, Seitenstruktur, Config-Status, Platzhalter-Tracking)
- Pipeline-Status und Production URL ergänzt
- Keine Code-Änderungen

---

## Abweichungen vom Template

| Abweichung | Beschreibung |
|---|---|
| Statische Leistungsseiten | Statt dynamischem `/leistungen/[slug]` wurden 4 statische Seiten erstellt. Der dynamische Fallback bleibt erhalten. |
| Neue Seite `/badausstellung` | Eigene Marketingseite für die physische Badausstellung in Nürnberg. |
| Neue Seite `/konfigurator` | Interaktiver 5-stufiger Badsanierungs-Konfigurator unter `(funnel)/konfigurator`. |
| `EmergencyBanner` | Desktop-Banner oben + Mobile-Sticky-Bar unten mit Notdienst-Rufnummer. |
| `TrustBadges` | 6 Vertrauensbadges als orangefarbene Icon-Leiste. |
| `BeforeAfterSlider` | Interaktiver Vorher/Nachher-Schieberegler mit ARIA-Support. |
| `BathConfigurator` | Mehrstufiger visueller Wizard mit Preiskalkulation. |
| `EnergyCalculator` | Energieberatungs-Rechner für Heizungsmodernisierung. |
| `ServiceAreaMap` | DSGVO-konforme OpenStreetMap mit Consent-Layer. |
| Team-Seite als Client Component | Hover-Interaktionen erfordern `'use client'`; Metadata in separatem `layout.tsx`. |
| `/beratung` nicht indexiert | Funnel-Seite via `robots.ts: Disallow: /beratung` ausgeschlossen. |

---

## Offene Fragen

| Thema | Details | Priorität |
|---|---|---|
| HRB-Nummer | Handelsregisternummer beim Amtsgericht Nürnberg nachschlagen | **Hoch** (Go-Live-Blocker) |
| AGB-Review | AGB-Text ist Musterdokument – vor Go-Live von Rechtsanwalt prüfen | **Hoch** (rechtlich) |
| Resend API-Key | `RESEND_API_KEY` in `.env.local` eintragen, Domain verifizieren | **Hoch** (E-Mail) |
| Teamfotos | Unsplash-Platzhalter durch echte Porträtfotos ersetzen | Mittel |
| Badausstellungs-Fotos | Unsplash-Platzhalter durch echte Showroom-Fotos ersetzen | Mittel |
| Referenz-Fotos | Unsplash-Platzhalter durch echte Projektfotos ersetzen | Mittel |
| Logo-SVG | Aktuell Text-Fallback "BRÜCKNER / Meisterbetrieb" | Mittel |
| OG-Image | `public/images/og-image.jpg` fehlt | Mittel |
| Google Business | `googleBusiness: ''` in site.config.ts – Link nachliefern | Niedrig |
| Google Reviews URL | `https://g.page/brueckner-shk` – URL verifizieren | Niedrig |
| Package-Name | `name: 'temp-projekt'` -> ggf. `brueckner-meisterbetrieb` | Niedrig |

---

## Verbleibende Platzhalter

| Datei | Zeile | Platzhalter | Aktion |
|---|---|---|---|
| `src/config/legal.config.ts` | 11 | `[HRB-NUMMER – bitte beim Amtsgericht Nürnberg nachschlagen]` | Kunde muss HRB-Nummer liefern |

---

## Phasen-Übersicht

| Phase | Titel | Tasks | Status |
|---|---|---|---|
| Phase 1 | Config & Foundation | 12/12 | ✅ |
| Phase 2 | Theme & Styling | 2/2 | ✅ |
| Phase 3 | Layout-Komponenten | 4/4 | ✅ |
| Phase 4 | Homepage Sections & Assembly | 4/4 | ✅ |
| Phase 5 | Leistungsseiten | 5/5 | ✅ |
| Phase 6 | Weitere Seiten | 5/5 | ✅ |
| Phase 7 | Interaktive Features / Sonderwünsche | 3/3 | ✅ |
| Phase 8 | SEO, Legal & DSGVO | 4/4 | ✅ |
| Phase 9 | Finalisierung | 3/3 | ✅ |
