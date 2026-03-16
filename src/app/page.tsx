import type { Metadata } from 'next'
import { features } from '@/config/features.config'
import { Hero } from '@/components/sections/hero'
import { TrustBadges } from '@/components/sections/trust-badges'
import { Stats } from '@/components/sections/stats'
import { ServicesGrid } from '@/components/sections/services-grid'
import { Testimonials } from '@/components/sections/testimonials'
import { CtaBanner } from '@/components/sections/cta-banner'
import { Faq } from '@/components/sections/faq'
import { ContactSection } from '@/components/sections/contact-section'
import { PricingTable } from '@/components/sections/pricing-table'

export const metadata: Metadata = {
  title: 'AutoTechnik Meier | KFZ-Werkstatt Göttingen – Inspektion, TÜV, Reifenservice',
  description:
    'Ihre KFZ-Meisterwerkstatt in Göttingen seit 2005. Inspektion aller Marken, TÜV/HU/AU, Reifenservice, Bremsen und Unfallreparatur. 12 Mitarbeiter, faire Preise.',
  openGraph: {
    title: 'AutoTechnik Meier – KFZ-Werkstatt Göttingen',
    description:
      'Faire Preise, transparente Diagnose. Inspektion, TÜV, Reifen, Bremsen und mehr seit 2005.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoTechnik Meier – KFZ-Werkstatt Göttingen',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero variant="centered" />
      <TrustBadges />
      <Stats />
      <ServicesGrid />
      {features.pricing && <PricingTable />}
      {features.testimonials && <Testimonials />}
      <CtaBanner />
      {features.faq && <Faq />}
      <ContactSection />
    </>
  )
}
