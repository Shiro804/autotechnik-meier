import Link from 'next/link'
import { Phone, Mail, MapPin, Award } from 'lucide-react'
import { navigationConfig } from '@/config/navigation.config'
import { siteConfig } from '@/config/site.config'

export function Footer() {
    return (
        <footer className="relative border-t-2 border-border bg-charcoal text-background">
            <div className="absolute inset-0 bg-blueprint opacity-10" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div>
                        <div className="mb-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center border-2 border-primary bg-primary text-[9px] font-extrabold uppercase tracking-wider text-white">
                                    KFZ
                                </div>
                                <div>
                                    <p className="font-heading text-xl font-bold uppercase tracking-wider">
                                        AutoTechnik
                                    </p>
                                </div>
                            </div>
                            <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] opacity-40">
                                Meisterwerkstatt seit 2005
                            </p>
                        </div>

                        <div className="mb-6 inline-flex items-center gap-2 border border-primary/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                            <Award className="h-3.5 w-3.5" />
                            KFZ-Meisterbetrieb
                        </div>

                        <div className="space-y-3 text-sm opacity-60">
                            <a
                                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                                className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-100 cursor-pointer"
                            >
                                <Phone className="h-4 w-4 shrink-0" />
                                0551 63 41 800
                            </a>
                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-100 cursor-pointer"
                            >
                                <Mail className="h-4 w-4 shrink-0" />
                                {siteConfig.contact.email}
                            </a>
                            <p className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                {siteConfig.contact.address.street},{' '}
                                {siteConfig.contact.address.zip}{' '}
                                {siteConfig.contact.address.city}
                            </p>
                        </div>
                    </div>

                    {/* Footer Nav Columns */}
                    {navigationConfig.footerNav.columns.map((col) => (
                        <div key={col.title}>
                            <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                                {col.title}
                            </h4>
                            <ul className="space-y-3">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm opacity-60 transition-opacity duration-200 hover:opacity-100"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
                    <p className="text-sm opacity-40">
                        &copy; 2026 AutoTechnik Meier GmbH. Alle Rechte vorbehalten.
                    </p>
                    <div className="flex gap-6 text-sm opacity-40">
                        <Link href="/impressum" className="transition-opacity duration-200 hover:opacity-100">
                            Impressum
                        </Link>
                        <Link href="/datenschutz" className="transition-opacity duration-200 hover:opacity-100">
                            Datenschutz
                        </Link>
                        <Link href="/agb" className="transition-opacity duration-200 hover:opacity-100">
                            AGB
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
