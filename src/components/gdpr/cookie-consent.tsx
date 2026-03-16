'use client'

import { useEffect } from 'react'
import 'vanilla-cookieconsent/dist/cookieconsent.css'
import * as CookieConsent from 'vanilla-cookieconsent'

export function CookieConsentBanner() {
    useEffect(() => {
        CookieConsent.run({
            guiOptions: {
                consentModal: {
                    layout: 'box inline',
                    position: 'bottom left',
                },
                preferencesModal: {
                    layout: 'box',
                },
            },
            categories: {
                necessary: {
                    enabled: true,
                    readOnly: true,
                },
                analytics: {
                    enabled: false,
                    autoClear: {
                        cookies: [
                            { name: /^_ga/ },
                            { name: '_gid' },
                        ],
                    },
                },
                marketing: {
                    enabled: false,
                    autoClear: {
                        cookies: [
                            { name: /^_fb/ },
                        ],
                    },
                },
            },
            language: {
                default: 'de',
                translations: {
                    de: {
                        consentModal: {
                            title: '🍪 Cookie-Einstellungen',
                            description:
                                'Wir nutzen Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Einige sind notwendig, andere helfen uns, die Website zu verbessern.',
                            acceptAllBtn: 'Alle akzeptieren',
                            acceptNecessaryBtn: 'Nur notwendige',
                            showPreferencesBtn: 'Einstellungen verwalten',
                        },
                        preferencesModal: {
                            title: 'Cookie-Einstellungen',
                            acceptAllBtn: 'Alle akzeptieren',
                            acceptNecessaryBtn: 'Nur notwendige',
                            savePreferencesBtn: 'Auswahl speichern',
                            sections: [
                                {
                                    title: 'Notwendige Cookies',
                                    description:
                                        'Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden.',
                                    linkedCategory: 'necessary',
                                },
                                {
                                    title: 'Analyse-Cookies',
                                    description:
                                        'Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren. Alle Daten werden anonymisiert.',
                                    linkedCategory: 'analytics',
                                },
                                {
                                    title: 'Marketing-Cookies',
                                    description:
                                        'Diese Cookies werden verwendet, um Werbung relevanter für Sie zu gestalten.',
                                    linkedCategory: 'marketing',
                                },
                            ],
                        },
                    },
                },
            },
        })
    }, [])

    return null
}
