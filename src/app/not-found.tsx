import Link from 'next/link'
import { Phone, Wrench } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center bg-concrete-texture px-4 py-16 text-center">
            <Wrench className="mb-6 h-16 w-16 text-primary/20" strokeWidth={1} />
            <p className="mb-4 font-heading text-[10rem] font-bold leading-none tracking-tighter text-border/40 md:text-[14rem]">
                404
            </p>
            <h1 className="mb-4 font-heading text-3xl font-bold uppercase tracking-tight text-foreground">
                Seite nicht gefunden
            </h1>
            <div className="mx-auto mb-4 h-1 w-12 bg-primary" />
            <p className="mb-10 max-w-md text-muted-foreground">
                Die angeforderte Seite existiert leider nicht. Vielleicht finden Sie hier, was Sie
                suchen:
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
                <Link
                    href="/"
                    className="border-2 border-secondary bg-secondary px-6 py-3 font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-secondary/90"
                >
                    Zurück zur Startseite
                </Link>
                <Link
                    href="/leistungen"
                    className="border-2 border-border px-6 py-3 font-bold uppercase tracking-wider text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
                >
                    Unsere Leistungen
                </Link>
                <Link
                    href="/kontakt"
                    className="border-2 border-border px-6 py-3 font-bold uppercase tracking-wider text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
                >
                    Kontakt aufnehmen
                </Link>
                <a
                    href="tel:+4955163418000"
                    className="flex items-center gap-2 border-2 border-primary bg-primary px-6 py-3 font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                >
                    <Phone className="h-4 w-4" />
                    Jetzt anrufen
                </a>
            </div>
        </div>
    )
}
