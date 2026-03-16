'use client'

import { motion } from 'motion/react'
import { Award, ShieldCheck, Users, CheckCircle, HandCoins, Car } from 'lucide-react'

const badges = [
    { icon: Award, label: 'Meisterwerkstatt seit 2005' },
    { icon: ShieldCheck, label: 'TÜV direkt vor Ort' },
    { icon: Users, label: '12 Fachkräfte' },
    { icon: Car, label: 'Alle Marken' },
    { icon: CheckCircle, label: '20+ Jahre Erfahrung' },
    { icon: HandCoins, label: 'Festpreisgarantie' },
]

export function TrustBadges() {
    return (
        <section className="relative border-y-2 border-border bg-concrete-texture bg-background py-10 px-4">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {badges.map(({ icon: Icon, label }, i) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06, duration: 0.3 }}
                            className="flex flex-col items-center text-center gap-2.5"
                        >
                            <div className="flex h-14 w-14 items-center justify-center border-2 border-primary/30 bg-primary/5">
                                <Icon size={26} className="text-primary" strokeWidth={1.8} />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                                {label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
