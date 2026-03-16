'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Wrench } from 'lucide-react'
import { navigationConfig } from '@/config/navigation.config'

interface CtaBannerProps {
    title?: string
    subtitle?: string
    ctaLabel?: string
    ctaHref?: string
}

export function CtaBanner({
    title = 'Ihr Fahrzeug in Meisterhänden',
    subtitle = 'Vereinbaren Sie jetzt einen Termin. Wir melden uns innerhalb von 24 Stunden bei Ihnen.',
    ctaLabel,
    ctaHref,
}: CtaBannerProps) {
    const label = ctaLabel || navigationConfig.ctaButton.label
    const href = ctaHref || navigationConfig.ctaButton.href

    return (
        <section className="relative overflow-hidden bg-secondary py-20 md:py-24">
            <div className="absolute inset-0 bg-blueprint opacity-20" />
            <div className="absolute inset-0 bg-grain" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="relative z-10 mx-auto max-w-3xl px-4 text-center"
            >
                <div className="mb-8 inline-flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/20" style={{ minWidth: 40 }} />
                    <Wrench className="h-6 w-6 text-primary" strokeWidth={1.5} />
                    <div className="h-px flex-1 bg-white/20" style={{ minWidth: 40 }} />
                </div>

                <h2 className="mb-4 font-heading text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
                    {title}
                </h2>

                <div className="mx-auto mb-6 h-1 w-16 bg-primary" />

                <p className="mb-10 text-lg text-white/70">{subtitle}</p>

                <Link
                    href={href}
                    className="group inline-flex items-center gap-2 border-2 border-primary bg-primary px-10 py-5 text-base font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                >
                    {label}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
            </motion.div>
        </section>
    )
}
