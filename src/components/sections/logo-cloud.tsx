'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface LogoCloudProps {
    title?: string
    logos?: { name: string; image?: string }[]
}

const defaultLogos = [
    { name: 'Viessmann' },
    { name: 'Bosch Thermotechnik' },
    { name: 'GROHE' },
    { name: 'Hansgrohe' },
    { name: 'Geberit' },
]

export function LogoCloud({
    title = 'Unsere Markenpartner',
    logos = defaultLogos,
}: LogoCloudProps) {
    return (
        <SectionWrapper background="muted">
            <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
                {title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                {logos.map((logo, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.4 }}
                        className="flex h-12 items-center border-2 border-border bg-card px-6 text-sm font-bold uppercase tracking-wider text-muted-foreground"
                    >
                        {logo.name}
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    )
}
