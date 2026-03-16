import { generateSeoMetadata } from '@/lib/seo'
import { legalConfig } from '@/config/legal.config'
import { siteConfig } from '@/config/site.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'

export const metadata = generateSeoMetadata({
    title: 'Impressum',
    path: '/impressum',
    noIndex: true,
})

export default function ImpressumPage() {
    const { impressum } = legalConfig
    const commaIdx = impressum.address.indexOf(', ')
    const street = commaIdx >= 0 ? impressum.address.substring(0, commaIdx) : impressum.address
    const cityLine = commaIdx >= 0 ? impressum.address.substring(commaIdx + 2) : ''

    return (
        <SectionWrapper>
            <div className="mx-auto max-w-3xl">
                <h1 className="mb-8 font-heading text-4xl font-bold">Impressum</h1>
                <div className="space-y-6 text-muted-foreground">
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">Angaben gemäß § 5 TMG</h2>
                        <p>{impressum.responsible}</p>
                        <p>{siteConfig.company.legalName}</p>
                        <p>{street}</p>
                        <p>{cityLine}</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">Kontakt</h2>
                        <p>
                            Telefon:{' '}
                            <a
                                href={`tel:${impressum.phone.replace(/\s/g, '')}`}
                                className="hover:text-primary transition-colors"
                            >
                                {impressum.phone}
                            </a>
                        </p>
                        <p>
                            E-Mail:{' '}
                            <a
                                href={`mailto:${impressum.email}`}
                                className="hover:text-primary transition-colors"
                            >
                                {impressum.email}
                            </a>
                        </p>
                    </div>
                    {impressum.taxId && (
                        <div>
                            <h2 className="mb-2 text-lg font-semibold text-foreground">Umsatzsteuer-ID</h2>
                            <p>
                                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                            </p>
                            <p>{impressum.taxId}</p>
                        </div>
                    )}
                    {impressum.registerCourt && (
                        <div>
                            <h2 className="mb-2 text-lg font-semibold text-foreground">Handelsregister</h2>
                            <p>Registergericht: {impressum.registerCourt}</p>
                            <p>Registernummer: {impressum.registerNumber}</p>
                        </div>
                    )}
                    {impressum.profession && (
                        <div>
                            <h2 className="mb-2 text-lg font-semibold text-foreground">
                                Berufsbezeichnung und berufsrechtliche Regelungen
                            </h2>
                            <p>Berufsbezeichnung: {impressum.profession}</p>
                            {impressum.supervisoryAuthority && (
                                <p>Zuständige Kammer: {impressum.supervisoryAuthority}</p>
                            )}
                            <p>Verliehen in: Deutschland</p>
                        </div>
                    )}
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">Streitschlichtung</h2>
                        <p>
                            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung
                            (OS) bereit:{' '}
                            <a
                                href="https://ec.europa.eu/consumers/odr/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-primary transition-colors"
                            >
                                https://ec.europa.eu/consumers/odr/
                            </a>
                        </p>
                        <p className="mt-2">
                            Wir sind nicht bereit oder verpflichtet, an
                            Streitbeilegungsverfahren vor einer
                            Verbraucherschlichtungsstelle teilzunehmen.
                        </p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
