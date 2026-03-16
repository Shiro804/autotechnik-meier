import type { NavigationConfig } from '@/types'

export const navigationConfig: NavigationConfig = {
    mainNav: [
        { label: 'Startseite', href: '/' },
        {
            label: 'Leistungen',
            href: '/leistungen',
            children: [
                { label: 'Inspektion & Wartung', href: '/leistungen/inspektion-wartung' },
                { label: 'HU & AU (TÜV)', href: '/leistungen/hu-au-tuev' },
                { label: 'Reifen & Räder', href: '/leistungen/reifen-raeder' },
                { label: 'Bremsenservice', href: '/leistungen/bremsenservice' },
                { label: 'Klima & Elektrik', href: '/leistungen/klima-elektrik' },
                { label: 'Unfallreparatur & Lack', href: '/leistungen/unfallreparatur-lack' },
            ],
        },
        { label: 'Über uns', href: '/ueber-uns' },
        { label: 'Blog', href: '/blog' },
        { label: 'Kontakt', href: '/kontakt' },
    ],
    footerNav: {
        columns: [
            {
                title: 'Leistungen',
                links: [
                    { label: 'Inspektion & Wartung', href: '/leistungen/inspektion-wartung' },
                    { label: 'HU & AU (TÜV)', href: '/leistungen/hu-au-tuev' },
                    { label: 'Reifen & Räder', href: '/leistungen/reifen-raeder' },
                    { label: 'Bremsenservice', href: '/leistungen/bremsenservice' },
                    { label: 'Klima & Elektrik', href: '/leistungen/klima-elektrik' },
                    { label: 'Unfallreparatur & Lack', href: '/leistungen/unfallreparatur-lack' },
                ],
            },
            {
                title: 'Unternehmen',
                links: [
                    { label: 'Über uns', href: '/ueber-uns' },
                    { label: 'Blog & Ratgeber', href: '/blog' },
                    { label: 'Kontakt aufnehmen', href: '/kontakt' },
                ],
            },
            {
                title: 'Rechtliches',
                links: [
                    { label: 'Impressum', href: '/impressum' },
                    { label: 'Datenschutzerklärung', href: '/datenschutz' },
                    { label: 'AGB', href: '/agb' },
                ],
            },
        ],
    },
    ctaButton: {
        label: 'Termin vereinbaren',
        href: '/kontakt',
    },
}
