'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Phone, Wrench } from 'lucide-react'
import { siteConfig } from '@/config/site.config'

interface HeroProps {
    variant?: 'default' | 'centered' | 'split'
    title?: string
    subtitle?: string
    description?: string
    ctaLabel?: string
    ctaHref?: string
}

export function Hero({
    variant = 'centered',
    title,
    subtitle,
    description,
    ctaLabel,
    ctaHref,
}: HeroProps) {
    const heading = title ?? 'Ihre KFZ-Meisterwerkstatt in Göttingen'
    const tagline =
        subtitle ?? 'Inspektion aller Marken · TÜV/HU/AU · Reifenservice · Unfallreparatur'
    const desc =
        description ??
        'Seit 2005 steht AutoTechnik Meier für faire Preise und transparente Diagnose. 12 Fachkräfte, modernste Technik und eine klare Ansage: Bei uns zahlen Sie nur, was wirklich nötig ist.'
    const cta = ctaLabel ?? 'Termin vereinbaren'
    const href = ctaHref ?? '/kontakt'

    if (variant === 'centered') {
        return (
            <section className="relative overflow-hidden bg-secondary px-4 py-24 md:py-32 lg:min-h-[90vh] lg:flex lg:items-center">
                {/* Blueprint grid background */}
                <div className="absolute inset-0 bg-blueprint opacity-30" />
                <div className="absolute inset-0 bg-grain" />

                {/* Dark overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

                <div className="relative z-10 mx-auto max-w-4xl text-center">
                    {/* Animated wrench icon */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.4, type: 'spring', stiffness: 200 }}
                        className="mb-8 inline-flex"
                    >
                        <div className="relative">
                            <Wrench className="h-12 w-12 text-primary animate-wrench" strokeWidth={1.5} />
                            <div className="absolute -inset-3 rounded-full border-2 border-primary/20" />
                        </div>
                    </motion.div>

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 1.5, rotate: -8 }}
                        animate={{ opacity: 1, scale: 1, rotate: -8 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="mb-8 inline-block"
                    >
                        <span className="inline-flex items-center gap-2 border-2 border-primary/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            Meisterwerkstatt seit 2005
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="mb-6 font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-7xl lg:text-8xl"
                    >
                        {heading}
                    </motion.h1>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                        className="mx-auto mb-6 h-1 w-24 origin-left bg-primary"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                        className="mb-4 text-base font-semibold uppercase tracking-widest text-primary md:text-lg"
                    >
                        {tagline}
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                        className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
                    >
                        {desc}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 }}
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <Link
                            href={href}
                            className="group inline-flex items-center gap-2 border-2 border-primary bg-primary px-8 py-4 text-base font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                        >
                            {cta}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a
                            href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                            className="group inline-flex items-center gap-2 border-2 border-white/30 px-8 py-4 text-base font-bold uppercase tracking-wider text-white transition-all duration-200 hover:border-white hover:bg-white/10"
                        >
                            <Phone className="h-4 w-4" />
                            0551 63 41 800
                        </a>
                    </motion.div>
                </div>
            </section>
        )
    }

    // Default variant
    return (
        <section className="relative overflow-hidden bg-secondary px-4 py-24 md:py-32">
            <div className="absolute inset-0 bg-blueprint opacity-30" />
            <div className="absolute inset-0 bg-grain" />

            <div className="relative z-10 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <span className="mb-6 inline-flex items-center gap-2 border-2 border-primary/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            Meisterwerkstatt seit 2005
                        </span>

                        <h1 className="mb-6 font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                            {heading}
                        </h1>

                        <div className="mb-6 h-1 w-24 bg-primary" />

                        <p className="mb-10 max-w-lg text-lg leading-relaxed text-white/70">{desc}</p>

                        <div className="flex flex-col gap-4 sm:flex-row">
                            <Link
                                href={href}
                                className="group inline-flex items-center justify-center gap-2 border-2 border-primary bg-primary px-8 py-4 font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                            >
                                {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <a
                                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 px-8 py-4 font-medium text-white transition-all duration-200 hover:border-white hover:bg-white/10"
                            >
                                <Phone className="h-4 w-4" /> Jetzt anrufen
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="aspect-[4/3] border-2 border-white/10 bg-gradient-to-br from-white/5 to-primary/10" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
