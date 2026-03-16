'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { servicesConfig } from '@/config/services.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface ServicesGridProps {
    title?: string
    subtitle?: string
}

export function ServicesGrid({
    title = 'Unsere Leistungen',
    subtitle = 'Von der Inspektion über TÜV und Reifenservice bis zur Unfallreparatur – Ihr KFZ-Partner für alle Anliegen in Göttingen und Umgebung.',
}: ServicesGridProps) {
    return (
        <SectionWrapper id="leistungen">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-primary" />
                <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
            </div>

            <div className="grid gap-0 border-2 border-border md:grid-cols-2 lg:grid-cols-3">
                {servicesConfig.services.map((service, i) => {
                    const IconComponent =
                        (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[
                        service.icon
                        ] || LucideIcons.Briefcase

                    return (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.3 }}
                        >
                            <Link
                                href={`/leistungen/${service.slug}`}
                                className="group relative flex h-full flex-col border-b border-r border-border bg-card p-8 transition-all duration-200 hover:bg-muted/50 md:p-10"
                            >
                                <span className="absolute right-6 top-6 font-heading text-6xl font-bold text-border/60 md:text-7xl">
                                    {String(i + 1).padStart(2, '0')}
                                </span>

                                <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center border-2 border-primary/30 bg-primary/5 text-primary">
                                    <IconComponent className="h-7 w-7" strokeWidth={1.5} />
                                </div>

                                <h3 className="relative z-10 mb-3 font-heading text-xl font-bold uppercase tracking-wide text-card-foreground md:text-2xl">
                                    {service.name}
                                </h3>

                                <p className="relative z-10 mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                                    {service.shortDescription}
                                </p>

                                <span className="relative z-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary transition-all duration-200 group-hover:gap-3">
                                    Mehr erfahren
                                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                                </span>

                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        </motion.div>
                    )
                })}
            </div>
        </SectionWrapper>
    )
}
