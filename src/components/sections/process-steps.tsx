'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface Step {
    number: string
    title: string
    description: string
}

interface ProcessStepsProps {
    title?: string
    subtitle?: string
    steps?: Step[]
}

const defaultSteps: Step[] = [
    { number: '01', title: 'Kostenlose Beratung', description: 'Sie schildern uns Ihr Anliegen – telefonisch, per E-Mail oder in unserer Badausstellung in Nürnberg. Wir klären erste Fragen und vereinbaren einen Ortstermin.' },
    { number: '02', title: 'Besichtigung & Angebot', description: 'Einer unserer Meister kommt zu Ihnen und nimmt alles genau auf. Das schriftliche Festpreisangebot erhalten Sie innerhalb von 3 Werktagen.' },
    { number: '03', title: 'Planung & Ausführung', description: 'Nach Auftragserteilung planen wir Ihr Projekt im Detail und führen alle Arbeiten mit eigenem Fachpersonal sauber und termingerecht durch.' },
    { number: '04', title: 'Übergabe & Gewährleistung', description: 'Sie nehmen das Ergebnis gemeinsam mit unserem Meister ab. Wir gewähren 5 Jahre Gewährleistung auf unsere Arbeiten.' },
]

export function ProcessSteps({
    title = 'So läuft Ihr Auftrag ab',
    subtitle = 'Von der ersten Anfrage bis zur Übergabe – transparent und verlässlich.',
    steps = defaultSteps,
}: ProcessStepsProps) {
    return (
        <SectionWrapper id="ablauf">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-4 h-1 w-16 bg-accent" />
                <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
            </div>
            <div className="relative mx-auto max-w-3xl">
                {/* Vertical line */}
                <div className="absolute left-7 top-0 hidden h-full w-0.5 bg-border md:block" />

                <div className="space-y-8">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.4 }}
                            className="flex gap-6"
                        >
                            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border-2 border-accent bg-accent font-heading text-base font-extrabold uppercase tracking-wider text-white">
                                {step.number}
                            </div>
                            <div className="pb-2 pt-2">
                                <h3 className="mb-1 font-heading text-xl font-bold uppercase tracking-wide">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    )
}
