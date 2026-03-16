'use client'

import { motion } from 'motion/react'
import { Mail, Award } from 'lucide-react'
import { teamConfig } from '@/config/team.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface TeamGridProps {
    title?: string
    subtitle?: string
}

export function TeamGrid({
    title = 'Das Team hinter Brückner',
    subtitle = 'Drei Meister und 14 erfahrene Fachkräfte arbeiten täglich daran, dass Ihre Heizung läuft, Ihr Bad strahlt und der Notfall schnell behoben ist.',
}: TeamGridProps) {
    return (
        <SectionWrapper id="team">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-accent" />
                <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {teamConfig.members.map((member, i) => (
                    <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.4 }}
                        className="card-workshop overflow-hidden border-2 border-border bg-card"
                    >
                        {/* Portrait area with initial */}
                        <div className="relative aspect-[4/3] bg-muted">
                            <div className="flex h-full items-center justify-center font-heading text-7xl font-extrabold text-border">
                                {member.name.charAt(0)}
                            </div>
                            {/* Meister badge overlay */}
                            {member.role.includes('Meister') && (
                                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 border-2 border-accent bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                                    <Award className="h-3 w-3" />
                                    Meister
                                </div>
                            )}
                            {/* Since badge */}
                            {member.since && (
                                <div className="absolute left-3 top-3 border border-background/30 bg-charcoal/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                                    Seit {member.since}
                                </div>
                            )}
                        </div>
                        <div className="p-6">
                            <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-card-foreground">
                                {member.name}
                            </h3>
                            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">
                                {member.role}
                            </p>
                            <div className="mb-4 h-0.5 w-8 bg-accent/30" />
                            <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                            {teamConfig.showEmail && member.email && (
                                <a
                                    href={`mailto:${member.email}`}
                                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors duration-200 hover:text-accent/80 cursor-pointer"
                                >
                                    <Mail className="h-4 w-4" /> {member.email}
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    )
}
