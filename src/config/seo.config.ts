import type { SeoConfig } from '@/types'

export const seoConfig: SeoConfig = {
    defaults: {
        titleTemplate: '%s | AutoTechnik Meier Göttingen',
        defaultTitle: 'AutoTechnik Meier | KFZ-Werkstatt Göttingen – Inspektion, TÜV, Reifenservice',
        description:
            'Ihre KFZ-Meisterwerkstatt in Göttingen seit 2005. Inspektion aller Marken, TÜV/HU/AU, Reifenservice, Bremsen und Unfallreparatur. 12 Mitarbeiter, faire Preise, Festpreisgarantie.',
        openGraph: {
            type: 'website',
            locale: 'de_DE',
            images: [
                {
                    url: '/images/og-image.jpg',
                    width: 1200,
                    height: 630,
                    alt: 'AutoTechnik Meier – KFZ-Werkstatt Göttingen',
                },
            ],
        },
    },
    schemaType: 'LocalBusiness',
    localKeywords: [
        'KFZ Werkstatt Göttingen',
        'Autowerkstatt Göttingen',
        'TÜV Göttingen',
        'Inspektion Göttingen',
        'Reifenwechsel Göttingen',
        'freie Werkstatt Göttingen',
        'Bremsenservice Göttingen',
        'Unfallreparatur Göttingen',
    ],
    googleVerification: '',
    serviceArea: { type: 'City', name: 'Göttingen' },
}
