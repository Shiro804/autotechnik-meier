'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface GalleryProps {
    title?: string
    subtitle?: string
    images?: { alt: string }[]
}

const defaultImages = [
    { alt: 'Badsanierung Nürnberg – modernes Bad nach Komplettsanierung' },
    { alt: 'Wärmepumpe Installation – Außengerät im Garten' },
    { alt: 'Badplanung 3D – Visualisierung vor der Sanierung' },
    { alt: 'Heizungsmodernisierung – neuer Brennwertkessel im Keller' },
    { alt: 'Sanitärinstallation Nürnberg – Rohrleitungsbau' },
    { alt: 'Barrierefreies Bad – bodenebene Dusche mit Haltegriffen' },
]

export function Gallery({
    title = 'Einblicke in unsere Arbeit',
    subtitle = 'Abgeschlossene Badsanierungen, Heizungsanlagen und Installationsprojekte aus Nürnberg und Umgebung.',
    images = defaultImages,
}: GalleryProps) {
    return (
        <SectionWrapper id="galerie">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-accent" />
                <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-1 border-2 border-border md:grid-cols-3">
                {images.map((img, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.97 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className="group relative aspect-square overflow-hidden border border-border/50 bg-muted"
                    >
                        <div className="flex h-full items-center justify-center p-4 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground transition-all duration-300 group-hover:scale-105 group-hover:text-foreground">
                            {img.alt}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    )
}
