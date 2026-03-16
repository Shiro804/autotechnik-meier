import { generateSeoMetadata } from '@/lib/seo'
import { SectionWrapper } from '@/components/layout/section-wrapper'

export const metadata = generateSeoMetadata({
    title: 'AGB',
    path: '/agb',
    noIndex: true,
})

export default function AgbPage() {
    return (
        <SectionWrapper>
            <div className="mx-auto max-w-3xl">
                <h1 className="mb-8 font-heading text-4xl font-bold">Allgemeine Geschäftsbedingungen</h1>
                <div className="space-y-6 text-muted-foreground">
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 1 Geltungsbereich</h2>
                        <p>Diese Allgemeinen Geschäftsbedingungen gelten für alle Leistungen der AutoTechnik Meier GmbH, Industriestraße 8, 37079 Göttingen (nachfolgend Auftragnehmer) gegenüber Verbrauchern und Unternehmern (nachfolgend Auftraggeber). Abweichende Bedingungen des Auftraggebers werden nur anerkannt, wenn der Auftragnehmer ihnen ausdrücklich schriftlich zugestimmt hat.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 2 Angebot und Vertragsschluss</h2>
                        <p>Angebote des Auftragnehmers sind freibleibend und unverbindlich. Ein Vertrag kommt erst durch schriftliche Auftragsbestätigung oder durch Beginn der Ausführung zustande. Festpreisangebote gelten nur für den beschriebenen Leistungsumfang. Änderungen oder Erweiterungen des Auftrags werden gesondert berechnet und vorher abgestimmt.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 3 Ausführung der Arbeiten</h2>
                        <p>Der Auftragnehmer führt alle Arbeiten nach den anerkannten Regeln der Technik und den einschlägigen Normen aus. Genannte Fertigstellungstermine sind Richtwerte und unverbindlich, sofern keine ausdrückliche Vereinbarung über verbindliche Fristen getroffen wurde. Der Auftragnehmer verwendet wahlweise Original-Ersatzteile oder gleichwertige Qualitätsteile namhafter Hersteller.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 4 Gewährleistung</h2>
                        <p>Für Mängel an erbrachten KFZ-Reparatur- und Wartungsleistungen gewährt der Auftragnehmer eine Gewährleistungsfrist von 2 Jahren ab Rechnungsdatum. Für eingebaute Materialien und Ersatzteile gelten die jeweiligen Herstellergarantien. Der Auftraggeber hat Mängel unverzüglich schriftlich zu rügen.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 5 Zahlung</h2>
                        <p>Rechnungen sind ohne Abzug bei Abholung des Fahrzeugs zahlbar, sofern nichts anderes vereinbart wurde. Wir akzeptieren Barzahlung, EC-Karte und Überweisung. Bei Zahlungsverzug werden Verzugszinsen in gesetzlicher Höhe berechnet.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 6 Pfandrecht</h2>
                        <p>Dem Auftragnehmer steht wegen seiner Forderungen aus dem Werkvertrag ein Pfandrecht an dem ihm übergebenen Fahrzeug zu, sofern die Forderungen im Zusammenhang mit dem Fahrzeug stehen.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 7 Haftung</h2>
                        <p>Die Haftung des Auftragnehmers für leichte Fahrlässigkeit ist auf vorhersehbare, vertragstypische Schäden begrenzt. Die Haftung für grobe Fahrlässigkeit und Vorsatz sowie für Körperschäden bleibt unberührt.</p>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-foreground">§ 8 Schlussbestimmungen</h2>
                        <p>Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist Göttingen, sofern der Auftraggeber Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist. Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.</p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
