import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
    company: {
        name: 'AutoTechnik Meier',
        legalName: 'AutoTechnik Meier GmbH',
        tagline: 'Faire Preise, transparente Diagnose – Ihre Meisterwerkstatt in Göttingen',
        description:
            'Seit 2005 Ihre KFZ-Meisterwerkstatt in Göttingen – Inspektion, TÜV, Reifenservice und Unfallreparatur. 12 Mitarbeiter, alle Marken, Festpreisgarantie.',
        foundedYear: 2005,
        employeeCount: 12,
    },
    contact: {
        phone: '+49 551 63 41 800',
        email: 'service@autotechnik-meier.de',
        address: {
            street: 'Industriestraße 8',
            zip: '37079',
            city: 'Göttingen',
            state: 'Niedersachsen',
            country: 'DE',
        },
    },
    hours: {
        weekdays: 'Mo–Fr: 7:30–18:00',
        saturday: 'Sa: 8:00–13:00',
        sunday: undefined,
        note: 'Terminvereinbarung empfohlen. Ölwechsel und Reifenwechsel auch spontan möglich.',
    },
    social: {
        linkedin: '',
        instagram: '',
        facebook: '',
        youtube: '',
        tiktok: '',
        xing: '',
        googleBusiness: '',
        whatsapp: '',
    },
}
