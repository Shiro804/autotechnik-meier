import { generateSeoMetadata } from '@/lib/seo'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { ContactForm } from '@/components/forms/contact-form'
import { ServiceAreaMap } from '@/components/sections/service-area-map'

export const metadata = generateSeoMetadata({
    title: 'Kontakt | AutoTechnik Meier Göttingen',
    description:
        'Kontaktieren Sie AutoTechnik Meier in Göttingen. Tel: 0551 63 41 800, E-Mail: service@autotechnik-meier.de. Industriestraße 8, 37079 Göttingen.',
    path: '/kontakt',
})

export default function KontaktPage() {
    return (
        <section className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h1 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                    Kontakt – Wir sind für Sie da
                </h1>
                <div className="mb-4 h-1 w-16 bg-primary" />
                <p className="mb-12 max-w-2xl text-lg text-muted-foreground">
                    Ob Termin für eine Inspektion, Fragen zu einer Reparatur oder ein unverbindliches
                    Angebot – schreiben Sie uns oder rufen Sie direkt an.
                </p>

                <div className="grid gap-12 lg:grid-cols-2">
                    {/* Kontaktformular */}
                    <div>
                        <h2 className="mb-2 font-heading text-xl font-bold uppercase tracking-wide">
                            Nachricht senden
                        </h2>
                        <div className="mb-6 h-0.5 w-8 bg-primary/30" />
                        <div className="border-2 border-border bg-card p-6">
                            <ContactForm />
                        </div>
                    </div>

                    {/* Kontaktdaten */}
                    <div>
                        <h2 className="mb-2 font-heading text-xl font-bold uppercase tracking-wide">
                            Kontaktdaten
                        </h2>
                        <div className="mb-6 h-0.5 w-8 bg-primary/30" />

                        <div className="space-y-5">
                            {[
                                { icon: MapPin, label: 'Adresse', value: 'Industriestraße 8, 37079 Göttingen', href: undefined },
                                { icon: Phone, label: 'Telefon', value: '0551 63 41 800', href: 'tel:+4955163418000' },
                                { icon: Mail, label: 'E-Mail', value: 'service@autotechnik-meier.de', href: 'mailto:service@autotechnik-meier.de' },
                            ].map(({ icon: Icon, label, value, href }) => (
                                <div key={label} className="flex items-start gap-4">
                                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-primary/30 bg-primary/5">
                                        <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
                                        {href ? (
                                            <a
                                                href={href}
                                                className="font-semibold text-primary hover:underline"
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="font-semibold text-foreground">{value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Öffnungszeiten */}
                        <div className="mt-8">
                            <div className="flex items-start gap-4">
                                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-primary/30 bg-primary/5">
                                    <Clock className="h-5 w-5 text-primary" strokeWidth={1.8} />
                                </div>
                                <div>
                                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Öffnungszeiten</p>
                                    <ul className="space-y-1 text-foreground">
                                        <li>Mo–Fr: 7:30–18:00 Uhr</li>
                                        <li>Sa: 8:00–13:00 Uhr</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Karte */}
                        <div id="karte" className="mt-8">
                            <ServiceAreaMap />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
