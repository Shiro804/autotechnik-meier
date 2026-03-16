'use client'

import { useState } from 'react'
import { MapPin } from 'lucide-react'

const OSM_EMBED_URL =
    'https://www.openstreetmap.org/export/embed.html?bbox=9.75%2C51.45%2C10.15%2C51.62&layer=mapnik&marker=51.5328%2C9.9354'

const SERVICE_AREAS = [
    'Göttingen',
    'Bovenden',
    'Rosdorf',
    'Friedland',
    'Gleichen',
]

export function ServiceAreaMap() {
    const [showMap, setShowMap] = useState(false)

    return (
        <div>
            <div className="relative aspect-video overflow-hidden border-2 border-border">
                {showMap ? (
                    <>
                        <iframe
                            src={OSM_EMBED_URL}
                            className="h-full w-full"
                            title="Einsatzgebiet AutoTechnik Meier Göttingen"
                            loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-secondary/70 to-transparent px-4 py-3">
                            <p className="text-center text-sm font-medium text-white">
                                Unser Einzugsgebiet: {SERVICE_AREAS.join(' · ')}
                            </p>
                        </div>
                    </>
                ) : (
                    <button
                        type="button"
                        onClick={() => setShowMap(true)}
                        className="flex h-full w-full flex-col items-center justify-center gap-4 bg-muted transition-colors hover:bg-muted/80"
                        aria-label="OpenStreetMap-Karte laden"
                    >
                        <MapPin className="h-10 w-10 text-primary" />
                        <span className="text-lg font-medium text-foreground">
                            Karte anzeigen
                        </span>
                        <span className="max-w-sm text-center text-sm text-muted-foreground">
                            Beim Laden der Karte werden Daten an OpenStreetMap übertragen.
                        </span>
                    </button>
                )}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
                Göttingen und 30 km Umkreis – Hol- und Bringservice ab 200 € Auftragswert.
            </p>
        </div>
    )
}
