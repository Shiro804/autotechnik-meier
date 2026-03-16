import type { ServicesConfig } from '@/types'

export const servicesConfig: ServicesConfig = {
    services: [
        {
            id: 'inspektion',
            slug: 'inspektion-wartung',
            name: 'Inspektion & Wartung',
            shortDescription:
                'Herstellergerechte Inspektionen aller Marken, digitales Serviceheft und Festpreisgarantie. Damit Ihr Fahrzeug zuverlässig bleibt.',
            description:
                'Wir führen Inspektionen nach Herstellervorgaben für alle Marken durch – mit Originalteilen oder gleichwertigen Qualitätsteilen. Ihr digitales Serviceheft wird gepflegt, die Garantie bleibt erhalten. Festpreisgarantie inklusive.',
            icon: 'ClipboardCheck',
            features: [
                'Herstellergerechte Inspektion aller Marken',
                'Digitales Serviceheft',
                'Festpreisgarantie',
                'Ölwechsel & Filterwechsel',
                'Flüssigkeiten-Check komplett',
            ],
            seoTitle: 'Inspektion & Wartung Göttingen | AutoTechnik Meier',
            seoDescription:
                'Inspektion in Göttingen für alle Marken. Herstellergerecht, Festpreisgarantie, digitales Serviceheft. AutoTechnik Meier – seit 2005.',
        },
        {
            id: 'tuev',
            slug: 'hu-au-tuev',
            name: 'HU & AU (TÜV)',
            shortDescription:
                'Hauptuntersuchung und Abgasuntersuchung direkt bei uns – ohne Umweg über die Prüfstelle. Express-Termin möglich.',
            description:
                'Die Hauptuntersuchung (HU) und Abgasuntersuchung (AU) erledigen Sie bequem bei uns in der Werkstatt. Unser Prüfingenieur kommt regelmäßig ins Haus. Express-Termine sind bei Verfügbarkeit am selben Tag möglich.',
            icon: 'ShieldCheck',
            features: [
                'HU und AU vor Ort',
                'Keine Wartezeit an der Prüfstelle',
                'Express-Termin am selben Tag möglich',
                'Vorab-Check auf Mängel',
                'Sofortige Nachbesserung bei Kleinigkeiten',
            ],
            seoTitle: 'TÜV / HU & AU Göttingen | AutoTechnik Meier',
            seoDescription:
                'TÜV in Göttingen direkt in der Werkstatt. Hauptuntersuchung und Abgasuntersuchung ohne Wartezeit. Express-Termin möglich. AutoTechnik Meier.',
        },
        {
            id: 'reifen',
            slug: 'reifen-raeder',
            name: 'Reifen & Räder',
            shortDescription:
                'Reifenwechsel, Einlagerung, Auswuchten und Neureifen aller Premiummarken. Schnell, günstig, professionell.',
            description:
                'Ob saisonaler Reifenwechsel, professionelles Auswuchten oder Neureifen – wir bieten den kompletten Reifenservice. Einlagerung in unserem klimatisierten Reifenlager inklusive Zustandsprüfung.',
            icon: 'Circle',
            features: [
                'Saisonaler Reifenwechsel',
                'Professionelles Auswuchten',
                'Reifeneinlagerung',
                'Neureifen aller Premiummarken',
                'Reifendruckkontrollsystem (RDKS)',
            ],
            seoTitle: 'Reifenwechsel & Reifenservice Göttingen | AutoTechnik Meier',
            seoDescription:
                'Reifenwechsel in Göttingen: Wechsel, Einlagerung, Auswuchten und Neureifen. Faire Preise, schneller Service. AutoTechnik Meier.',
        },
        {
            id: 'bremsen',
            slug: 'bremsenservice',
            name: 'Bremsenservice',
            shortDescription:
                'Bremsbeläge, Scheiben, Flüssigkeit – Sicherheit hat Vorrang. Kostenloser Brems-Check bei jeder Inspektion.',
            description:
                'Ihre Bremsen sind das wichtigste Sicherheitssystem am Fahrzeug. Wir prüfen, warten und reparieren Bremsanlagen aller Marken. Bremsbeläge, Bremsscheiben, Bremssättel und Bremsflüssigkeit – alles aus einer Hand.',
            icon: 'Disc',
            features: [
                'Bremsbeläge und Bremsscheiben',
                'Bremssättel-Überholung',
                'Bremsflüssigkeitswechsel',
                'Kostenloser Brems-Check',
                'Feststellbremse / Handbremse',
            ],
            seoTitle: 'Bremsenservice Göttingen | AutoTechnik Meier',
            seoDescription:
                'Bremsenservice in Göttingen: Beläge, Scheiben, Flüssigkeit. Kostenloser Brems-Check. Sicherheit hat Vorrang. AutoTechnik Meier.',
        },
        {
            id: 'klima',
            slug: 'klima-elektrik',
            name: 'Klima & Elektrik',
            shortDescription:
                'Klimaanlagen-Service, Diagnose und Steuergeräte-Programmierung. Modernste Diagnosetechnik für alle Fahrzeuge.',
            description:
                'Vom Klimaanlagen-Service über die Fahrzeugelektrik bis zur Steuergeräte-Programmierung: Unsere KFZ-Mechatroniker arbeiten mit modernster Diagnosetechnik. Fehlerspeicher auslesen, Sensoren prüfen, Elektronik instand setzen.',
            icon: 'Thermometer',
            features: [
                'Klimaanlagen-Wartung & Befüllung',
                'Fehlerspeicher auslesen & löschen',
                'Steuergeräte-Diagnose',
                'Batterie-Check & -Wechsel',
                'Beleuchtungs-Check',
            ],
            seoTitle: 'Klima & Elektrik Service Göttingen | AutoTechnik Meier',
            seoDescription:
                'Klimaservice und KFZ-Elektrik in Göttingen. Modernste Diagnose, Steuergeräte-Programmierung. AutoTechnik Meier – freie Werkstatt.',
        },
        {
            id: 'unfall',
            slug: 'unfallreparatur-lack',
            name: 'Unfallreparatur & Lack',
            shortDescription:
                'Karosseriearbeiten, Smart Repair und Lackierung in Erstausrüsterqualität. Von der Delle bis zum Totalschaden.',
            description:
                'Nach einem Unfall oder bei Lackschäden sind wir Ihr Partner. Karosseriearbeiten, Smart Repair für kleine Schäden und professionelle Lackierung in Erstausrüsterqualität. Wir wickeln auch die Kommunikation mit der Versicherung für Sie ab.',
            icon: 'PaintBucket',
            features: [
                'Karosserie-Instandsetzung',
                'Smart Repair (Dellen, Kratzer)',
                'Lackierung in Erstausrüsterqualität',
                'Versicherungsabwicklung',
                'Unfallgutachten-Koordination',
            ],
            seoTitle: 'Unfallreparatur & Lackierung Göttingen | AutoTechnik Meier',
            seoDescription:
                'Unfallreparatur in Göttingen: Karosserie, Smart Repair, Lackierung. Versicherungsabwicklung inklusive. AutoTechnik Meier.',
        },
    ],
}
