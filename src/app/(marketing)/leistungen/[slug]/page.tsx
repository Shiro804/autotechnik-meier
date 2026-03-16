import { notFound } from 'next/navigation'
import { Check, ArrowLeft, Phone, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { servicesConfig } from '@/config/services.config'
import { generateSeoMetadata } from '@/lib/seo'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { CtaBanner } from '@/components/sections/cta-banner'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
    return servicesConfig.services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params
    const service = servicesConfig.services.find((s) => s.slug === slug)
    if (!service) return {}
    return generateSeoMetadata({
        title: service.seoTitle || service.name,
        description: service.seoDescription || service.shortDescription,
        path: `/leistungen/${slug}`,
    })
}

/* Detaillierte Inhalte pro Service (800+ Wörter) */
const serviceContent: Record<string, { sections: { title: string; text: string }[]; usps: string[] }> = {
    'inspektion-wartung': {
        sections: [
            {
                title: 'Herstellergerechte Inspektion für alle Marken',
                text: 'Eine regelmäßige Inspektion ist die beste Versicherung für die Langlebigkeit Ihres Fahrzeugs. Bei AutoTechnik Meier führen wir Inspektionen nach den Vorgaben Ihres Fahrzeugherstellers durch – unabhängig von Marke und Modell. Ob Volkswagen, BMW, Mercedes, Audi, Toyota, Hyundai oder jede andere Marke: Unsere KFZ-Mechatroniker kennen die spezifischen Anforderungen und arbeiten mit den vorgeschriebenen Prüfplänen. Ihre Herstellergarantie bleibt dabei vollständig erhalten, denn als freie Werkstatt haben Sie gemäß EU-Recht das volle Recht, Ihr Fahrzeug bei uns warten zu lassen. Wir verwenden wahlweise Originalteile oder hochwertige Qualitätsteile namhafter Zulieferer wie Bosch, Mann Filter oder Febi Bilstein.',
            },
            {
                title: 'Was wird bei der Inspektion geprüft?',
                text: 'Eine Inspektion umfasst weit mehr als nur einen Ölwechsel. Wir prüfen systematisch alle sicherheits- und verschleißrelevanten Komponenten Ihres Fahrzeugs. Dazu gehören: Motoröl und alle Betriebsflüssigkeiten (Bremsflüssigkeit, Kühlmittel, Scheibenwaschwasser, Servolenkungsöl), Luft- und Innenraumfilter, Zündkerzen, Keilrippenriemen, Bremsanlage (Beläge, Scheiben, Leitungen, Flüssigkeit), Fahrwerk und Lenkung (Stoßdämpfer, Querlenker, Spurstangenköpfe), Beleuchtungsanlage, Batterie und Ladesystem, Abgasanlage, Reifen (Profiltiefe, Alter, Druck) sowie die Karosserie auf Korrosion. Alle Prüfergebnisse dokumentieren wir digital und tragen den Service in Ihr digitales Serviceheft ein.',
            },
            {
                title: 'Festpreisgarantie und transparente Abrechnung',
                text: 'Vor jeder Inspektion erhalten Sie von uns ein verbindliches Festpreisangebot. Darin enthalten sind alle Arbeitsschritte, Betriebsstoffe und Ersatzteile, die laut Inspektionsplan fällig sind. Sollten wir bei der Inspektion zusätzlichen Verschleiß feststellen – etwa abgenutzte Bremsbeläge oder einen defekten Stoßdämpfer – informieren wir Sie sofort und besprechen das weitere Vorgehen. Wir reparieren nie ohne Ihre ausdrückliche Zustimmung und nennen Ihnen vorher den genauen Preis. Diese Transparenz ist uns wichtig, denn wir wollen Ihr Vertrauen nicht nur gewinnen, sondern langfristig behalten.',
            },
            {
                title: 'Warum AutoTechnik Meier für Ihre Inspektion?',
                text: 'In Göttingen gibt es viele Werkstätten. Was uns unterscheidet, ist die Kombination aus Meisterkompetenz, modernster Diagnose und ehrlicher Beratung. Unser KFZ-Meister überprüft persönlich jede Inspektion. Unsere computergestützten Diagnosesysteme erkennen auch versteckte Fehler im Steuergerät, die bei einer rein visuellen Prüfung unentdeckt blieben. Und unsere Berater erklären Ihnen verständlich, was an Ihrem Fahrzeug gemacht wurde und warum. Über 5.000 Kunden vertrauen uns – viele seit unserer Gründung 2005. Vereinbaren Sie jetzt Ihren Inspektionstermin und überzeugen Sie sich selbst.',
            },
        ],
        usps: [
            'Herstellergerechte Inspektion aller Marken',
            'Festpreisgarantie – keine versteckten Kosten',
            'Digitales Serviceheft – Garantie bleibt erhalten',
            'Original- oder Qualitätsteile nach Wahl',
            'Persönliche Überwachung durch KFZ-Meister',
            'Hol- und Bringservice im Stadtgebiet Göttingen',
            'Kostenloser Leihwagen bei größeren Arbeiten',
            'Modernste computergestützte Diagnosetechnik',
        ],
    },
    'hu-au-tuev': {
        sections: [
            {
                title: 'TÜV direkt in der Werkstatt – ohne Umwege',
                text: 'Die Hauptuntersuchung (HU) und Abgasuntersuchung (AU) – umgangssprachlich als TÜV bekannt – ist alle zwei Jahre Pflicht. Bei AutoTechnik Meier in Göttingen erledigen Sie beides bequem an einem Ort. Ein amtlich anerkannter Prüfingenieur kommt regelmäßig in unsere Werkstatt. Das bedeutet für Sie: Kein separater Termin bei der Prüfstelle, keine Wartezeit, kein zweiter Weg. Sie geben Ihr Fahrzeug bei uns ab und erhalten es mit frischer Plakette zurück. Einfacher geht es nicht.',
            },
            {
                title: 'Der kostenlose Vorab-Check',
                text: 'Damit Sie nicht mit mängelbelasteten Überraschungen konfrontiert werden, bieten wir Ihnen einen kostenlosen Vorab-Check an. Unsere Mechaniker prüfen Ihr Fahrzeug vor der offiziellen HU auf die häufigsten Mängel: Beleuchtung, Bremsen, Auspuffanlage, Reifen, Ölverlust, Rost an tragenden Teilen und Lenkungsspiel. Kleinere Mängel, etwa eine defekte Glühbirne oder ein falsch eingestellter Scheinwerfer, beheben wir auf Wunsch sofort – oft noch vor der Prüfung. So sparen Sie sich eine Nachprüfung und die damit verbundenen Kosten und Wartezeiten.',
            },
            {
                title: 'Express-Termin am selben Tag',
                text: 'Sie haben die HU vergessen und brauchen schnell eine Plakette? Kein Problem. An den Tagen, an denen unser Prüfingenieur im Haus ist, bieten wir Express-Termine an. Rufen Sie einfach morgens an und kommen Sie am selben Tag vorbei. In der Regel dauert die komplette Untersuchung inklusive Vorab-Check etwa 45 bis 60 Minuten. Währenddessen können Sie in unserem Wartebereich bei einem Kaffee entspannen oder einen kurzen Spaziergang machen. Wir informieren Sie sofort, sobald alles erledigt ist.',
            },
            {
                title: 'Was passiert bei erheblichen Mängeln?',
                text: 'Sollte der Prüfer erhebliche Mängel feststellen, besprechen wir mit Ihnen sofort die nötigen Reparaturen. Als Meisterwerkstatt können wir die allermeisten Mängel direkt bei uns beheben – von Bremsenreparaturen über Fahrwerksarbeiten bis zu Abgasanlagenproblemen. Nach der Reparatur führen wir die Nachprüfung durch, und Sie erhalten Ihre Plakette. Alles unter einem Dach, alles aus einer Hand. Das spart Ihnen Zeit und Nerven. Vertrauen Sie auf über 20 Jahre Erfahrung mit TÜV-Vorbereitungen in Göttingen.',
            },
        ],
        usps: [
            'HU & AU direkt in unserer Werkstatt',
            'Kostenloser Vorab-Check inklusive',
            'Express-Termin am selben Tag möglich',
            'Sofortige Mängelbeseitigung vor Ort',
            'Kein zweiter Weg zur Prüfstelle nötig',
            'Erfahrung aus tausenden TÜV-Vorbereitungen',
            'Transparente Beratung bei Mängeln',
            'Gemütlicher Wartebereich mit Kaffee',
        ],
    },
    'reifen-raeder': {
        sections: [
            {
                title: 'Kompletter Reifenservice aus einer Hand',
                text: 'Reifen sind die einzige Verbindung zwischen Ihrem Fahrzeug und der Straße. Deshalb verdienen sie besondere Aufmerksamkeit. Bei AutoTechnik Meier bieten wir den kompletten Reifenservice: saisonaler Reifenwechsel (Sommer/Winter), professionelles Auswuchten, Neureifen aller Premiummarken, Einlagerung in unserem klimatisierten Reifenlager und Reifenreparatur. Unser Team arbeitet schnell und präzise – ein Reifenwechsel dauert bei uns in der Regel 30 bis 45 Minuten. Und dank unserer fairen Festpreise wissen Sie vorher, was es kostet.',
            },
            {
                title: 'Neureifen: Beratung, die sich lohnt',
                text: 'Wenn neue Reifen fällig sind, beraten wir Sie ehrlich. Nicht immer muss es der teuerste Premiumreifen sein. Je nach Fahrzeug, Fahrprofil und Budget empfehlen wir Ihnen den passenden Reifen – von Continental und Michelin über Hankook bis zu preiswerten Alternativen, die in Tests überzeugen. Wir bestellen den Reifen, montieren und wuchten ihn professionell. Auch RDKS-Sensoren (Reifendruckkontrollsystem) programmieren und kalibrieren wir. Und die alten Reifen? Die entsorgen wir umweltgerecht für Sie.',
            },
            {
                title: 'Reifeneinlagerung: Platz sparen, Reifen schonen',
                text: 'Wohin mit den Winterreifen im Sommer – und umgekehrt? Unser klimatisiertes Reifenlager löst das Problem. Wir lagern Ihre Reifen fachgerecht, prüfen vor der Einlagerung den Zustand (Profiltiefe, Beschädigungen, Alterung) und informieren Sie rechtzeitig, wenn neue Reifen nötig werden. Vor dem nächsten Saisonwechsel waschen wir die Räder und montieren sie direkt an Ihr Fahrzeug. Sie sparen Platz in Keller oder Garage und können sicher sein, dass Ihre Reifen optimal gelagert werden.',
            },
            {
                title: 'Reifenwechsel ohne Termin',
                text: 'Beim saisonalen Wechsel zwischen Sommer- und Winterreifen herrscht traditionell Hochbetrieb. Wir empfehlen daher eine Terminvereinbarung, damit Sie nicht warten müssen. Aber auch spontane Besuche sind bei uns möglich – wir tun unser Bestes, Sie noch am selben Tag zu bedienen. Übrigens: Die alte Faustregel „von O bis O" (Oktober bis Ostern für Winterreifen) ist nach wie vor ein guter Richtwert. Sobald die Temperaturen dauerhaft unter 7 Grad fallen, sollten Winterreifen montiert sein. Bei uns sind Sie in guten Händen.',
            },
        ],
        usps: [
            'Reifenwechsel in 30-45 Minuten',
            'Professionelles Auswuchten inklusive',
            'Klimatisiertes Reifenlager',
            'Neureifen aller Premiummarken',
            'RDKS-Service (Reifendrucksensoren)',
            'Zustandsprüfung bei Einlagerung',
            'Faire Festpreise ohne Überraschungen',
            'Auch spontan ohne Termin möglich',
        ],
    },
    'bremsenservice': {
        sections: [
            {
                title: 'Bremsen: Sicherheit hat Vorrang',
                text: 'Ihre Bremsen sind das wichtigste Sicherheitssystem an Ihrem Fahrzeug. Wenn sie nicht einwandfrei funktionieren, ist jede Fahrt ein Risiko. Bei AutoTechnik Meier nehmen wir das Thema Bremsen besonders ernst. Unser Bremsenservice umfasst die Prüfung, Wartung und Reparatur aller Bremskomponenten: Bremsbeläge, Bremsscheiben, Bremssättel, Bremsschläuche, Bremsleitungen und Bremsflüssigkeit. Wir arbeiten an allen Marken und verwenden ausschließlich Teile in Erstausrüsterqualität – für maximale Sicherheit.',
            },
            {
                title: 'Kostenloser Brems-Check',
                text: 'Bei jeder Inspektion und jedem Reifenwechsel prüfen wir Ihre Bremsen kostenlos mit. Aber auch unabhängig davon können Sie jederzeit einen Brems-Check bei uns durchführen lassen. Wir messen die Restdicke der Bremsbeläge und Bremsscheiben, prüfen die Bremsschläuche auf Risse und Alterung, testen die Bremsflüssigkeit auf ihren Siedepunkt und kontrollieren die Funktion der Feststellbremse. Die Ergebnisse besprechen wir transparent mit Ihnen. Ist noch alles in Ordnung, sagen wir Ihnen das ehrlich. Ist eine Reparatur nötig, erhalten Sie ein verbindliches Festpreisangebot.',
            },
            {
                title: 'Bremsbeläge und Bremsscheiben wechseln',
                text: 'Bremsbeläge und Bremsscheiben sind typische Verschleißteile. Je nach Fahrweise und Einsatzbereich halten Bremsbeläge zwischen 30.000 und 80.000 Kilometer. Bremsscheiben halten in der Regel etwas länger. Wenn Sie ein Quietschen, Schleifen oder Vibrieren beim Bremsen bemerken, sollten Sie nicht lange warten. Unser Team wechselt Bremsbeläge und Bremsscheiben in der Regel innerhalb von ein bis zwei Stunden. Nach dem Wechsel führen wir eine Probefahrt durch und prüfen die korrekte Funktion der gesamten Bremsanlage.',
            },
            {
                title: 'Bremsflüssigkeit: Der unsichtbare Sicherheitsfaktor',
                text: 'Bremsflüssigkeit ist hygroskopisch – sie nimmt mit der Zeit Wasser auf. Dadurch sinkt ihr Siedepunkt, und bei starker Beanspruchung (Bergabfahrten, sportliche Fahrweise) kann es im schlimmsten Fall zu einem Bremsversagen kommen. Deshalb empfehlen alle Hersteller den Wechsel der Bremsflüssigkeit alle zwei Jahre. In unserer Werkstatt messen wir den Wasseranteil Ihrer Bremsflüssigkeit mit einem Präzisionsmessgerät und wechseln sie bei Bedarf. Der Bremsflüssigkeitswechsel dauert nur etwa 30 Minuten und kostet einen Bruchteil dessen, was ein Bremsversagen kosten würde.',
            },
        ],
        usps: [
            'Kostenloser Brems-Check bei jeder Inspektion',
            'Teile in Erstausrüsterqualität',
            'Verbindliches Festpreisangebot',
            'Probefahrt nach jeder Bremsenreparatur',
            'Bremsflüssigkeitsmessung mit Präzisionsgerät',
            'Alle Marken, alle Bremssysteme',
            'Schneller Wechsel in 1-2 Stunden',
            'Erfahrene KFZ-Mechatroniker',
        ],
    },
    'klima-elektrik': {
        sections: [
            {
                title: 'Klimaanlagen-Service für kühle Köpfe',
                text: 'Eine funktionierende Klimaanlage ist kein Luxus, sondern ein Sicherheitsfaktor. Studien zeigen, dass die Konzentrationsfähigkeit bei Temperaturen über 25 Grad im Fahrzeuginnenraum deutlich nachlässt. Deshalb bieten wir bei AutoTechnik Meier einen umfassenden Klimaservice an: Kältemittel nachfüllen, Klimaanlage desinfizieren, Innenraumfilter wechseln, Dichtheitsprüfung und Kompressor-Check. Wir arbeiten mit dem neuesten R1234yf-Kältemittel und auch noch mit dem älteren R134a – je nach Fahrzeugbaujahr.',
            },
            {
                title: 'Fahrzeugelektrik und Diagnose',
                text: 'Moderne Fahrzeuge sind rollende Computer. Dutzende Steuergeräte kommunizieren miteinander und steuern Motor, Getriebe, ABS, ESP, Airbags, Klimaanlage und vieles mehr. Wenn die Motorkontrollleuchte aufleuchtet oder Ihr Fahrzeug sich anders verhält als gewohnt, brauchen Sie eine professionelle Diagnose. Unsere KFZ-Mechatroniker arbeiten mit herstellerübergreifenden Diagnosesystemen der neuesten Generation. Wir lesen Fehlerspeicher aus, interpretieren die Daten fachgerecht und lokalisieren die Ursache – nicht nur das Symptom.',
            },
            {
                title: 'Steuergeräte-Programmierung und Updates',
                text: 'Manchmal reicht ein Software-Update, um ein Problem zu lösen. Wir führen Steuergeräte-Programmierungen und Software-Aktualisierungen für viele Marken durch. Dazu gehören auch Anpassungen nach dem Einbau neuer Komponenten, die Codierung von Zusatzausstattungen und die Kalibrierung von Fahrerassistenzsystemen. Unser Wissen halten wir durch regelmäßige Schulungen aktuell, denn die Fahrzeugtechnik entwickelt sich rasant weiter.',
            },
            {
                title: 'Batterie-Service und Lichtanlage',
                text: 'Eine schwache Batterie ist der häufigste Grund für Pannen. Besonders im Winter, wenn Heizung, Licht und Sitzheizung die Batterie belasten, kommt es häufig zu Ausfällen. Wir prüfen Ihre Batterie mit einem professionellen Testgerät, messen Kapazität und Startleistung und empfehlen rechtzeitig einen Wechsel. Auch die komplette Beleuchtungsanlage überprüfen wir – von den Scheinwerfern über Blinker und Rückleuchten bis zur Kennzeichenbeleuchtung. Defekte Leuchtmittel wechseln wir sofort. So kommen Sie sicher durch den Winter.',
            },
        ],
        usps: [
            'Klimaservice mit R1234yf und R134a',
            'Modernste herstellerübergreifende Diagnose',
            'Steuergeräte-Programmierung',
            'Batterie-Check mit Profi-Testgerät',
            'Beleuchtungs-Check komplett',
            'Software-Updates für viele Marken',
            'Erfahrene KFZ-Mechatroniker',
            'Festpreise für Standard-Leistungen',
        ],
    },
    'unfallreparatur-lack': {
        sections: [
            {
                title: 'Unfallreparatur: Schnell zurück auf die Straße',
                text: 'Ein Unfall ist ärgerlich genug. Wir sorgen dafür, dass die Reparatur so reibungslos wie möglich verläuft. Bei AutoTechnik Meier führen wir Karosserie-Instandsetzungen aller Art durch: von der kleinen Parkdelle bis zum umfangreichen Unfallschaden. Unsere Karosseriebauer und Lackierer arbeiten mit modernster Technik und bringen Ihr Fahrzeug in den Originalzustand zurück. Dabei verwenden wir ausschließlich hochwertige Lacke in Erstausrüsterqualität, damit der Farbton perfekt zum restlichen Fahrzeug passt.',
            },
            {
                title: 'Smart Repair: Kleine Schäden, kleine Preise',
                text: 'Nicht jeder Schaden erfordert eine aufwendige Reparatur. Für kleinere Dellen, Kratzer und Steinschläge bieten wir Smart Repair an. Diese schonende Reparaturmethode ist schneller, günstiger und nachhaltiger als eine konventionelle Reparatur, weil nur der beschädigte Bereich behandelt wird. Dellen werden ohne Lackierung ausgebeult (Paintless Dent Repair), Kratzer werden poliert oder punktuell nachlackiert, und Steinschläge in der Windschutzscheibe werden mit Spezialharz repariert. Das spart Zeit, Geld und bewahrt den Wert Ihres Fahrzeugs.',
            },
            {
                title: 'Versicherungsabwicklung: Wir kümmern uns',
                text: 'Nach einem Unfall haben Sie genug Stress. Deshalb übernehmen wir die komplette Kommunikation mit Ihrer Versicherung. Wir erstellen eine detaillierte Schadensaufstellung, koordinieren bei Bedarf einen unabhängigen Gutachter und stimmen den Reparaturumfang ab. Sie müssen sich um nichts kümmern – wir halten Sie über den Fortschritt auf dem Laufenden und informieren Sie, sobald Ihr Fahrzeug abholbereit ist. Bei Bedarf stellen wir Ihnen einen Leihwagen zur Verfügung, damit Sie während der Reparatur mobil bleiben.',
            },
            {
                title: 'Lackierung in Erstausrüsterqualität',
                text: 'Unsere Lackierarbeiten entsprechen dem höchsten Standard. Wir verwenden Wasserlack-Systeme, die umweltfreundlich sind und gleichzeitig eine perfekte Farbtongenauigkeit bieten. Vor der Lackierung wird die Oberfläche sorgfältig vorbereitet: Spachteln, Schleifen, Grundieren. Nach der Lackierung erfolgt eine mehrschichtige Klarlackversiegelung. Das Ergebnis: Ein Finish, das sich nicht vom Originallack unterscheidet. Ob einzelnes Bauteil oder Komplettlackierung – bei uns stimmt das Ergebnis.',
            },
        ],
        usps: [
            'Karosserie-Instandsetzung aller Art',
            'Smart Repair für kleine Schäden',
            'Lackierung in Erstausrüsterqualität',
            'Komplette Versicherungsabwicklung',
            'Leihwagen während der Reparatur',
            'Umweltfreundliche Wasserlack-Systeme',
            'Perfekte Farbtongenauigkeit',
            'Erfahrene Karosserie- und Lackierspezialisten',
        ],
    },
}

export default async function ServiceDetailPage({ params }: Props) {
    const { slug } = await params
    const service = servicesConfig.services.find((s) => s.slug === slug)
    if (!service) notFound()

    const content = serviceContent[slug]

    return (
        <>
            <SectionWrapper>
                <div className="mx-auto max-w-3xl">
                    <Link
                        href="/leistungen"
                        className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Alle Leistungen
                    </Link>
                    <h1 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                        {service.name}
                    </h1>
                    <div className="mb-6 h-1 w-16 bg-primary" />
                    <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{service.description}</p>

                    {service.features && service.features.length > 0 && (
                        <div className="border-2 border-border bg-card p-8">
                            <h2 className="mb-2 font-heading text-xl font-bold uppercase tracking-wide">
                                Leistungen im Detail
                            </h2>
                            <div className="mb-6 h-0.5 w-8 bg-primary/30" />
                            <ul className="grid gap-3 md:grid-cols-2">
                                {service.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm">
                                        <div className="flex h-5 w-5 shrink-0 items-center justify-center border border-primary/30 bg-primary/5">
                                            <Check className="h-3 w-3 text-primary" />
                                        </div>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </SectionWrapper>

            {/* Detaillierte Inhalte */}
            {content && content.sections.map((section, i) => (
                <SectionWrapper key={i} background={i % 2 === 0 ? 'muted' : 'default'}>
                    <div className="mx-auto max-w-3xl">
                        <h2 className="mb-4 font-heading text-2xl font-bold md:text-3xl">
                            {section.title}
                        </h2>
                        <p className="leading-relaxed text-muted-foreground">{section.text}</p>
                    </div>
                </SectionWrapper>
            ))}

            {/* USPs */}
            {content && (
                <SectionWrapper background="muted">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="mb-6 font-heading text-2xl font-bold md:text-3xl">
                            Warum AutoTechnik Meier?
                        </h2>
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {content.usps.map((usp) => (
                                <li key={usp} className="flex items-start gap-3 text-sm">
                                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                    <span>{usp}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </SectionWrapper>
            )}

            {/* CTA */}
            <SectionWrapper>
                <div className="mx-auto max-w-3xl">
                    <div className="relative overflow-hidden bg-secondary p-8 text-center text-white md:p-12">
                        <h2 className="mb-4 font-heading text-2xl font-bold md:text-3xl">
                            Jetzt Termin vereinbaren
                        </h2>
                        <p className="mx-auto mb-8 max-w-xl text-white/80">
                            Rufen Sie uns an oder schreiben Sie uns – wir melden uns innerhalb eines Werktags.
                        </p>
                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link
                                href="/kontakt"
                                className="inline-flex items-center gap-2 border-2 border-primary bg-primary px-6 py-3 font-medium text-white hover:bg-primary/90"
                            >
                                <ArrowRight className="h-5 w-5" />
                                Kontakt aufnehmen
                            </Link>
                            <a
                                href="tel:+4955163418000"
                                className="inline-flex items-center gap-2 border-2 border-white px-6 py-3 font-medium text-white hover:bg-white hover:text-secondary"
                            >
                                <Phone className="h-5 w-5" />
                                0551 63 41 800
                            </a>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            <CtaBanner />
        </>
    )
}
