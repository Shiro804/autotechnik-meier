'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface Stat {
    value: string
    label: string
}

interface StatsProps {
    stats?: Stat[]
}

const defaultStats: Stat[] = [
    { value: '20+', label: 'Jahre Erfahrung' },
    { value: '12', label: 'KFZ-Fachkräfte' },
    { value: '5.000+', label: 'Zufriedene Kunden' },
    { value: '100%', label: 'Transparenz' },
]

export function Stats({ stats = defaultStats }: StatsProps) {
    return (
        <SectionWrapper background="muted">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        className="relative text-center"
                    >
                        <div className="mb-2 font-heading text-5xl font-bold uppercase tracking-tight text-foreground md:text-6xl">
                            {stat.value}
                        </div>
                        <div className="mx-auto mb-3 h-0.5 w-8 bg-primary" />
                        <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                            {stat.label}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    )
}
