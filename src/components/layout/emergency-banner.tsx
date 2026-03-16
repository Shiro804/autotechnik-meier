'use client'

import { Phone, Clock } from 'lucide-react'

export function EmergencyBanner() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex items-center justify-center h-11 bg-charcoal text-white text-sm font-bold px-4 gap-3 tracking-wider uppercase">
        <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <span>
          Mo–Fr: 7:30–18:00 · Sa: 8:00–13:00
          <span className="mx-2 text-primary/40">|</span>
          Jetzt anrufen:{' '}
          <a
            href="tel:+4955163418000"
            className="font-extrabold text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors cursor-pointer"
          >
            0551 63 41 800
          </a>
        </span>
      </div>

      {/* Mobile: sticky bottom bar */}
      <a
        href="tel:+4955163418000"
        className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 items-center justify-center gap-3 bg-charcoal text-white h-14 font-bold text-base uppercase tracking-wider cursor-pointer"
        aria-label="Jetzt anrufen: 0551 63 41 800"
      >
        <Phone className="w-5 h-5 text-primary animate-pulse shrink-0" aria-hidden="true" />
        <span>Jetzt anrufen</span>
        <span className="text-primary/40">|</span>
        <span className="text-primary font-extrabold">0551 63 41 800</span>
      </a>
    </>
  )
}
