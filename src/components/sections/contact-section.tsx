import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { ContactForm } from '@/components/forms/contact-form'

interface ContactSectionProps {
    title?: string
    subtitle?: string
}

export function ContactSection({
    title = 'Sprechen Sie uns an',
    subtitle = 'Ob Termin, Angebot oder Fragen zu Ihrem Fahrzeug – unser Team ist für Sie erreichbar. Wir antworten werktags innerhalb von 24 Stunden.',
}: ContactSectionProps) {
    return (
        <SectionWrapper id="kontakt" background="muted">
            <div className="grid gap-12 lg:grid-cols-2">
                <div>
                    <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                        {title}
                    </h2>
                    <div className="mb-4 h-1 w-16 bg-primary" />
                    <p className="mb-8 text-muted-foreground">{subtitle}</p>

                    <div className="space-y-4">
                        <a
                            href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                            className="group flex items-center gap-4 border-2 border-border bg-card p-5 transition-all duration-200 hover:border-primary cursor-pointer"
                        >
                            <div className="flex h-12 w-12 items-center justify-center border-2 border-primary/30 bg-primary/5 text-primary">
                                <Phone className="h-5 w-5" strokeWidth={1.8} />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Telefon</p>
                                <p className="font-semibold">{siteConfig.contact.phone}</p>
                            </div>
                        </a>

                        <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="group flex items-center gap-4 border-2 border-border bg-card p-5 transition-all duration-200 hover:border-primary cursor-pointer"
                        >
                            <div className="flex h-12 w-12 items-center justify-center border-2 border-primary/30 bg-primary/5 text-primary">
                                <Mail className="h-5 w-5" strokeWidth={1.8} />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">E-Mail</p>
                                <p className="font-semibold">{siteConfig.contact.email}</p>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 border-2 border-border bg-card p-5">
                            <div className="flex h-12 w-12 items-center justify-center border-2 border-primary/30 bg-primary/5 text-primary">
                                <MapPin className="h-5 w-5" strokeWidth={1.8} />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Adresse</p>
                                <p className="font-semibold">
                                    {siteConfig.contact.address.street}, {siteConfig.contact.address.zip}{' '}
                                    {siteConfig.contact.address.city}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 border-2 border-border bg-card p-5">
                            <div className="flex h-12 w-12 items-center justify-center border-2 border-primary/30 bg-primary/5 text-primary">
                                <Clock className="h-5 w-5" strokeWidth={1.8} />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Öffnungszeiten</p>
                                <p className="font-semibold">{siteConfig.hours.weekdays}</p>
                                {siteConfig.hours.saturday && (
                                    <p className="text-sm text-muted-foreground">{siteConfig.hours.saturday}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-2 border-border bg-card p-8">
                    <h3 className="mb-2 font-heading text-2xl font-bold uppercase tracking-wide">Nachricht senden</h3>
                    <div className="mb-6 h-0.5 w-10 bg-primary" />
                    <ContactForm />
                </div>
            </div>
        </SectionWrapper>
    )
}
