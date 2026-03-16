'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calculator, TrendingDown, Banknote, Clock, ArrowRight } from 'lucide-react'

const baujahreOptionen = [
    { label: 'Vor 1970', kwhProQm: 200 },
    { label: '1970–1990', kwhProQm: 160 },
    { label: '1990–2005', kwhProQm: 120 },
    { label: 'Nach 2005', kwhProQm: 80 },
] as const

const heizungsOptionen = [
    { label: 'Öl-Heizung', preisProKwh: 0.10 },
    { label: 'Gas-Heizung (alt, vor 2000)', preisProKwh: 0.09 },
    { label: 'Gas-Brennwert (nach 2000)', preisProKwh: 0.08 },
    { label: 'Nachtspeicher', preisProKwh: 0.30 },
    { label: 'Sonstige', preisProKwh: 0.10 },
] as const

interface Ergebnis {
    aktuelleKosten: number
    wpKosten: number
    einsparung: number
    foerderung: number
    amortisation: number
}

export function EnergyCalculator() {
    const [flaeche, setFlaeche] = useState<string>('')
    const [baujahr, setBaujahr] = useState<string>('')
    const [heizung, setHeizung] = useState<string>('')
    const [ergebnis, setErgebnis] = useState<Ergebnis | null>(null)

    function berechnen() {
        const flaecheNum = Number(flaeche)
        if (!flaecheNum || flaecheNum < 50 || flaecheNum > 500 || !baujahr || !heizung) {
            return
        }

        const bj = baujahreOptionen.find((b) => b.label === baujahr)
        const hz = heizungsOptionen.find((h) => h.label === heizung)
        if (!bj || !hz) return

        const verbrauch = bj.kwhProQm * flaecheNum
        const aktuelleKosten = verbrauch * hz.preisProKwh
        const wpKosten = (verbrauch / 3.5) * 0.30
        const einsparung = aktuelleKosten - wpKosten
        const investition = 30000
        const foerderung = investition * 0.5
        const eigenanteil = investition - foerderung
        const amortisation = einsparung > 0 ? eigenanteil / einsparung : 0

        setErgebnis({
            aktuelleKosten: Math.round(aktuelleKosten),
            wpKosten: Math.round(wpKosten),
            einsparung: Math.round(einsparung),
            foerderung: Math.round(foerderung),
            amortisation: Math.round(amortisation * 10) / 10,
        })
    }

    const formatEuro = (value: number) =>
        value.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

    const inputClasses = "w-full border-2 border-border bg-background px-3 py-2.5 text-sm transition-all duration-200 focus:border-accent focus:outline-none"
    const labelClasses = "mb-1.5 block text-xs font-bold uppercase tracking-wider"

    return (
        <div id="rechner" className="border-2 border-border bg-card p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-accent/30 bg-accent/5">
                    <Calculator className="h-5 w-5 text-accent" />
                </div>
                <p className="text-sm text-muted-foreground">
                    Berechnen Sie Ihr Einsparpotenzial in wenigen Sekunden.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {/* Wohnfläche */}
                <div>
                    <label htmlFor="ec-flaeche" className={labelClasses}>
                        Wohnfläche in m²
                    </label>
                    <input
                        id="ec-flaeche"
                        type="number"
                        min={50}
                        max={500}
                        step={10}
                        placeholder="z.B. 140"
                        value={flaeche}
                        onChange={(e) => setFlaeche(e.target.value)}
                        className={inputClasses}
                    />
                </div>

                {/* Baujahr */}
                <div>
                    <label htmlFor="ec-baujahr" className={labelClasses}>
                        Baujahr des Gebäudes
                    </label>
                    <select
                        id="ec-baujahr"
                        value={baujahr}
                        onChange={(e) => setBaujahr(e.target.value)}
                        className={inputClasses}
                    >
                        <option value="">Bitte wählen</option>
                        {baujahreOptionen.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Aktuelle Heizung */}
                <div>
                    <label htmlFor="ec-heizung" className={labelClasses}>
                        Aktuelle Heizung
                    </label>
                    <select
                        id="ec-heizung"
                        value={heizung}
                        onChange={(e) => setHeizung(e.target.value)}
                        className={inputClasses}
                    >
                        <option value="">Bitte wählen</option>
                        {heizungsOptionen.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <button
                type="button"
                onClick={berechnen}
                disabled={!flaeche || !baujahr || !heizung}
                className="mt-6 inline-flex items-center gap-2 border-2 border-accent bg-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
                <Calculator className="h-4 w-4" />
                Berechnen
            </button>

            {ergebnis && (
                <div className="mt-8">
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="border-2 border-border bg-background p-5 text-center">
                            <TrendingDown className="mx-auto mb-2 h-6 w-6 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                Jährliche Einsparung
                            </p>
                            <p className="mt-1 font-heading text-3xl font-extrabold text-accent">
                                {formatEuro(ergebnis.einsparung)}
                            </p>
                        </div>
                        <div className="border-2 border-border bg-background p-5 text-center">
                            <Banknote className="mx-auto mb-2 h-6 w-6 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                Mögliche Förderung
                            </p>
                            <p className="mt-1 font-heading text-3xl font-extrabold text-accent">
                                bis zu {formatEuro(ergebnis.foerderung)}
                            </p>
                        </div>
                        <div className="border-2 border-border bg-background p-5 text-center">
                            <Clock className="mx-auto mb-2 h-6 w-6 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                Amortisation
                            </p>
                            <p className="mt-1 font-heading text-3xl font-extrabold text-accent">
                                ca. {ergebnis.amortisation} Jahre
                            </p>
                        </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                        Unverbindliche Schätzung auf Basis von Durchschnittswerten. Für eine individuelle
                        Beratung kontaktieren Sie uns kostenlos.
                    </p>

                    <div className="mt-4 border-2 border-accent/20 bg-accent/5 p-4">
                        <Link
                            href="/beratung"
                            className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-accent hover:text-accent/80"
                        >
                            <ArrowRight className="h-4 w-4" />
                            Ergebnis per E-Mail erhalten – kostenlose Beratung anfragen
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}
