// ─── Site Config Types ────────────────────────────────────────────────

export interface SiteConfig {
    company: {
        name: string
        legalName: string
        tagline: string
        description: string
        foundedYear: number
        employeeCount?: number
    }
    contact: {
        phone: string
        email: string
        address: {
            street: string
            zip: string
            city: string
            state?: string
            country: string
        }
    }
    hours: {
        weekdays: string
        saturday?: string
        sunday?: string
        note?: string
    }
    social: {
        linkedin?: string
        instagram?: string
        facebook?: string
        youtube?: string
        tiktok?: string
        xing?: string
        googleBusiness?: string
        whatsapp?: string
    }
}

// ─── Theme Config Types ──────────────────────────────────────────────

export interface ThemeConfig {
    colors: {
        primary: string
        primaryDark: string
        secondary: string
        accent: string
        background: string
        foreground: string
        muted: string
        mutedForeground: string
        card: string
        cardForeground: string
        border: string
    }
    fonts: {
        heading: string
        body: string
    }
    borderRadius: string
    designPreset: 'minimal' | 'elegant' | 'bold' | 'warm' | 'corporate' | 'dark-premium'
}

// ─── Navigation Config Types ─────────────────────────────────────────

export interface NavItem {
    label: string
    href: string
    children?: NavItem[]
}

export interface NavigationConfig {
    mainNav: NavItem[]
    footerNav: {
        columns: {
            title: string
            links: NavItem[]
        }[]
    }
    ctaButton: {
        label: string
        href: string
    }
}

// ─── Services Config Types ───────────────────────────────────────────

export interface Service {
    id: string
    slug: string
    name: string
    shortDescription: string
    description: string
    icon: string
    features?: string[]
    seoTitle?: string
    seoDescription?: string
}

export interface ServicesConfig {
    services: Service[]
}

// ─── Team Config Types ───────────────────────────────────────────────

export interface TeamMember {
    id: string
    name: string
    role: string
    bio: string
    image: string
    email?: string
    phone?: string
    funFact?: string
    since?: string
    social?: {
        linkedin?: string
        xing?: string
    }
}

export interface TeamConfig {
    members: TeamMember[]
    showEmail: boolean
    showPhone: boolean
}

// ─── Testimonials Config Types ───────────────────────────────────────

export interface Testimonial {
    id: string
    name: string
    role?: string
    company?: string
    text: string
    rating: number
    image?: string
    date?: string
}

export interface TestimonialsConfig {
    testimonials: Testimonial[]
    averageRating: number
    totalReviews: number
    googleReviewsUrl?: string
}

// ─── SEO Config Types ────────────────────────────────────────────────

export interface SeoConfig {
    defaults: {
        titleTemplate: string
        defaultTitle: string
        description: string
        openGraph: {
            type: string
            locale: string
            images: { url: string; width: number; height: number; alt?: string }[]
        }
    }
    schemaType:
    | 'LocalBusiness'
    | 'LegalService'
    | 'MedicalBusiness'
    | 'DentalClinic'
    | 'Restaurant'
    | 'RealEstateAgent'
    | 'ProfessionalService'
    localKeywords: string[]
    googleVerification?: string
    serviceArea?: { type: string; name: string }
}

// ─── Legal Config Types ──────────────────────────────────────────────

export interface LegalConfig {
    impressum: {
        responsible: string
        address: string
        phone: string
        email: string
        taxId?: string
        registerCourt?: string
        registerNumber?: string
        profession?: string
        supervisoryAuthority?: string
        disputeResolution?: string
    }
    datenschutz: {
        responsiblePerson: string
        dataProtectionOfficer?: string
        hostingProvider: string
        analyticsProvider?: string
        emailProvider: string
        additionalServices?: { name: string; purpose: string; provider: string }[]
    }
}

// ─── Funnel Config Types ─────────────────────────────────────────────

export interface FunnelStep {
    id: string
    type: 'selection' | 'form' | 'info' | 'calendar'
    title: string
    subtitle?: string
    options?: { value: string; label: string; icon?: string; description?: string }[]
    fields?: {
        name: string
        type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date'
        label: string
        placeholder?: string
        required: boolean
        options?: string[]
    }[]
    consent?: { text: string; required: boolean }
}

export interface Funnel {
    id: string
    slug: string
    type: 'lead-capture' | 'terminbuchung' | 'angebotsanfrage' | 'download' | 'callback'
    title: string
    subtitle?: string
    steps: FunnelStep[]
    emails: {
        notifyTo: string[]
        notifySubject: string
        confirmationSubject: string
    }
    thankYou: {
        title: string
        subtitle?: string
        showCalendar?: boolean
        calendarUrl?: string
    }
}

export interface FunnelConfig {
    funnels: Funnel[]
    global: {
        exitIntent: { enabled: boolean; delay: number; showOnce: boolean }
        floatingCta: {
            enabled: boolean
            label: string
            href: string
            showAfterScroll: number
        }
        stickyHeaderCta: { enabled: boolean; label: string; href: string }
    }
}

// ─── Analytics Config Types ──────────────────────────────────────────

export interface AnalyticsConfig {
    googleAnalyticsId?: string
    plausibleDomain?: string
    googleTagManagerId?: string
    sentryDsn?: string
    metaPixelId?: string
    googleAdsId?: string
}
