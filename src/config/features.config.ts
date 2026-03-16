/**
 * Feature-Toggles – Steuert welche Features aktiv sind.
 */

export type FeatureToggle = {
    /** SEO-Optimierung: Sitemap, Meta-Tags, Schema.org, Keywords */
    seo: boolean
    /** Blog-System mit Artikelseiten */
    blog: boolean
    /** Multi-Step Conversion-Funnels */
    funnel: boolean
    /** Kundenbewertungen / Testimonials */
    testimonials: boolean
    /** Team-Seite */
    team: boolean
    /** Referenzen / Galerie */
    references: boolean
    /** Preistabelle */
    pricing: boolean
    /** FAQ-Section */
    faq: boolean
    /** Cookie-Consent Banner */
    cookieConsent: boolean
    /** Analytics-Integration (GA4, Plausible, etc.) */
    analytics: boolean
    /** Schema.org Structured Data (JSON-LD) */
    structuredData: boolean
    /** Kontaktformular (vs. nur Kontaktdaten) */
    contactForm: boolean
    /** Galerie / Bildergalerie */
    gallery: boolean
    /** Google Maps Einbindung */
    googleMaps: boolean
}

export const features: FeatureToggle = {
    // Basis-Features
    cookieConsent: true,
    contactForm: true,
    faq: true,

    // Standard-Features
    blog: true,
    funnel: false,
    testimonials: true,
    team: false,
    references: false,
    pricing: true,
    gallery: false,
    googleMaps: true,

    // Premium / SEO
    seo: true,
    analytics: false,
    structuredData: true,
}
