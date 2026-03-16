import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, CheckCircle, Clock, MapPin, Shield, Users, Wrench } from 'lucide-react'
import { generateSeoMetadata } from '@/lib/seo'
import { SectionWrapper } from '@/components/layout/section-wrapper'

export const metadata = generateSeoMetadata({
    title: 'Über uns | AutoTechnik Meier Göttingen',
    description:
        'AutoTechnik Meier – Ihre KFZ-Meisterwerkstatt in Göttingen seit 2005. 12 Mitarbeiter, alle Marken, faire Preise und transparente Diagnose.',
    path: '/ueber-uns',
})

export default function UeberUnsPage() {
    return (
        <>
            {/* Geschichte */}
            <SectionWrapper>
                <div className="mx-auto max-w-3xl">
                    <h1 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
                        Über AutoTechnik Meier – Ihre Werkstatt seit 2005
                    </h1>
                    <div className="mb-8 h-1 w-16 bg-primary" />

                    <h2 className="mb-4 font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
                        Unsere Geschichte
                    </h2>
                    <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            AutoTechnik Meier wurde 2005 in Göttingen gegründet – mit einer klaren Vision: Eine
                            Werkstatt, der man vertrauen kann. Keine unnötigen Reparaturen, keine undurchsichtigen
                            Rechnungen, sondern ehrliche Diagnose und faire Preise. Was als kleiner Betrieb mit
                            drei Mitarbeitern begann, ist heute eine moderne Meisterwerkstatt mit zwölf engagierten
                            Fachkräften.
                        </p>
                        <p>
                            Über die Jahre haben wir kontinuierlich in modernste Diagnosetechnik und
                            Werkstattausstattung investiert. Unsere Hebebühnen, Achsvermessungsanlagen und
                            computergestützten Diagnosesysteme entsprechen dem neuesten Stand der Technik. Doch
                            Technik allein reicht nicht – es sind unsere Mitarbeiter, die den Unterschied machen.
                            Jeder Einzelne bringt Erfahrung, Fachwissen und Leidenschaft für Automobile mit. Vom
                            KFZ-Meister über den Mechatroniker bis zum Karosseriespezialisten: Bei uns arbeiten
                            Menschen, die ihren Beruf mit Überzeugung ausüben.
                        </p>
                        <p>
                            Heute betreuen wir Privatkunden, Firmenfuhrparks und Gebrauchtwagenhändler
                            gleichermaßen. Über 5.000 zufriedene Kunden in Göttingen und der Region vertrauen
                            auf unsere Arbeit. Viele davon kommen seit unserer Gründung zu uns – das ist die
                            beste Bestätigung, die wir uns wünschen können.
                        </p>
                    </div>

                    <div className="my-8 overflow-hidden border-2 border-border">
                        <Image
                            src="/images/workshop.jpg"
                            alt="Die Werkstatt von AutoTechnik Meier in Göttingen"
                            width={1200}
                            height={675}
                            className="w-full object-cover"
                            priority
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Unsere Werte */}
            <SectionWrapper background="muted">
                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-4 font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
                        Unsere Werte
                    </h2>
                    <div className="mb-4 h-0.5 w-10 bg-primary/30" />
                    <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            Transparenz ist unser oberstes Prinzip. Bevor wir eine Reparatur durchführen,
                            erklären wir Ihnen genau, was gemacht werden muss und warum. Wir zeigen Ihnen die
                            verschlissenen Teile, erläutern die Diagnose und nennen Ihnen den Preis – bevor
                            wir anfangen. Keine Überraschungen, keine versteckten Kosten. Unser Festpreisangebot
                            ist verbindlich.
                        </p>
                        <p>
                            Ehrlichkeit bedeutet für uns auch: Wir empfehlen nur Arbeiten, die wirklich nötig
                            sind. Wenn Ihre Bremsbeläge noch einen Winter durchhalten, sagen wir Ihnen das. Wenn
                            ein günstigeres Qualitätsteil genauso gut ist wie das Originalteil, informieren wir
                            Sie über beide Optionen. Diese Ehrlichkeit hat uns über die Jahre das Vertrauen
                            tausender Kunden eingebracht – und darauf sind wir stolz.
                        </p>
                        <p>
                            Qualität steht bei uns an erster Stelle. Wir verwenden ausschließlich
                            Ersatzteile in Erstausrüsterqualität und arbeiten nach Herstellervorgaben. Unsere
                            KFZ-Meister überwachen jeden Auftrag persönlich. So stellen wir sicher, dass Ihr
                            Fahrzeug unsere Werkstatt nur in einwandfreiem Zustand verlässt.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            {/* Was uns auszeichnet */}
            <SectionWrapper>
                <div className="mx-auto max-w-4xl">
                    <h2 className="mb-2 text-center font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
                        Was uns auszeichnet
                    </h2>
                    <div className="mx-auto mb-8 h-1 w-16 bg-primary" />
                    <div className="grid gap-0 border-2 border-border sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { icon: Award, title: 'Meisterbetrieb', desc: 'Unser KFZ-Meister steht persönlich für die Qualität jeder Reparatur und Inspektion. Höchste fachliche Kompetenz, garantiert.' },
                            { icon: Wrench, title: 'Modernste Technik', desc: 'Computergestützte Diagnose, digitale Achsvermessung und Klimaservice-Geräte der neuesten Generation. Technik, die Fehler findet.' },
                            { icon: Clock, title: 'Schneller Service', desc: 'TÜV in 45 Minuten, Reifenwechsel am selben Tag, Express-Ölwechsel. Wir respektieren Ihre Zeit und arbeiten effizient.' },
                            { icon: Shield, title: 'Festpreisgarantie', desc: 'Sie erhalten vor Auftragsstart einen verbindlichen Festpreis. Keine Nachträge, keine Überraschungen auf der Rechnung.' },
                            { icon: CheckCircle, title: 'Alle Marken', desc: 'Als freie Werkstatt arbeiten wir an allen Fahrzeugmarken – mit Originalteilen oder gleichwertigen Qualitätsteilen nach Wahl.' },
                            { icon: Users, title: '12 Fachkräfte', desc: 'Unser Team aus erfahrenen KFZ-Mechatronikern, Karosseriebauern und Lackierern deckt alle Bereiche der Fahrzeugtechnik ab.' },
                        ].map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="border-b border-r border-border bg-card p-6">
                                <div className="mb-3 flex h-12 w-12 items-center justify-center border-2 border-primary/30 bg-primary/5">
                                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.8} />
                                </div>
                                <h3 className="mb-2 font-heading text-lg font-bold uppercase tracking-wide">{title}</h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Einzugsgebiet */}
            <SectionWrapper background="muted">
                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-4 font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
                        Unser Einzugsgebiet
                    </h2>
                    <div className="mb-4 h-0.5 w-10 bg-primary/30" />
                    <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            Unsere Werkstatt liegt in der Industriestraße in Göttingen – verkehrsgünstig
                            und mit ausreichend Parkplätzen direkt vor der Tür. Wir betreuen Kunden aus
                            Göttingen und dem gesamten Umkreis von 30 Kilometern. Ob Bovenden, Rosdorf,
                            Friedland oder Gleichen – unsere Kunden kommen gerne zu uns, weil sie wissen:
                            Hier stimmt das Preis-Leistungs-Verhältnis.
                        </p>
                        <p>
                            Übrigens: Ab einem Auftragswert von 200 Euro holen wir Ihr Fahrzeug im
                            Stadtgebiet Göttingen kostenlos ab und bringen es zurück. Und für größere
                            Reparaturen stellen wir Ihnen einen unserer drei Leihwagen zur Verfügung –
                            damit Sie mobil bleiben.
                        </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                        {['Göttingen', 'Bovenden', 'Rosdorf', 'Friedland', 'Gleichen', 'Dransfeld'].map(
                            (ort) => (
                                <span
                                    key={ort}
                                    className="inline-flex items-center gap-1.5 border-2 border-border bg-card px-4 py-2 text-sm font-bold uppercase tracking-wider"
                                >
                                    <MapPin className="h-4 w-4 text-primary" />
                                    {ort}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA */}
            <SectionWrapper>
                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-6 font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl">
                        Überzeugen Sie sich selbst
                    </h2>
                    <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            Seit über 20 Jahren setzen Autobesitzer in Göttingen auf AutoTechnik Meier.
                            Ob Inspektion, TÜV, Reifenwechsel oder Unfallreparatur – wir behandeln jedes
                            Fahrzeug, als wäre es unser eigenes. Transparente Diagnose, faire Preise und
                            erstklassige Arbeit: Das ist unser Versprechen.
                        </p>
                        <p>
                            Als Mitglied der{' '}
                            <a
                                href="https://www.hwk-hildesheim.de/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
                            >
                                Handwerkskammer Hildesheim-Südniedersachsen
                            </a>{' '}
                            unterliegen wir strengen Qualitätsstandards. Das gibt Ihnen die Sicherheit,
                            dass Ihr Fahrzeug in besten Händen ist.
                        </p>
                    </div>

                    <div className="mt-10 border-2 border-primary/20 bg-primary/5 p-8 text-center">
                        <h3 className="mb-3 font-heading text-xl font-bold uppercase tracking-wide md:text-2xl">
                            Lernen Sie uns kennen
                        </h3>
                        <p className="mb-6 text-muted-foreground">
                            Vereinbaren Sie einen Termin oder kommen Sie einfach vorbei. Wir freuen uns auf Sie.
                        </p>
                        <Link
                            href="/kontakt"
                            className="inline-flex items-center gap-2 border-2 border-primary bg-primary px-6 py-3 font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                        >
                            Kontakt aufnehmen
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </SectionWrapper>
        </>
    )
}
