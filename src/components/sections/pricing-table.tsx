'use client'

import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface PriceItem {
    service: string
    price: string
    note?: string
    features?: string[]
    highlighted?: boolean
}

const priceItems: PriceItem[] = [
    {
        service: 'Inspektion klein',
        price: 'ab 189 €',
        note: 'inkl. Ölwechsel',
        features: ['Ölwechsel & Filter', 'Sichtprüfung', 'Digitales Serviceheft'],
    },
    {
        service: 'HU & AU (TÜV)',
        price: 'ab 119 €',
        note: 'inkl. Vorab-Check',
        features: ['Hauptuntersuchung', 'Abgasuntersuchung', 'Vorab-Check auf Mängel'],
        highlighted: true,
    },
    {
        service: 'Reifenwechsel',
        price: 'ab 39 €',
        note: '4 Reifen inkl. Wuchten',
        features: ['Radmontage', 'Auswuchten', 'Profiltiefe prüfen'],
    },
    {
        service: 'Klimaservice',
        price: 'ab 69 €',
        note: 'inkl. Kältemittel',
        features: ['Klimaanlage prüfen', 'Kältemittel nachfüllen', 'Innenraumfilter'],
    },
]

export function PricingTable() {
    return (
        <SectionWrapper background="default" id="preise">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                    Faire Festpreise
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-primary" />
                <p className="mx-auto max-w-2xl text-muted-foreground">
                    Transparente Preise ohne Überraschungen. Den genauen Preis für Ihr Fahrzeug erhalten Sie vorab als verbindliches Festpreisangebot.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {priceItems.map((item, i) => (
                    <motion.div
                        key={item.service}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        className={`flex flex-col border-2 bg-card p-6 transition-all duration-200 hover:border-primary ${
                            item.highlighted
                                ? 'border-primary ring-2 ring-primary/20'
                                : 'border-border'
                        }`}
                    >
                        {item.highlighted && (
                            <span className="mb-3 inline-block self-start border border-primary/30 bg-primary/5 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                Beliebt
                            </span>
                        )}
                        <h3 className="mb-1 font-heading text-lg font-bold uppercase tracking-wide">
                            {item.service}
                        </h3>
                        <div className="mb-1 font-heading text-3xl font-bold text-primary">
                            {item.price}
                        </div>
                        {item.note && (
                            <p className="mb-4 text-xs font-medium text-muted-foreground">{item.note}</p>
                        )}
                        <div className="mb-4 h-px bg-border" />
                        {item.features && (
                            <ul className="space-y-2">
                                {item.features.map((f) => (
                                    <li key={f} className="flex items-center gap-2 text-sm">
                                        <div className="flex h-4 w-4 shrink-0 items-center justify-center border border-primary/30 bg-primary/5">
                                            <Check className="h-3 w-3 text-primary" />
                                        </div>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </motion.div>
                ))}
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground">
                Alle Preise inkl. MwSt. Individuelle Festpreisangebote für Ihr Fahrzeug erhalten Sie nach Diagnose.
            </p>
        </SectionWrapper>
    )
}
