import { generateSeoMetadata } from '@/lib/seo'
import { legalConfig } from '@/config/legal.config'
import { SectionWrapper } from '@/components/layout/section-wrapper'

export const metadata = generateSeoMetadata({
    title: 'Datenschutzerklärung | AutoTechnik Meier Göttingen',
    description:
        'Datenschutzerklärung der AutoTechnik Meier GmbH gemäß DSGVO. Informationen zur Verarbeitung personenbezogener Daten auf unserer Website.',
    path: '/datenschutz',
    noIndex: true,
})

export default function DatenschutzPage() {
    const { impressum, datenschutz } = legalConfig

    return (
        <SectionWrapper>
            <div className="mx-auto max-w-3xl">
                <h1 className="mb-8 font-heading text-4xl font-bold">Datenschutzerklärung</h1>

                <div className="space-y-10 text-muted-foreground">
                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">1. Verantwortlicher</h2>
                        <p className="mb-3">
                            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und anderer nationaler
                            Datenschutzgesetze sowie sonstiger datenschutzrechtlicher Bestimmungen ist:
                        </p>
                        <address className="not-italic">
                            <strong className="text-foreground">{impressum.responsible}</strong>
                            <br />
                            AutoTechnik Meier GmbH
                            <br />
                            Industriestraße 8
                            <br />
                            37079 Göttingen
                            <br />
                            Telefon:{' '}
                            <a href={`tel:${impressum.phone.replace(/\s/g, '')}`} className="text-primary hover:underline">
                                {impressum.phone}
                            </a>
                            <br />
                            E-Mail:{' '}
                            <a href={`mailto:${impressum.email}`} className="text-primary hover:underline">
                                {impressum.email}
                            </a>
                        </address>
                        {datenschutz.dataProtectionOfficer && (
                            <p className="mt-3">
                                <strong className="text-foreground">Datenschutzbeauftragter:</strong>{' '}
                                {datenschutz.dataProtectionOfficer}
                            </p>
                        )}
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">2. Ihre Rechte</h2>
                        <p className="mb-3">
                            Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer gespeicherten personenbezogenen Daten:
                        </p>
                        <ul className="mb-3 list-inside list-disc space-y-2">
                            <li><strong className="text-foreground">Auskunftsrecht</strong> (Art. 15 DSGVO)</li>
                            <li><strong className="text-foreground">Berichtigungsrecht</strong> (Art. 16 DSGVO)</li>
                            <li><strong className="text-foreground">Recht auf Löschung</strong> (Art. 17 DSGVO)</li>
                            <li><strong className="text-foreground">Recht auf Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)</li>
                            <li><strong className="text-foreground">Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
                            <li><strong className="text-foreground">Widerspruchsrecht</strong> (Art. 21 DSGVO)</li>
                        </ul>
                        <p className="mb-3">
                            Zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{' '}
                            <a href={`mailto:${impressum.email}`} className="text-primary hover:underline">{impressum.email}</a>
                        </p>
                        <p>
                            Darüber hinaus haben Sie das Recht, sich bei der zuständigen Datenschutz-Aufsichtsbehörde
                            zu beschweren. Die für uns zuständige Aufsichtsbehörde ist die{' '}
                            <strong className="text-foreground">
                                Landesbeauftragte für den Datenschutz Niedersachsen
                            </strong>
                            , Prinzenstraße 5, 30159 Hannover,{' '}
                            <a href="https://www.lfd.niedersachsen.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                www.lfd.niedersachsen.de
                            </a>.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">3. Datenerfassung auf unserer Website</h2>
                        <h3 className="mb-2 text-base font-semibold text-foreground">Server-Logfiles</h3>
                        <p className="mb-4">
                            Beim Aufruf unserer Website überträgt Ihr Browser automatisch Daten an den Webserver. Diese
                            sogenannten Server-Logfiles enthalten: aufgerufene Seite, Datum und Uhrzeit des Zugriffs,
                            übertragene Datenmenge, Browsertyp und -version, Betriebssystem sowie IP-Adresse (anonymisiert).
                            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Logfiles werden nach 7 Tagen gelöscht.
                        </p>
                        <h3 className="mb-2 text-base font-semibold text-foreground">Cookies</h3>
                        <p>
                            Unsere Website verwendet Cookies. Wir unterscheiden zwischen technisch notwendigen Cookies und
                            optionalen Cookies, die nur nach Ihrer ausdrücklichen Einwilligung gesetzt werden.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">4. Kontaktformular</h2>
                        <p className="mb-3">
                            Wenn Sie uns über das Kontaktformular eine Nachricht senden, werden Ihre Daten (Name,
                            E-Mail-Adresse, Telefonnummer, Betreff und Nachricht) zur Bearbeitung Ihrer Anfrage gespeichert.
                        </p>
                        <p className="mb-3">
                            <strong className="text-foreground">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO
                            (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
                        </p>
                        <p>
                            <strong className="text-foreground">Speicherdauer:</strong> Die Daten werden gelöscht, sobald
                            die Speicherung nicht mehr erforderlich ist. Gesetzliche Aufbewahrungsfristen bleiben unberührt.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">5. Cookie-Consent</h2>
                        <p>
                            Unsere Website verwendet ein Cookie-Consent-Tool, um Ihre Einwilligung zur Nutzung optionaler
                            Cookies einzuholen. Sie können Ihre Einstellungen jederzeit über den Link „Cookie-Einstellungen"
                            im Footer ändern. Rechtsgrundlage: Art. 6 Abs. 1 lit. c DSGVO i. V. m. Art. 7 DSGVO.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">6. Hosting</h2>
                        <p>
                            Diese Website wird gehostet bei: <strong className="text-foreground">{datenschutz.hostingProvider}</strong>.
                            Der Hosting-Anbieter verarbeitet Zugriffsdaten im Rahmen des Betriebs. Rechtsgrundlage ist
                            Art. 6 Abs. 1 lit. f DSGVO.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">7. E-Mail-Versand</h2>
                        <p>
                            Für den transaktionalen E-Mail-Versand nutzen wir <strong className="text-foreground">Resend</strong>{' '}
                            (Resend Inc., San Francisco, USA). Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">8. OpenStreetMap</h2>
                        <p>
                            Auf unserer Kontaktseite binden wir eine Karte von OpenStreetMap ein. Die Karte wird erst
                            nach Ihrer ausdrücklichen Einwilligung geladen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">9. SSL-Verschlüsselung</h2>
                        <p>
                            Diese Website nutzt eine SSL-/TLS-Verschlüsselung zum Schutz der Datenübertragung.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-foreground">10. Änderung der Datenschutzerklärung</h2>
                        <p>
                            Wir behalten uns vor, diese Datenschutzerklärung anzupassen. Stand: März 2026.
                        </p>
                    </section>
                </div>
            </div>
        </SectionWrapper>
    )
}
