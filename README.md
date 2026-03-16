# Website Template – Next.js 15 + Tailwind CSS

> Konfigurierbares Website-Template für Freelancer-Kundenprojekte.
> Alle Inhalte werden über Config-Dateien gesteuert – kein Suchen-und-Ersetzen im Code nötig.

## 🚀 Quick Start

```bash
# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev

# Für Produktion bauen
npm run build
npm start
```

## 📁 Projektstruktur

```
src/
├── app/                          # Next.js App Router
│   ├── (marketing)/              # Marketing-Seiten
│   │   ├── leistungen/[slug]/    # Dynamische Leistungsseiten
│   │   ├── ueber-uns/            # Über-uns Seite
│   │   ├── team/                 # Team-Seite
│   │   ├── kontakt/              # Kontakt-Seite
│   │   ├── referenzen/           # Referenzen-Seite
│   │   └── blog/[slug]/          # Blog mit Detail-Seiten
│   ├── (legal)/                  # Rechtliche Seiten
│   │   ├── impressum/            # Impressum (aus Config)
│   │   ├── datenschutz/          # Datenschutz (aus Config)
│   │   └── agb/                  # AGB
│   ├── (funnel)/                 # Conversion-Funnel
│   │   └── beratung/             # Multi-Step Funnel
│   ├── layout.tsx                # Root Layout
│   ├── page.tsx                  # Homepage
│   ├── not-found.tsx             # 404-Seite
│   ├── sitemap.ts                # Dynamische Sitemap
│   └── robots.ts                 # robots.txt
├── components/
│   ├── layout/                   # Header, Footer, SectionWrapper
│   ├── sections/                 # Wiederverwendbare Sektionen
│   │   ├── hero.tsx              # Hero (2 Varianten: default, centered)
│   │   ├── stats.tsx             # Kennzahlen
│   │   ├── services-grid.tsx     # Leistungsübersicht
│   │   ├── features.tsx          # USP / Vorteile
│   │   ├── team-grid.tsx         # Team-Mitglieder
│   │   ├── testimonials.tsx      # Kundenbewertungen
│   │   ├── pricing-table.tsx     # Pakete / Preise
│   │   ├── process-steps.tsx     # Ablauf-Schritte
│   │   ├── faq.tsx               # FAQ-Akkordeon
│   │   ├── cta-banner.tsx        # Call-to-Action Banner
│   │   ├── blog-preview.tsx      # Blog-Vorschau
│   │   ├── gallery.tsx           # Bildergalerie
│   │   ├── logo-cloud.tsx        # Partner-Logos
│   │   └── contact-section.tsx   # Kontaktbereich + Formular
│   ├── forms/                    # Formulare
│   │   └── contact-form.tsx      # Kontaktformular mit Validierung
│   ├── gdpr/                     # DSGVO-Komponenten
│   │   └── cookie-consent.tsx    # Cookie-Banner (vanilla-cookieconsent)
│   └── seo/                      # SEO-Komponenten
│       └── structured-data.tsx   # JSON-LD Schema-Markup
├── config/                       # ⚙️ HIER ALLES ANPASSEN
│   ├── site.config.ts            # Firma, Kontakt, Social Media
│   ├── theme.config.ts           # Farben, Fonts, Design-Preset
│   ├── navigation.config.ts      # Navigation + CTA
│   ├── services.config.ts        # Leistungen
│   ├── team.config.ts            # Team-Mitglieder
│   ├── testimonials.config.ts    # Kundenstimmen
│   ├── seo.config.ts             # SEO-Defaults, Schema-Typ
│   ├── legal.config.ts           # Impressum + Datenschutz
│   ├── funnel.config.ts          # Conversion-Funnels
│   └── analytics.config.ts       # Tracking-IDs
├── lib/                          # Hilfsfunktionen
│   ├── utils.ts                  # cn() für Tailwind-Klassen
│   ├── seo.ts                    # generateSeoMetadata()
│   ├── fonts.ts                  # Self-hosted Fonts (DSGVO)
│   └── validation.ts             # Zod-Schemas für Formulare
├── actions/                      # Server Actions
│   └── contact.ts                # Kontaktformular-Verarbeitung
└── types/                        # TypeScript Types
    └── index.ts                  # Alle Config-Typen
```

## ⚙️ Konfiguration (Schritt für Schritt)

### 1. Site-Config (`src/config/site.config.ts`)
- Firmenname, Adresse, Telefon, E-Mail
- Social-Media-Links
- Öffnungszeiten

### 2. Theme-Config (`src/config/theme.config.ts`)
- Primär-/Sekundär-/Akzentfarben
- Font-Einstellungen
- Border-Radius

### 3. Navigation (`src/config/navigation.config.ts`)
- Hauptnavigation + Dropdown-Menüs
- Footer-Spalten
- CTA-Button Text + Link

### 4. Leistungen (`src/config/services.config.ts`)
- ID, Slug, Name, Beschreibung
- Icons (Lucide React)
- SEO-Titel und -Beschreibung pro Leistung
- Features-Liste

### 5. SEO (`src/config/seo.config.ts`)
- Title-Template
- Standard-Beschreibung
- Open-Graph Einstellungen
- Schema.org-Typ (LocalBusiness, LegalService, etc.)
- Lokale Keywords

### 6. Legal (`src/config/legal.config.ts`)
- Impressum-Daten (§5 TMG)
- Datenschutz-Angaben (Hosting, Analytics, E-Mail)

### 7. Funnel (`src/config/funnel.config.ts`)
- Multi-Step Formulare
- Exit-Intent Popup
- Floating CTA
- Danke-Seite

## 🎨 Design anpassen

### Farben ändern
In `src/app/globals.css` die CSS-Variablen anpassen:

```css
:root {
  --primary: #1a365d;       /* Hauptfarbe */
  --accent: #c6922a;        /* Akzentfarbe */
  --background: #ffffff;    /* Hintergrund */
  /* ... */
}
```

### Fonts ersetzen (DSGVO-konform)
1. `.woff2`-Dateien nach `/public/fonts/` kopieren
2. `src/lib/fonts.ts` anpassen
3. In `layout.tsx` die Google-Fonts durch selbst-gehostete ersetzen

## 📧 E-Mail-Versand (Resend)

1. Account bei [resend.com](https://resend.com) erstellen
2. API-Key in `.env.local` eintragen:
   ```
   RESEND_API_KEY=re_xxxxxxxx
   ```
3. In `src/actions/contact.ts` den TODO-Block auskommentieren

## 🍪 Cookie-Consent (DSGVO)

Das Template enthält einen vollständigen Cookie-Consent-Manager (vanilla-cookieconsent):
- 3 Kategorien: Notwendig, Analyse, Marketing
- Deutsche Texte
- Automatisches Cookie-Löschen bei Widerruf
- Opt-In für Analytics und Marketing

## 🔍 SEO

- Dynamische `sitemap.xml` (alle Seiten + Leistungen)
- `robots.txt` Konfiguration
- JSON-LD Schema.org Markup (LocalBusiness, FAQ, Breadcrumbs)
- Open Graph + Twitter Card Metadaten
- Canonical URLs
- Per-Seite überschreibbare Metadaten

## 🏗️ Neues Kundenprojekt starten

1. Template-Ordner kopieren
2. Alle `[PLATZHALTER]` in den Config-Dateien ersetzen
3. Farben in `globals.css` anpassen
4. Fonts austauschen
5. Bilder in `/public/images/` hinzufügen
6. `.env.local` mit echten API-Keys erstellen
7. `npm run build` – fertig!

## 📦 Tech-Stack

| Technologie | Version | Zweck |
|---|---|---|
| Next.js | 16 | Framework (App Router) |
| React | 19 | UI-Library |
| TypeScript | 5 | Type-Safety |
| Tailwind CSS | 3 | Styling |
| Framer Motion | 12 | Animationen |
| react-hook-form | 7 | Formulare |
| Zod | 3 | Validierung |
| Resend | - | E-Mail-Versand |
| vanilla-cookieconsent | 3 | DSGVO Cookie-Banner |
| Lucide React | - | Icons |
