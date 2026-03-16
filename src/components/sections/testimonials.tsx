'use client'

import { motion } from 'motion/react'
import { Star, Quote } from 'lucide-react'
import { testimonialsConfig } from '@/config/testimonials.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface TestimonialsProps {
    title?: string
}

export function Testimonials({
    title = 'Das sagen unsere Kunden',
}: TestimonialsProps) {
    return (
        <SectionWrapper background="muted" id="testimonials">
            <div className="mb-14 text-center">
                <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                    {title}
                </h2>
                <div className="mx-auto mb-5 h-1 w-16 bg-primary" />
                <div className="flex items-center justify-center gap-3">
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className="h-5 w-5 fill-primary text-primary"
                            />
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">
                        {testimonialsConfig.averageRating} / 5 ({testimonialsConfig.totalReviews} Bewertungen)
                    </span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {testimonialsConfig.testimonials.slice(0, 3).map((t, i) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        className="card-workshop border-2 border-border bg-card p-8"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <Quote className="h-8 w-8 text-primary/30" strokeWidth={1.5} />
                            <div className="flex">
                                {[...Array(t.rating)].map((_, j) => (
                                    <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                                ))}
                            </div>
                        </div>
                        <p className="mb-6 text-sm leading-relaxed text-card-foreground">{t.text}</p>
                        <div className="border-t-2 border-border pt-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center border-2 border-primary/20 bg-primary/5 font-heading text-base font-bold text-primary">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-card-foreground">{t.name}</p>
                                    {t.role && (
                                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {t.role}
                                            {t.company && ` – ${t.company}`}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    )
}
