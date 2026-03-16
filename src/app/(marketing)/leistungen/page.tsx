import Link from 'next/link'
import * as LucideIcons from 'lucide-react'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { servicesConfig } from '@/config/services.config'
import { generateSeoMetadata } from '@/lib/seo'
import { SectionWrapper } from '@/components/layout/section-wrapper'

export const metadata = generateSeoMetadata({
    title: 'Leistungen',
    description:
        'Alle KFZ-Leistungen: Inspektion, TÜV/HU/AU, Reifenservice, Bremsen, Klima & Elektrik, Unfallreparatur. Meisterwerkstatt in Göttingen seit 2005.',
    path: '/leistungen',
})

export default function LeistungenPage() {
    return (
        <SectionWrapper>
            <div className="mb-14 text-center">
                <h1 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                    Unsere Leistungen
                </h1>
                <div className="mx-auto mb-4 h-1 w-16 bg-primary" />
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                    Von der Inspektion über den TÜV bis zur Unfallreparatur – als Meisterwerkstatt bieten
                    wir Ihnen alle KFZ-Leistungen aus einer Hand. Kompetent, zuverlässig und immer mit
                    Festpreisgarantie.
                </p>
            </div>

            <div className="grid gap-0 border-2 border-border md:grid-cols-2 lg:grid-cols-3">
                {servicesConfig.services.map((service) => {
                    const Icon =
                        (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[
                        service.icon
                        ] || LucideIcons.Briefcase
                    return (
                        <div
                            key={service.id}
                            className="group flex flex-col border-b border-r border-border bg-card p-8"
                        >
                            <div className="mb-4 flex h-14 w-14 items-center justify-center border-2 border-primary/30 bg-primary/5">
                                <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                            </div>
                            <h2 className="mb-2 font-heading text-xl font-bold uppercase tracking-wide">{service.name}</h2>
                            <div className="mb-4 h-0.5 w-8 bg-primary/30" />
                            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                                {service.shortDescription}
                            </p>
                            {service.features && service.features.length > 0 && (
                                <ul className="mb-6 space-y-2">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-sm">
                                            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-primary/30 bg-primary/5">
                                                <CheckCircle className="h-3 w-3 text-primary" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="mt-auto">
                                <Link
                                    href={`/leistungen/${service.slug}`}
                                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary transition-all duration-200 hover:gap-3"
                                >
                                    Mehr erfahren
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
        </SectionWrapper>
    )
}
