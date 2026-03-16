# 📖 Template-Dokumentation – Vollständiges Handbuch

> Diese Dokumentation beschreibt jede Datei, jede Konfiguration und jeden Platzhalter des Next.js Website-Templates.
> Ziel: Du kannst eine komplett neue Kundenwebsite erstellen, indem du **nur** Config-Dateien und Platzhalter anpasst.

---

## Inhaltsverzeichnis

1. [Überblick & Philosophie](#1-überblick--philosophie)
2. [Projektstruktur im Detail](#2-projektstruktur-im-detail)
3. [Platzhalter-Konvention](#3-platzhalter-konvention)
4. [Schritt-für-Schritt: Neues Kundenprojekt](#4-schritt-für-schritt-neues-kundenprojekt)
5. [Config-Dateien: Jede Datei im Detail](#5-config-dateien-jede-datei-im-detail)
6. [Design & Theming anpassen](#6-design--theming-anpassen)
7. [Seiten & Sections](#7-seiten--sections)
8. [Formulare & Server Actions](#8-formulare--server-actions)
9. [SEO-System](#9-seo-system)
10. [DSGVO-Konformität](#10-dsgvo-konformität)
11. [Bilder & Assets](#11-bilder--assets)
12. [Deployment](#12-deployment)
13. [Fehlerbehandlung & Troubleshooting](#13-fehlerbehandlung--troubleshooting)
14. [**Feature-Toggles & Pakete**](#14-feature-toggles--pakete)
15. [**Design-Individualisierung für Kunden**](#15-design-individualisierung-für-kunden)
16. [**Architektur-Leitfaden: Warum alles so gebaut ist**](#16-architektur-leitfaden)

---

## 1. Überblick & Philosophie

### Kernidee

Das Template ist **konfigurationsgetrieben**: Alle kundenspezifischen Inhalte befinden sich in `src/config/`-Dateien. Der Code in `src/components/` und `src/app/` liest aus diesen Configs und rendert die Daten. **Kein Suchen-und-Ersetzen im Komponentencode nötig.**

### Design-Prinzipien

| Prinzip | Umsetzung |
|---------|-----------|
| **Zentralisierung** | Alle Texte/Inhalte in `src/config/*.config.ts` |
| **Typ-Sicherheit** | Jede Config hat ein TypeScript-Interface in `src/types/index.ts` |
| **Platzhalter** | Alle kundenspezifischen Texte sind in `[ECKIGE KLAMMERN]` markiert |
| **Modularität** | Sections sind eigenständige Komponenten, die per Import zusammengestellt werden |
| **DSGVO-First** | Self-hosted Fonts, Cookie-Consent, Formular-Consent eingebaut |

### Datenfluss

```
Config-Dateien (src/config/)
    ↓ importiert von
Seiten (src/app/)
    ↓ übergeben Props an
Section-Komponenten (src/components/sections/)
    ↓ verwenden
Design-Tokens (src/app/globals.css → CSS-Variablen)
    ↓ gemappt auf
Tailwind-Utilities (tailwind.config.ts)
```

---

## 2. Projektstruktur im Detail

```
temp-projekt/
├── public/                            # Statische Dateien
│   ├── fonts/                         # Self-hosted .woff2 Fonts (DSGVO!)
│   │   ├── heading-regular.woff2      # Überschriften-Font Regular
│   │   ├── heading-bold.woff2         # Überschriften-Font Bold
│   │   ├── body-regular.woff2         # Fließtext-Font Regular
│   │   ├── body-medium.woff2          # Fließtext-Font Medium
│   │   └── body-bold.woff2            # Fließtext-Font Bold
│   └── images/                        # Kundenbilder
│       ├── og-image.jpg               # Open Graph Bild (1200×630px)
│       ├── team/                      # Team-Fotos
│       │   ├── person-1.jpg
│       │   └── person-2.jpg
│       └── ...
│
├── src/
│   ├── actions/                       # Server Actions (Backend-Logik)
│   │   └── contact.ts                 # Kontaktformular-Verarbeitung
│   │
│   ├── app/                           # Next.js App Router (Seiten)
│   │   ├── (marketing)/               # Route-Gruppe: Marketing-Seiten
│   │   │   ├── leistungen/
│   │   │   │   ├── page.tsx           # /leistungen – Übersicht
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx       # /leistungen/[slug] – Detailseite
│   │   │   ├── ueber-uns/page.tsx     # /ueber-uns
│   │   │   ├── team/page.tsx          # /team
│   │   │   ├── kontakt/page.tsx       # /kontakt
│   │   │   ├── referenzen/page.tsx    # /referenzen
│   │   │   └── blog/
│   │   │       ├── page.tsx           # /blog – Übersicht
│   │   │       └── [slug]/page.tsx    # /blog/[slug] – Artikel
│   │   ├── (legal)/                   # Route-Gruppe: Rechtliche Seiten
│   │   │   ├── impressum/page.tsx     # /impressum
│   │   │   ├── datenschutz/page.tsx   # /datenschutz
│   │   │   └── agb/page.tsx           # /agb
│   │   ├── (funnel)/                  # Route-Gruppe: Conversion-Funnels
│   │   │   └── beratung/page.tsx      # /beratung – Multi-Step Funnel
│   │   ├── layout.tsx                 # Root Layout (Header, Footer, Fonts)
│   │   ├── page.tsx                   # / – Homepage
│   │   ├── not-found.tsx              # 404
│   │   ├── globals.css                # CSS-Variablen (Design-Tokens)
│   │   ├── sitemap.ts                 # /sitemap.xml
│   │   └── robots.ts                  # /robots.txt
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx             # Sticky Header mit Navigation
│   │   │   ├── footer.tsx             # Footer mit Spalten
│   │   │   └── section-wrapper.tsx    # Einheitliches Section-Padding
│   │   ├── sections/                  # 14 wiederverwendbare Sections
│   │   │   ├── hero.tsx               # Hero-Banner (2 Varianten)
│   │   │   ├── stats.tsx              # Kennzahlen
│   │   │   ├── services-grid.tsx      # Leistungs-Grid
│   │   │   ├── features.tsx           # USP / Vorteile
│   │   │   ├── team-grid.tsx          # Team-Karten
│   │   │   ├── testimonials.tsx       # Kundenstimmen
│   │   │   ├── pricing-table.tsx      # Preis-Tabelle
│   │   │   ├── process-steps.tsx      # Ablauf-Schritte
│   │   │   ├── faq.tsx                # FAQ-Akkordeon
│   │   │   ├── cta-banner.tsx         # Call-to-Action
│   │   │   ├── blog-preview.tsx       # Blog-Vorschau
│   │   │   ├── gallery.tsx            # Bildergalerie
│   │   │   ├── logo-cloud.tsx         # Partner-Logos
│   │   │   └── contact-section.tsx    # Kontaktbereich + Formular
│   │   ├── forms/
│   │   │   └── contact-form.tsx       # Kontaktformular (Zod-Validiert)
│   │   ├── gdpr/
│   │   │   └── cookie-consent.tsx     # Cookie-Banner (DSGVO)
│   │   └── seo/
│   │       └── structured-data.tsx    # JSON-LD Schema.org
│   │
│   ├── config/                        # ⚙️ ALLE INHALTE HIER
│   │   ├── index.ts                   # Barrel-Export
│   │   ├── site.config.ts             # Firmendaten
│   │   ├── theme.config.ts            # Farben & Design
│   │   ├── navigation.config.ts       # Navigation
│   │   ├── services.config.ts         # Leistungen
│   │   ├── team.config.ts             # Team
│   │   ├── testimonials.config.ts     # Bewertungen
│   │   ├── seo.config.ts              # SEO-Einstellungen
│   │   ├── legal.config.ts            # Impressum & Datenschutz
│   │   ├── funnel.config.ts           # Conversion-Funnels
│   │   └── analytics.config.ts        # Tracking-IDs
│   │
│   ├── lib/                           # Hilfsfunktionen
│   │   ├── utils.ts                   # cn() für Tailwind-Klassen
│   │   ├── seo.ts                     # generateSeoMetadata()
│   │   ├── fonts.ts                   # Font-Konfiguration (Self-Hosted)
│   │   └── validation.ts             # Zod-Schemas (Formulare)
│   │
│   └── types/
│       └── index.ts                   # Alle TypeScript-Interfaces
│
├── .env.example                       # Umgebungsvariablen-Vorlage
├── .prettierrc                        # Code-Formatierung
├── tailwind.config.ts                 # Tailwind CSS Konfiguration
├── postcss.config.mjs                 # PostCSS Plugins
├── tsconfig.json                      # TypeScript Einstellungen
└── next.config.ts                     # Next.js Konfiguration
```

### Warum Route-Gruppen `(marketing)`, `(legal)`, `(funnel)`?

Next.js Route-Gruppen (mit Klammern) sortieren Seiten logisch, ohne die URL zu beeinflussen:
- `(marketing)/leistungen/page.tsx` → URL: `/leistungen` (NICHT `/marketing/leistungen`)
- `(legal)/impressum/page.tsx` → URL: `/impressum`
- `(funnel)/beratung/page.tsx` → URL: `/beratung`

---

## 3. Platzhalter-Konvention

### Wie Platzhalter definiert sind

Es gibt **drei Arten** von Platzhaltern:

#### 1. Config-Platzhalter (in `src/config/*.config.ts`)
Stehen in **eckigen Klammern** und beschreiben, was eingesetzt werden soll:

```typescript
// Einfacher Wert
name: '[FIRMENNAME]'

// Mit Hinweis
description: '[KURZE BESCHREIBUNG DES UNTERNEHMENS – 1-2 Sätze für SEO und Meta-Description]'

// Formatvorgabe
phone: '+49 XXX XXXXXXX'
email: 'info@[domain].de'
```

#### 2. Section-Platzhalter (in `src/components/sections/*.tsx`)
Stehen als **Default-Props** in den Komponenten:

```typescript
// In der Komponente:
export function ServicesGrid({
  title = '[ÜBERSCHRIFT – z.B. Unsere Leistungen]',  // ← Standard-Platzhalter
  subtitle = '[PLATZHALTER: Kurze Beschreibung]',
}: ServicesGridProps) { ... }
```

Diese werden **automatisch** gerendert, können aber per Prop überschrieben werden:
```tsx
// In der Seite – Standard-Platzhalter wird angezeigt:
<ServicesGrid />

// Oder mit eigenem Text:
<ServicesGrid title="Unsere Leistungen" subtitle="Was wir für Sie tun können" />
```

#### 3. Leere Platzhalter (für optionale Felder)
Leere Strings signalisieren: "Falls vorhanden, hier eintragen":

```typescript
social: {
    linkedin: '',    // ← Leer = nicht angezeigt
    instagram: '',
    facebook: '',
}
```

### Platzhalter-Namenskonvention

| Muster | Bedeutung | Beispiel |
|--------|-----------|---------|
| `[GROSSBUCHSTABEN]` | Pflichtfeld, muss ersetzt werden | `[FIRMENNAME]` |
| `[Text – z.B. Beispiel]` | Pflichtfeld mit Beispiel | `[CTA – z.B. Jetzt beraten lassen]` |
| `[PLATZHALTER: Beschreibung]` | Pflichtfeld mit langer Erklärung | `[PLATZHALTER: 2-3 Sätze über...]` |
| `''` (leerer String) | Optionales Feld | `linkedin: ''` |
| `+49 XXX XXXXXXX` | Formatvorgabe | Telefonnummer |

### Wo befinden sich alle Platzhalter?

| Datei | Anzahl Platzhalter | Typ |
|-------|-------------------|-----|
| `site.config.ts` | 15 | Firmendaten |
| `theme.config.ts` | 0 (Hex-Werte) | Farben |
| `navigation.config.ts` | 6 | Labels & Hrefs |
| `services.config.ts` | 18 | Leistungstexte |
| `team.config.ts` | 10 | Personendaten |
| `testimonials.config.ts` | 9 | Kundenreviews |
| `seo.config.ts` | 8 | SEO-Texte |
| `legal.config.ts` | 12 | Rechtliche Texte |
| `funnel.config.ts` | 10 | Funnel-Texte |
| `analytics.config.ts` | 0 (leere Strings) | Tracking-IDs |
| `globals.css` | 0 (Hex-Werte) | CSS-Farben |
| Section-Komponenten | Default-Props | Überschriften |

### Schnell alle Platzhalter finden

```bash
# Alle [PLATZHALTER] in Config-Dateien finden:
grep -rn "\[.*\]" src/config/ --include="*.ts"

# Alle [ÜBERSCHRIFT] in Sections finden:
grep -rn "\[ÜBERSCHRIFT" src/components/sections/

# Alle leeren Strings (optionale Felder):
grep -rn "''" src/config/
```

---

## 4. Schritt-für-Schritt: Neues Kundenprojekt

### Phase 1: Projekt kopieren (5 Min.)

```bash
# Template-Ordner kopieren und umbenennen
cp -r temp-projekt/ max-mustermann-zahnarzt/

cd max-mustermann-zahnarzt/

# Dependencies installieren
npm install

# .env.local erstellen aus Vorlage
cp .env.example .env.local
```

### Phase 2: Firmendaten eintragen (10 Min.)

**Datei: `src/config/site.config.ts`**

```typescript
export const siteConfig: SiteConfig = {
    company: {
        name: 'Dr. Max Mustermann',                    // ← [FIRMENNAME]
        legalName: 'Dr. Max Mustermann, Zahnarztpraxis', // ← [FIRMENNAME Rechtsform]
        tagline: 'Ihr Zahnarzt in Berlin – Qualität, die man sieht', // ← [SLOGAN]
        description: 'Moderne Zahnmedizin in Berlin-Mitte. Wir bieten Implantologie, Ästhetische Zahnheilkunde und Prophylaxe.', // ← [BESCHREIBUNG]
        foundedYear: 2015,
        employeeCount: 8,
    },
    contact: {
        phone: '+49 30 1234567',       // ← Echte Nummer
        email: 'info@zahnarzt-mustermann.de',
        address: {
            street: 'Friedrichstraße 123',
            zip: '10117',
            city: 'Berlin',
            state: 'Berlin',
            country: 'DE',
        },
    },
    // ... Öffnungszeiten und Social Media
}
```

### Phase 3: Design anpassen (10 Min.)

**Datei: `src/app/globals.css`**

```css
:root {
    --primary: #2563eb;          /* Blau statt Navy */
    --primary-dark: #1d4ed8;
    --accent: #16a34a;           /* Grün als Akzent */
    --background: #ffffff;
    --foreground: #1e293b;
    /* ... restliche Variablen */
}
```

**Datei: `src/config/theme.config.ts`**

```typescript
export const themeConfig: ThemeConfig = {
    colors: {
        primary: '#2563eb',      // ← Gleiche Farbe wie in globals.css
        accent: '#16a34a',
        // ...
    },
    designPreset: 'modern',      // ← oder 'corporate', 'medical', 'creative'
}
```

> ⚠️ **Wichtig:** Die Farben müssen in **beiden** Dateien identisch sein. `globals.css` steuert das tatsächliche Rendering, `theme.config.ts` dient der programmatischen Referenz.

### Phase 4: Leistungen definieren (15 Min.)

**Datei: `src/config/services.config.ts`**

```typescript
services: [
    {
        id: 'implantologie',
        slug: 'implantologie',        // ← URL: /leistungen/implantologie
        name: 'Implantologie',
        shortDescription: 'Fester Zahnersatz, der sich anfühlt wie Ihre eigenen Zähne.',
        description: 'Wir setzen modernste Implantate...',
        icon: 'Stethoscope',          // ← Lucide Icon-Name
        features: [
            '3D-geführte Chirurgie',
            'Sofortimplantate',
            'All-on-4 Konzept',
        ],
        seoTitle: 'Implantologie | Dr. Mustermann Berlin',
        seoDescription: 'Zahnimplantate in Berlin-Mitte. Modernste 3D-Technologie für festen Zahnersatz.',
    },
    // ... weitere Leistungen
]
```

**Danach Navigation anpassen: `src/config/navigation.config.ts`**

```typescript
children: [
    { label: 'Implantologie', href: '/leistungen/implantologie' },
    { label: 'Ästhetik', href: '/leistungen/aesthetik' },
    { label: 'Prophylaxe', href: '/leistungen/prophylaxe' },
],
```

> ⚠️ **Der `slug` in services.config.ts muss mit dem `href` in navigation.config.ts übereinstimmen!**

### Phase 5: Team, Bewertungen, Impressum (15 Min.)

**`team.config.ts`** → Teammitglieder mit Fotos  
**`testimonials.config.ts`** → Kundenbewertungen  
**`legal.config.ts`** → Impressum + Datenschutz  

(Details siehe Abschnitt 5)

### Phase 6: SEO & Analytics (5 Min.)

**`seo.config.ts`** → Titel-Template, Keywords  
**`analytics.config.ts`** → Google Analytics ID  
**`.env.local`** → API-Keys  

### Phase 7: Fonts & Bilder (10 Min.)

1. `.woff2`-Dateien nach `public/fonts/` kopieren
2. Team-Fotos nach `public/images/team/` kopieren
3. OG-Image nach `public/images/og-image.jpg` kopieren

### Phase 8: Testen & Deployen (5 Min.)

```bash
npm run dev          # Lokal testen
npm run build        # Produkt-Build
npx vercel deploy    # Auf Vercel deployen
```

---

## 5. Config-Dateien: Jede Datei im Detail

### 5.1 `site.config.ts` – Firmendaten

**Zweck:** Zentrale Firmendaten, die an vielen Stellen der Website verwendet werden.

**Verwendet von:**
- `header.tsx` → Firmenname & Telefon
- `footer.tsx` → Firmenname, Adresse, Copyright
- `contact-section.tsx` → Telefon, E-Mail, Adresse, Öffnungszeiten
- `hero.tsx` → Tagline, Description
- `structured-data.tsx` → JSON-LD Schema

**Felder:**

| Feld | Platzhalter | Erklärung | Beispiel |
|------|-------------|-----------|---------|
| `company.name` | `[FIRMENNAME]` | Firmenname wie im Logo | `Zahnarzt Müller` |
| `company.legalName` | `[FIRMENNAME Rechtsform]` | Vollständiger juristischer Name | `Dr. med. dent. Müller GmbH` |
| `company.tagline` | `[SLOGAN / TAGLINE]` | Claim, Hero-Überschrift | `Ihr Zahnarzt in Berlin` |
| `company.description` | `[KURZE BESCHREIBUNG...]` | 1-2 Sätze für SEO | `Moderne Zahnarztpraxis in...` |
| `company.foundedYear` | `2020` | Gründungsjahr | `2015` |
| `company.employeeCount` | `1` | Mitarbeiterzahl | `8` |
| `contact.phone` | `+49 XXX XXXXXXX` | Telefonnummer | `+49 30 1234567` |
| `contact.email` | `info@[domain].de` | Haupt-E-Mail | `info@praxis-mueller.de` |
| `contact.address.*` | `[Straße Nr.]` etc. | Adressfelder | `Musterstr. 1` |
| `hours.weekdays` | `Mo–Fr: 09:00–18:00` | Öffnungszeiten | `Mo–Fr: 08:00–17:00` |
| `hours.saturday` | `Sa: nach Vereinbarung` | Samstag | `Sa: 09:00–13:00` |
| `hours.sunday` | `So: geschlossen` | Sonntag | `So: geschlossen` |
| `social.*` | `''` (leer) | Social-Media URLs | `https://linkedin.com/in/...` |

---

### 5.2 `theme.config.ts` – Farben & Design

**Zweck:** Referenz für die Design-Tokens. Die eigentlichen CSS-Werte stehen in `globals.css`.

**Felder:**

| Feld | Standard | Erklärung |
|------|----------|-----------|
| `colors.primary` | `#1a365d` | Hauptfarbe (Buttons, Links, Header) |
| `colors.primaryDark` | `#0f2440` | Dunklere Variante (Hover-Effekte) |
| `colors.secondary` | `#2d3748` | Sekundärfarbe (Texte, Badges) |
| `colors.accent` | `#c6922a` | Akzentfarbe (Call-to-Action, Bewertungssterne) |
| `colors.background` | `#ffffff` | Seitenhintergrund |
| `colors.foreground` | `#1a202c` | Haupttextfarbe |
| `colors.muted` | `#f7fafc` | Gedämpfter Hintergrund (z.B. Stats-Section) |
| `colors.mutedForeground` | `#718096` | Gedämpfte Textfarbe |
| `colors.card` | `#ffffff` | Karten-Hintergrund |
| `colors.border` | `#e2e8f0` | Rahmenfarbe |
| `fonts.heading` | `var(--font-heading)` | Überschriften-Font |
| `fonts.body` | `var(--font-body)` | Fließtext-Font |
| `borderRadius` | `0.5rem` | Standard-Rundung |
| `designPreset` | `corporate` | Design-Hinweis (nur Dokumentation) |

**Vorgehensweise bei Farbänderung:**
1. Farben in `theme.config.ts` ändern
2. **Dieselben** Farben in `globals.css` `:root` { } übernehmen
3. Die Tailwind-Config mappt automatisch via `var(--primary)` etc.

**Design-Presets (Empfehlungen):**
- `corporate` → Navy + Gold, seriös
- `modern` → Blau + Grün, frisch
- `medical` → Blau + Weiß, vertrauensvoll
- `creative` → Lila + Orange, dynamisch
- `minimal` → Schwarz + Akzent, elegant

---

### 5.3 `navigation.config.ts` – Navigation

**Zweck:** Steuert Header-Navigation, Footer-Spalten und CTA-Button.

**Struktur:**

```typescript
{
    mainNav: [                    // ← Desktop-Header Navigation
        { label: 'Startseite', href: '/' },
        {
            label: 'Leistungen',
            href: '/leistungen',
            children: [           // ← Optional: Dropdown-Menü
                { label: '[Leistung 1]', href: '/leistungen/leistung-1' },
            ],
        },
    ],
    footerNav: {
        columns: [                // ← Footer-Spalten (max. 3-4)
            {
                title: 'Leistungen',
                links: [...]
            },
        ],
    },
    ctaButton: {                  // ← Der prominente CTA-Button
        label: '[CTA-TEXT]',      //    im Header + Hero
        href: '/beratung',
    },
}
```

**Wichtig:**
- Die `children`-Links im Dropdown müssen mit den Slugs aus `services.config.ts` übereinstimmen
- Der `ctaButton` erscheint im Header UND in der Hero-Section
- Footer-Spalten werden automatisch als Grid dargestellt (responsive)

---

### 5.4 `services.config.ts` – Leistungen

**Zweck:** Definiert alle Leistungen/Dienstleistungen. Wird genutzt für:
- Leistungsübersicht (`/leistungen`)
- Einzelne Leistungsseiten (`/leistungen/[slug]`)
- Services-Grid Section auf der Homepage
- Sitemap-Generierung

**Pro Leistung:**

| Feld | Erklärung | Hinweis |
|------|-----------|---------|
| `id` | Eindeutige ID | Lowercase, mit Bindestrich |
| `slug` | URL-Pfad | **Muss URL-safe sein!** z.B. `aesthetische-zahnheilkunde` |
| `name` | Anzeigename | z.B. `Ästhetische Zahnheilkunde` |
| `shortDescription` | Kurztext (1 Satz) | Für Karten/Grid |
| `description` | Langtext (2-3 Sätze) | Für Detailseite |
| `icon` | Lucide-Icon Name | z.B. `Briefcase`, `Heart`, `Shield` → [Icons Liste](https://lucide.dev/icons) |
| `features` | Array von Stichpunkten | Erscheinen als Checkliste auf Detailseite |
| `seoTitle` | SEO-Titel | Format: `Leistung | Firma Stadt` |
| `seoDescription` | Meta-Description | Ca. 155 Zeichen |

**Leistungen hinzufügen/entfernen:**
- Einfach Objekte im `services`-Array hinzufügen oder löschen
- Navigation in `navigation.config.ts` entsprechend anpassen
- Seiten werden automatisch generiert (dynamische Route `[slug]`)

---

### 5.5 `team.config.ts` – Team

**Felder pro Mitglied:**

| Feld | Erklärung | Hinweis |
|------|-----------|---------|
| `id` | Eindeutige ID | `person-1`, `chef`, etc. |
| `name` | Vollständiger Name | `Dr. Max Mustermann` |
| `role` | Position/Rolle | `Geschäftsführer` |
| `bio` | Kurze Biografie | 1-2 Sätze |
| `image` | Pfad zum Foto | `'/images/team/person-1.jpg'` |
| `email` | E-Mail (optional) | Nur wenn `showEmail: true` |
| `social.linkedin` | LinkedIn-URL (opt.) | - |

**Global:**
- `showEmail: true/false` → E-Mails auf Karten anzeigen?
- `showPhone: true/false` → Telefon auf Karten anzeigen?

---

### 5.6 `testimonials.config.ts` – Kundenstimmen

**Felder pro Bewertung:**

| Feld | Erklärung |
|------|-----------|
| `name` | Kundenname |
| `role` | Beruf/Position (optional) |
| `company` | Firma (optional) |
| `text` | Bewertungstext (1-2 Sätze) |
| `rating` | Sternebewertung (1-5) |

**Global:**
- `averageRating` → Durchschnittliche Bewertung (z.B. `4.8`)
- `totalReviews` → Gesamtzahl Bewertungen (z.B. `47`)
- `googleReviewsUrl` → Link zu Google-Bewertungen

---

### 5.7 `seo.config.ts` – SEO

**Felder:**

| Feld | Erklärung | Beispiel |
|------|-----------|---------|
| `defaults.titleTemplate` | Titel-Format | `%s \| Dr. Müller Berlin` |
| `defaults.defaultTitle` | Startseiten-Titel | `Dr. Müller \| Zahnarzt Berlin` |
| `defaults.description` | Standard-Meta-Description | 155 Zeichen |
| `defaults.openGraph.images` | OG-Bild | `'/images/og-image.jpg'` (1200×630px) |
| `schemaType` | Schema.org-Typ | `LocalBusiness`, `Dentist`, `LegalService` |
| `localKeywords` | Lokale Keywords | `['Zahnarzt Berlin', 'Implantate Mitte']` |
| `googleVerification` | Google Verification | Aus Google Search Console |
| `serviceArea` | Einzugsgebiet | `{ type: 'City', name: 'Berlin' }` |

**Schema-Typen (häufig):**
- `LocalBusiness` → Allgemeines lokales Unternehmen
- `Dentist` → Zahnarzt
- `MedicalBusiness` → Arztpraxis
- `LegalService` → Rechtsanwalt
- `AccountingService` → Steuerberater
- `RealEstateAgent` → Makler
- `Restaurant` → Gastronomie
- `AutoRepair` → KFZ-Werkstatt

---

### 5.8 `legal.config.ts` – Impressum & Datenschutz

**Impressum (Pflichtfelder nach §5 TMG):**

| Feld | Erklärung | Pflicht? |
|------|-----------|----------|
| `responsible` | Verantwortlicher Name | ✅ Ja |
| `address` | Vollständige Adresse | ✅ Ja |
| `phone` | Telefonnummer | ✅ Ja |
| `email` | E-Mail-Adresse | ✅ Ja |
| `taxId` | USt-IdNr. oder Steuernr. | ✅ Ja (falls vorhanden) |
| `registerCourt` | Registergericht | Nur bei GmbH/AG |
| `registerNumber` | Registernummer | Nur bei GmbH/AG |
| `profession` | Berufsbezeichnung | Nur bei regul. Berufen |
| `supervisoryAuthority` | Aufsichtsbehörde | Nur bei regul. Berufen |
| `disputeResolution` | OS-Plattform Link | ✅ Empfohlen |

**Datenschutz:**

| Feld | Erklärung |
|------|-----------|
| `responsiblePerson` | Verantwortlicher |
| `dataProtectionOfficer` | DSB (falls vorhanden) |
| `hostingProvider` | Hosting-Anbieter + Adresse |
| `emailProvider` | E-Mail-Service (z.B. Resend) |
| `analyticsProvider` | Analytics-Tool + Cookies |

---

### 5.9 `funnel.config.ts` – Conversion-Funnels

**Zweck:** Multi-Step Lead-Capture-Formulare.

**Struktur eines Funnels:**

```typescript
{
    id: 'erstberatung',
    slug: 'beratung',          // URL: /beratung
    type: 'lead-capture',
    title: 'Kostenlose Erstberatung',
    steps: [
        {
            id: 'service',
            type: 'selection',    // ← Auswahlschritt
            title: 'Wobei können wir helfen?',
            options: [
                { value: 'implantate', label: 'Implantate', icon: 'Tooth' },
                // ...
            ],
        },
        {
            id: 'contact',
            type: 'form',         // ← Formularschritt
            title: 'Ihre Kontaktdaten',
            fields: [
                { name: 'name', type: 'text', label: 'Name', required: true },
                // ...
            ],
            consent: {
                text: 'Datenschutz-Text...',
                required: true,
            },
        },
    ],
    emails: { ... },             // Benachrichtigungs-E-Mails
    thankYou: { ... },           // Danke-Seite
}
```

**Step-Typen:**
- `selection` → Auswahl-Buttons (Nutzer klickt, geht zum nächsten Schritt)
- `form` → Formular mit Eingabefeldern

**Field-Typen:**
- `text`, `email`, `tel`, `textarea`

---

### 5.10 `analytics.config.ts` – Tracking

| Feld | Dienst | Setup |
|------|--------|-------|
| `googleAnalyticsId` | Google Analytics 4 | `G-XXXXXXXXXX` |
| `plausibleDomain` | Plausible Analytics | `zahnarzt-mueller.de` |
| `googleTagManagerId` | Google Tag Manager | `GTM-XXXXXXX` |
| `sentryDsn` | Sentry Error-Tracking | `https://xxx@sentry.io/xxx` |
| `metaPixelId` | Meta/Facebook Pixel | `123456789` |
| `googleAdsId` | Google Ads | `AW-XXXXXXX` |

> ⚠️ **DSGVO:** Tracking-Scripts dürfen erst nach Cookie-Consent geladen werden! Der Cookie-Consent-Manager kümmert sich darum.

---

## 6. Design & Theming anpassen

### CSS-Variablen (globals.css)

Die CSS-Variablen in `globals.css` sind die **einzige Quelle der Wahrheit** für Farben:

```css
:root {
    /* Hauptfarben */
    --primary: #1a365d;           /* Buttons, Links, Header-Hintergrund */
    --primary-dark: #0f2440;      /* Hover-Effekt auf Primary */
    --primary-foreground: #ffffff; /* Text auf Primary-Hintergrund */

    /* Akzentfarbe */
    --accent: #c6922a;            /* CTA-Buttons, Bewertungssterne */
    --accent-foreground: #ffffff;  /* Text auf Akzent-Hintergrund */

    /* Hintergründe */
    --background: #ffffff;         /* Seitenhintergrund */
    --muted: #f7fafc;              /* Gedämpfte Sections (Stats, Kontakt) */
    --card: #ffffff;               /* Karten-Hintergrund */

    /* Texte */
    --foreground: #1a202c;         /* Haupttext */
    --muted-foreground: #718096;   /* Nebentext, Beschreibungen */

    /* Sonstiges */
    --border: #e2e8f0;             /* Rahmen, Trennlinien */
    --ring: #1a365d;               /* Fokus-Ring (Accessibility) */
    --radius: 0.5rem;              /* Standard-Rundung */
}
```

### Tailwind-Mapping (tailwind.config.ts)

Die `tailwind.config.ts` übersetzt CSS-Variablen in Tailwind-Klassen:

```
CSS-Variable           → Tailwind-Klasse
--primary              → bg-primary, text-primary, border-primary
--primary-foreground   → text-primary-foreground
--accent               → bg-accent, text-accent
--muted                → bg-muted
--muted-foreground     → text-muted-foreground
--border               → border-border
```

**Beispiel im Code:**
```tsx
<button className="bg-primary text-primary-foreground hover:bg-primary-dark">
    Anfragen
</button>
```
→ Wird gerendert als: Dunkelblaue Fläche (#1a365d) mit weißem Text (#ffffff)

### Fonts (DSGVO-konform)

**Aktuell im Template:** Google Fonts via `next/font/google` (nur für Entwicklung).

**Für Produktion (DSGVO!):**

1. Gewünschte Fonts bei Google Fonts herunterladen
2. `.woff2`-Dateien nach `public/fonts/` kopieren:
   ```
   public/fonts/
   ├── heading-regular.woff2
   ├── heading-bold.woff2
   ├── body-regular.woff2
   ├── body-medium.woff2
   └── body-bold.woff2
   ```

3. In `src/app/layout.tsx` die Google-Fonts durch `src/lib/fonts.ts` ersetzen:

   **Vorher (Google Fonts – NICHT DSGVO-konform):**
   ```tsx
   import { Inter, Playfair_Display } from 'next/font/google'
   const fontBody = Inter({ subsets: ['latin'], variable: '--font-body' })
   const fontHeading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' })
   ```

   **Nachher (Self-Hosted – DSGVO-konform):**
   ```tsx
   import { fontBody, fontHeading } from '@/lib/fonts'
   // fontBody und fontHeading sind bereits konfiguriert in lib/fonts.ts
   ```

---

## 7. Seiten & Sections

### Homepage zusammenstellen

Die Homepage (`src/app/page.tsx`) ist eine Komposition aus Sections:

```tsx
export default function HomePage() {
  return (
    <>
      <Hero variant="default" />     {/* Hero-Banner */}
      <Stats />                       {/* Kennzahlen */}
      <ServicesGrid />                {/* Leistungen */}
      <Testimonials />                {/* Kundenstimmen */}
      <CtaBanner />                   {/* Call-to-Action */}
      <Faq />                         {/* FAQ-Akkordeon */}
      <ContactSection />              {/* Kontakt + Formular */}
    </>
  )
}
```

**Sections austauschen/hinzufügen/entfernen:**
```tsx
// Beispiel: Features und Process-Steps hinzufügen
import { Features } from '@/components/sections/features'
import { ProcessSteps } from '@/components/sections/process-steps'

export default function HomePage() {
  return (
    <>
      <Hero variant="centered" />       {/* Zentrierte Variante */}
      <LogoCloud />                      {/* Partner-Logos */}
      <ServicesGrid />
      <Features />                       {/* ← NEU */}
      <ProcessSteps />                   {/* ← NEU */}
      <PricingTable />                   {/* ← NEU */}
      <Testimonials />
      <BlogPreview />                    {/* ← NEU */}
      <CtaBanner />
      <Faq />
      <ContactSection />
    </>
  )
}
```

### Verfügbare Sections

| Section | Import | Props | Beschreibung |
|---------|--------|-------|-------------|
| `Hero` | `hero.tsx` | `variant`, `title`, `subtitle`, `ctaLabel`, `ctaHref` | 2 Varianten: `default` (Split) oder `centered` |
| `Stats` | `stats.tsx` | `stats[]` | 4-Spalten Kennzahlen |
| `ServicesGrid` | `services-grid.tsx` | `title`, `subtitle` | Grid aus `services.config.ts` |
| `Features` | `features.tsx` | `title`, `subtitle`, `features[]` | 6-Feature Grid mit Icons |
| `TeamGrid` | `team-grid.tsx` | `title`, `subtitle` | Karten aus `team.config.ts` |
| `Testimonials` | `testimonials.tsx` | `title` | Karten aus `testimonials.config.ts` |
| `PricingTable` | `pricing-table.tsx` | `title`, `subtitle`, `plans[]` | 3-Spalten Preistabelle |
| `ProcessSteps` | `process-steps.tsx` | `title`, `subtitle`, `steps[]` | Nummerierter Ablauf |
| `Faq` | `faq.tsx` | `title`, `items[]` | Akkordeon |
| `CtaBanner` | `cta-banner.tsx` | `title`, `subtitle`, `ctaLabel`, `ctaHref` | Volle-Breite CTA |
| `BlogPreview` | `blog-preview.tsx` | `title`, `posts[]` | Blog-Artikel Vorschau |
| `Gallery` | `gallery.tsx` | `title`, `subtitle`, `images[]` | Bildergalerie |
| `LogoCloud` | `logo-cloud.tsx` | `title`, `logos[]` | Partner-Logos |
| `ContactSection` | `contact-section.tsx` | `title`, `subtitle` | Kontaktinfo + Formular |

### Seiten-Überschriften anpassen

Jede Section hat einen **Default-Platzhalter** als Überschrift. Beim Anpassen hast du zwei Optionen:

**Option A: In der Section-Komponente direkt**
```tsx
// In src/components/sections/services-grid.tsx den Default ändern:
export function ServicesGrid({
    title = 'Unsere Leistungen',  // ← Default geändert
}: ServicesGridProps) { ... }
```

**Option B: Per Prop auf der Seite**
```tsx
// In src/app/page.tsx:
<ServicesGrid title="Unsere Leistungen" subtitle="Was wir für Sie tun" />
```

→ **Empfehlung:** Option A bei Texten, die überall gleich sind. Option B für seitenspezifische Überschriften.

---

## 8. Formulare & Server Actions

### Kontaktformular

**Komponente:** `src/components/forms/contact-form.tsx`

**Funktionen:**
- Validierung mit `react-hook-form` + `zod`
- DSGVO-Consent Checkbox (Pflicht)
- Loading-Spinner während Versand
- Erfolgsmeldung nach Absenden
- Fehlermeldung bei Problemen

**Validierung (in `src/lib/validation.ts`):**
```typescript
export const contactFormSchema = z.object({
    name: z.string().min(2, 'Bitte geben Sie Ihren Namen ein'),
    email: z.string().email('Bitte geben Sie eine gültige E-Mail ein'),
    phone: z.string().optional(),
    subject: z.string().optional(),
    message: z.string().min(10, 'Bitte geben Sie eine Nachricht ein'),
    consent: z.literal(true, {
        errorMap: () => ({ message: 'Sie müssen der Datenschutzerklärung zustimmen' }),
    }),
})
```

### E-Mail-Versand (Resend) aktivieren

1. Account bei [resend.com](https://resend.com) erstellen
2. API-Key generieren
3. In `.env.local` eintragen:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxxxx
   ```
4. In `src/actions/contact.ts` den TODO-Block einkommentieren:
   ```typescript
   const resend = new Resend(process.env.RESEND_API_KEY)
   await resend.emails.send({
       from: 'noreply@zahnarzt-mueller.de',
       to: siteConfig.contact.email,
       subject: `Neue Kontaktanfrage: ${data.subject}`,
       html: `<p>Name: ${data.name}</p>...`,
   })
   ```

---

## 9. SEO-System

### Wie SEO-Metadaten generiert werden

1. **Global:** `src/lib/seo.ts` → `generateSeoMetadata()` liest aus `seo.config.ts`
2. **Pro Seite:** Jede `page.tsx` ruft `generateSeoMetadata({ title, path })` auf
3. **Automatisch:** Sitemap (`sitemap.ts`) und Robots (`robots.ts`) werden generiert

**Beispiel:**
```typescript
// In einer Seite:
export const metadata = generateSeoMetadata({
    title: 'Kontakt',
    description: 'Kontaktieren Sie uns...',
    path: '/kontakt',
})
```

Erzeugt:
```html
<title>Kontakt | Dr. Müller Berlin</title>
<meta name="description" content="Kontaktieren Sie uns..." />
<meta property="og:title" content="Kontakt | Dr. Müller Berlin" />
<link rel="canonical" href="https://zahnarzt-mueller.de/kontakt" />
```

### Structured Data (JSON-LD)

Die Komponente `structured-data.tsx` erzeugt automatisch:
- **LocalBusiness** Schema (Firma, Adresse, Öffnungszeiten)
- **Breadcrumbs** (Seitennavigation)
- **FAQ** Schema (für FAQ-Sections)

---

## 10. DSGVO-Konformität

### Checkliste

| Maßnahme | Status | Datei |
|----------|--------|-------|
| Self-hosted Fonts | ✅ Vorbereitet | `src/lib/fonts.ts` |
| Cookie-Consent Banner | ✅ Implementiert | `src/components/gdpr/cookie-consent.tsx` |
| Impressum | ✅ Aus Config | `src/config/legal.config.ts` |
| Datenschutzerklärung | ✅ Aus Config | `src/config/legal.config.ts` |
| Formular-Consent | ✅ Checkbox Pflicht | `src/components/forms/contact-form.tsx` |
| Keine externen Ressourcen | ⚠️ Google Fonts noch aktiv | `src/app/layout.tsx` → umstellen! |
| Analytics nur nach Consent | ✅ Cookie-Manager steuert | `cookie-consent.tsx` |

> ⚠️ **Vor dem Go-Live:** Google Fonts in `layout.tsx` durch Self-Hosted ersetzen! (Siehe Abschnitt 6 "Fonts")

### Cookie-Consent Kategorien

| Kategorie | Standard | Auto-Clear |
|-----------|----------|------------|
| Notwendig | ✅ An (nicht abwählbar) | - |
| Analyse | ❌ Aus | `_ga*`, `_gid` |
| Marketing | ❌ Aus | `_fb*` |

---

## 11. Bilder & Assets

### Erwartete Dateien

```
public/
├── fonts/                          # PFLICHT (für DSGVO)
│   ├── heading-regular.woff2
│   ├── heading-bold.woff2
│   ├── body-regular.woff2
│   ├── body-medium.woff2
│   └── body-bold.woff2
├── images/
│   ├── og-image.jpg                # Open Graph (1200×630px)
│   ├── logo.svg                    # Firmenlogo (optional)
│   ├── favicon.ico                 # Favicon
│   └── team/
│       ├── person-1.jpg            # Team-Fotos (mind. 400×300px)
│       └── person-2.jpg
```

### Bildformate

| Verwendung | Format | Empfohlene Größe |
|------------|--------|-----------------|
| OG-Image | JPG/PNG | 1200 × 630 px |
| Team-Fotos | JPG/WebP | 400 × 300 px (4:3) |
| Galerie | JPG/WebP | 800 × 800 px (1:1) |
| Logo | SVG | Vektor |
| Favicon | ICO/PNG | 32 × 32 px |

---

## 12. Deployment

### Vercel (Empfohlen)

```bash
# Vercel CLI installieren
npm install -g vercel

# Deployen
vercel deploy

# Produktions-Deploy
vercel deploy --prod
```

**Umgebungsvariablen in Vercel setzen:**
1. Vercel Dashboard → Projekt → Settings → Environment Variables
2. Hinzufügen:
   - `RESEND_API_KEY` → `re_xxxxxxxx`
   - `NEXT_PUBLIC_SITE_URL` → `https://www.kundenwebsite.de`

### `.env.local` (lokal)

```bash
# E-Mail Versand
RESEND_API_KEY=re_xxxxxxxxxxxxxxx

# Website URL
NEXT_PUBLIC_SITE_URL=https://www.kundenwebsite.de

# Analytics (optional, nur wenn genutzt)
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=kundenwebsite.de

# Error Tracking (optional)
SENTRY_DSN=https://xxx@sentry.io/xxx
```

---

## 13. Fehlerbehandlung & Troubleshooting

### Häufige Probleme

| Problem | Ursache | Lösung |
|---------|---------|--------|
| `Module not found: @/config/...` | Fehlender Import | Prüfe `tsconfig.json` → `paths: { "@/*": ["./src/*"] }` |
| Farben ändern sich nicht | CSS-Variablen nicht aktualisiert | **Beide** Dateien anpassen: `globals.css` UND `theme.config.ts` |
| Leistungsseite 404 | Slug stimmt nicht | `slug` in `services.config.ts` muss mit URL übereinstimmen |
| Fonts laden nicht | Dateipfad falsch | Prüfe `public/fonts/` und Pfade in `src/lib/fonts.ts` |
| Cookie-Banner fehlt | Import vergessen | Prüfe `layout.tsx` → `<CookieConsentBanner />` |
| Build-Fehler TypeScript | Fehlende Felder in Config | Prüfe TypeScript-Interface in `src/types/index.ts` |

### Nützliche Befehle

```bash
# Entwicklung
npm run dev                    # Dev-Server starten

# Qualitätssicherung
npx tsc --noEmit               # TypeScript-Fehler prüfen
npx next lint                  # ESLint prüfen
npx prettier --check .         # Formatierung prüfen

# Build & Deploy
npm run build                  # Produktion bauen
npm start                      # Produktions-Server starten
```

---

## 14. Feature-Toggles & Pakete

### Konzept

Nicht jeder Kunde bucht das gleiche Paket. SEO, Blog, Funnels etc. sind **optional** und werden über `src/config/features.config.ts` ein-/ausgeschaltet.

### Die Datei: `features.config.ts`

```typescript
export const features: FeatureToggle = {
  // Basis-Features (immer dabei)
  cookieConsent: true,
  contactForm: true,
  faq: true,

  // Standard-Features (je nach Paket)
  blog: false,            // ← Blog ein/aus
  funnel: true,            // ← Beratungs-Funnel ein/aus
  testimonials: true,      // ← Kundenstimmen ein/aus
  team: true,              // ← Team-Seite ein/aus
  references: false,       // ← Referenzen ein/aus
  pricing: false,          // ← Preistabelle ein/aus

  // Premium / SEO-Paket
  seo: false,              // ← SEO ein/aus (Sitemap, Meta, Schema)
  analytics: false,        // ← Tracking ein/aus
  structuredData: false,   // ← JSON-LD ein/aus
}
```

### Was passiert wenn ein Feature aus ist?

| Feature | Wenn `false` |
|---------|-------------|
| `seo` | Keine Sitemap generiert, keine SEO-Metadaten, einfacher `<title>` statt Template |
| `structuredData` | Kein JSON-LD Schema.org Markup im HTML |
| `analytics` | Keine Tracking-Scripts geladen |
| `blog` | Blog-Link verschwindet aus Navigation, BlogPreview nicht auf Homepage |
| `funnel` | Funnel-Seite existiert noch, aber nicht verlinkt |
| `testimonials` | Testimonials-Section nicht auf Homepage |
| `team` | Team-Link verschwindet aus Navigation |
| `references` | Referenzen-Link verschwindet aus Navigation |
| `cookieConsent` | Kein Cookie-Banner |
| `contactForm` | Kontakt-Section zeigt nur Kontaktdaten, kein Formular |

### Wo wirken die Toggles?

| Datei | Geprüfte Features |
|-------|-------------------|
| `layout.tsx` | `seo`, `structuredData`, `cookieConsent` |
| `page.tsx` (Homepage) | `testimonials`, `faq`, `blog` |
| `header.tsx` | `blog`, `team`, `references` (Navigation filtern) |
| `sitemap.ts` | `seo`, `blog`, `team`, `references`, `funnel` |
| `contact-section.tsx` | `contactForm` |

### Beispiel-Pakete

#### 🥉 Basic (ab 1.500€)
```typescript
features = {
  cookieConsent: true,
  contactForm: true,
  faq: true,
  // alles andere false
}
```
→ Website mit Startseite, Leistungen, Kontakt, Impressum, Datenschutz

#### 🥈 Standard (ab 3.000€)
```typescript
features = {
  ...basic,
  funnel: true,
  testimonials: true,
  team: true,
  references: true,
}
```
→ + Beratungsfunnel, Kundenstimmen, Team-Seite, Referenzen

#### 🥇 Premium (ab 5.000€)
```typescript
features = {
  ...standard,
  seo: true,
  structuredData: true,
  analytics: true,
  blog: true,
  pricing: true,
}
```
→ + Vollständiges SEO-Paket, Blog, Analytics, Preistabelle

---

## 15. Design-Individualisierung für Kunden

### Das Template als flexible Basis

Das Template ist **KEIN** statisches Design mit nur Farb- und Textänderungen. Es ist eine **modulare Basis**, die für jeden Kunden individuell angepasst werden kann. Der Kunde soll eigene Wünsche zu Layout, Animationen, Anordnung etc. äußern können.

### `design.config.ts` – Die Design-Steuerung

Für kundenspezifische Design-Wünsche gibt es `src/config/design.config.ts`. Hier können **ohne Code-Änderung** folgende Dinge angepasst werden:

#### Animationen

```typescript
animations: {
  enabled: true,           // Animationen generell an/aus
  scrollAnimations: true,  // Sections erscheinen beim Scrollen
  hoverEffects: true,      // Hover auf Karten, Buttons
  pageTransitions: false,  // Seiten-Übergangseffekte
  speed: 'normal',         // 'slow' | 'normal' | 'fast'
  easing: 'easeOut',       // 'linear' | 'easeIn' | 'easeOut' | 'spring'
}
```

**Kunde sagt: "Ich will keine Animationen"**: → `animations.enabled = false`
**Kunde sagt: "Mehr Dynamik!"**: → `speed: 'fast'`, `easing: 'spring'`

#### Header-Verhalten

```typescript
header: {
  position: 'sticky',      // 'sticky' | 'fixed' | 'static'
  transparent: false,       // Transparent über Hero-Bild
  blur: true,               // Backdrop-Blur bei Transparent
  logoType: 'text',         // 'text' | 'image' | 'both'
  showCta: true,            // CTA-Button im Header
  showPhone: true,          // Telefonnummer im Header
}
```

**Kunde sagt: "Header soll transparent sein über dem Hero"**: → `transparent: true`
**Kunde sagt: "Keine Telefonnummer im Header"**: → `showPhone: false`

#### Hero-Varianten

```typescript
hero: {
  variant: 'default',       // 'default' | 'centered' | 'fullscreen' | 'video'
  overlay: true,            // Gradient-Overlay
  backgroundType: 'gradient', // 'gradient' | 'image' | 'video' | 'solid'
  height: 'auto',           // 'auto' | 'screen' (volle Viewport-Höhe)
}
```

**Kunde sagt: "Hero soll volle Bildschirmhöhe sein"**: → `height: 'screen'`
**Kunde sagt: "Text zentriert im Hero"**: → `variant: 'centered'`

#### Section-Layouts

```typescript
sections: {
  servicesColumns: 3,        // 2 | 3 | 4 – Spalten im Service-Grid
  testimonialsLayout: 'grid', // 'grid' | 'carousel' | 'single'
  teamLayout: 'grid',        // 'grid' | 'list' | 'carousel'
  faqStyle: 'accordion',     // 'accordion' | 'grid' | 'tabs'
  galleryLayout: 'grid',     // 'grid' | 'masonry' | 'carousel'
  cardStyle: 'bordered',     // 'bordered' | 'shadow' | 'flat' | 'glass'
  spacing: 'normal',         // 'compact' | 'normal' | 'spacious'
}
```

**Kunde sagt: "Services in 2 Spalten"**: → `servicesColumns: 2`
**Kunde sagt: "Karten sollen Glaseffekt haben"**: → `cardStyle: 'glass'`

#### Footer

```typescript
footer: {
  columns: 3,                // 2 | 3 | 4
  showSocial: true,          // Social-Icons
  showNewsletter: false,     // Newsletter-Input
  showBackToTop: true,       // "Zurück nach oben" Button
}
```

### Tier 2: Anpassungen am Code

Für komplexere Kundenanfragen, die über Config hinausgehen:

#### Section-Reihenfolge ändern

```tsx
// In src/app/page.tsx – Reihenfolge einfach umstellen:
<>
  <Hero />
  <LogoCloud />               {/* ← Partner-Logos direkt nach Hero */}
  <ServicesGrid />
  <ProcessSteps />            {/* ← Ablauf vor Testimonials */}
  <Testimonials />
  <Features />                {/* ← USPs nach Testimonials */}
  <PricingTable />            {/* ← Preise vor CTA */}
  <CtaBanner />
  <Faq />
  <ContactSection />
</>
```

#### Neue Section erstellen

1. Neue Datei unter `src/components/sections/meine-section.tsx`
2. `SectionWrapper` verwenden für einheitliches Padding:

```tsx
import { SectionWrapper } from '@/components/layout/section-wrapper'

export function MeineSection() {
  return (
    <SectionWrapper id="meine-section" background="default">
      <h2 className="mb-8 text-center font-heading text-3xl font-bold">
        Überschrift
      </h2>
      {/* Dein Custom-Content */}
    </SectionWrapper>
  )
}
```

3. In `page.tsx` importieren und einsetzen

#### Animation-Preset im Code nutzen

```tsx
import { motion } from 'motion/react'
import { getAnimation, getAnimationSpeed } from '@/config/design.config'

// In der Komponente:
<motion.div
  {...getAnimation('fadeUp')}          // Animation-Typ
  transition={getAnimationSpeed()}      // Geschwindigkeit aus Config
>
  Content
</motion.div>
```

Verfügbare Animations-Typen: `fadeUp`, `fadeDown`, `fadeLeft`, `fadeRight`, `scaleIn`, `none`

### Tier 3: Komplett Custom

Für Anfragen die über Config + einfache Code-Änderungen hinausgehen:

| Kundenwunsch | Lösungsansatz |
|-------------|---------------|
| "Parallax-Scrolling" | Neue Section mit Parallax-Bibliothek |
| "Interaktive Karte" | Google Maps / Mapbox hinzufügen |
| "Buchungssystem" | Cal.com oder Calendly einbetten |
| "Online-Shop" | Sulu Commerce oder Stripe Integration |
| "Multi-Language" | next-intl einrichten |
| "Kunden-Portal" | Auth mit NextAuth.js |
| "Blog mit CMS" | Headless CMS (Strapi, Sanity, Contentful) anbinden |

→ Diese Features erfordern zusätzliche Development-Zeit und werden separat berechnet.

---

## 16. Architektur-Leitfaden

### Warum Config-Dateien statt Hardcoded?

```
❌ Schlecht (früher):
   - Text direkt in Komponenten
   - "Firma" → Strg+H überall suchen & ersetzen
   - Fehleranfällig, vergisst leicht Stellen

✅ Gut (jetzt):
   - Text in Config-Dateien
   - Alle Stellen lesen automatisch aus Config
   - Eine Stelle ändern = überall geändert
```

### Warum CSS-Variablen + Tailwind?

```
❌ Schlecht: className="bg-[#1a365d]"
   - Farbe überall hardcoded
   - Für Farbänderung: Alle Dateien durchsuchen

✅ Gut: className="bg-primary"
   - Farbe kommt aus CSS-Variable --primary
   - Für Farbänderung: Nur globals.css anpassen
```

### Warum Feature-Toggles?

```
❌ Schlecht: Seiten/Sections manuell löschen
   - Code geht verloren
   - Schwer rückgängig zu machen
   - Fehleranfällig

✅ Gut: features.blog = false
   - Code bleibt erhalten
   - Jederzeit aktivierbar
   - Blog-Link verschwindet automatisch
```

### Warum Sections als Komponenten?

```
❌ Schlecht: Alles in page.tsx
   - Hunderte Zeilen in einer Datei
   - Schwer zu warten
   - Nicht wiederverwendbar

✅ Gut: Eigenständige Sections
   - Jede Section: eigene Datei
   - Wiederverwendbar auf verschiedenen Seiten
   - Reihenfolge frei änderbar
   - Per Props anpassbar
```

### Warum Framer Motion für Animationen?

| Alternative | Problem |
|------------|---------|
| Reine CSS-Animationen | Kein Scroll-Trigger, keine komplexen Transitions |
| GSAP | Schwer SSR-kompatibel, größeres Bundle |
| AOS.js | Veraltet, keine React-Integration |
| **Framer Motion** ✅ | React-native, SSR-kompatibel, leichtgewichtig, scroll-aware |

### Template erweitern: Checkliste

Wenn du eine neue Funktion hinzufügst:

1. ✅ Hat es eine Config-Datei? → Falls ja, `src/config/` + `src/types/`
2. ✅ Hat es einen Feature-Toggle? → `features.config.ts` erweitern
3. ✅ Nutzt es CSS-Variablen statt Hardcoded? → `globals.css` + `tailwind.config.ts`
4. ✅ Ist es als eigenständige Section? → `src/components/sections/`
5. ✅ Hat es Platzhalter in `[ECKIGEN KLAMMERN]`?
6. ✅ Ist die Dokumentation aktualisiert? → `DOKUMENTATION.md`

