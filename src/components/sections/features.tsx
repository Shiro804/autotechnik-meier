'use client'

import { motion } from 'motion/react'
import * as LucideIcons from 'lucide-react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface Feature {
    icon: string
    title: string
    description: string
}

interface FeaturesProps {
    title?: string
    subtitle?: string
    features?: Feature[]
}

const defaultFeatures: Feature[] = [
    { icon: 'Shield', title: 'Festpreisgarantie', description: 'Kein Preisschock nach der Arbeit. Wir nennen Ihnen vor Beginn den Festpreis – und halten ihn ein. Immer.' },
    { icon: 'Clock', title: 'Pünktliche Fertigstellung', description: 'Unsere Projekte werden termingerecht abgeschlossen. Wenn wir 14 Tage sagen, meinen wir 14 Tage – nicht mehr.' },
    { icon: 'Award', title: 'Drei Meister im Betrieb', description: 'Mit drei SHK-Meistern haben wir für jedes Projekt die richtige Fachkompetenz. Kein Subunternehmer, nur eigenes Personal.' },
    { icon: 'Users', title: '14 eigene Fachkräfte', description: 'Alle 14 Mitarbeiter gehören fest zum Brückner-Team. Das sichert gleichbleibende Qualität und Verlässlichkeit auf jeder Baustelle.' },
    { icon: 'Zap', title: '24h-Notdienst', description: 'Rohrbruch um Mitternacht? Unser Notdienst ist 365 Tage im Jahr erreichbar und in 60 Minuten bei Ihnen in Nürnberg.' },
    { icon: 'Heart', title: 'Seit 1987 in Nürnberg', description: 'Über 35 Jahre Erfahrung in der Region. Viele Kunden kommen aus Empfehlungen – das zeigt, dass wir es richtig machen.' },
]

export function Features({
    title = 'Warum Brückner Meisterbetrieb?',
    subtitle = 'Drei Meister, 14 Mitarbeiter, Festpreisgarantie – das sind unsere Versprechen an Sie.',
    features = defaultFeatures,
}: FeaturesProps) {
    return (
        <SectionWrapper id="features">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-accent" />
                <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {features.map((f, i) => {
                    const Icon =
                        (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[f.icon] ||
                        LucideIcons.Star
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.4 }}
                            className="flex gap-5"
                        >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-accent/30 bg-accent/5 text-accent">
                                <Icon className="h-6 w-6" strokeWidth={1.8} />
                            </div>
                            <div>
                                <h3 className="mb-1 font-heading text-lg font-bold uppercase tracking-wide">
                                    {f.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </SectionWrapper>
    )
}
