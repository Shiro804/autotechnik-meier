import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { EmergencyBanner } from '@/components/layout/emergency-banner'
import { Footer } from '@/components/layout/footer'
import { StructuredData } from '@/components/seo/structured-data'
import { CookieConsentBanner } from '@/components/gdpr/cookie-consent'
import { generateSeoMetadata } from '@/lib/seo'
import { features } from '@/config/features.config'
import './globals.css'

const fontHeading = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = features.seo
    ? generateSeoMetadata()
    : { title: 'AutoTechnik Meier' }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${fontBody.variable} ${fontHeading.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        {features.structuredData && <StructuredData />}
        <EmergencyBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {features.cookieConsent && (
          <Suspense fallback={null}>
            <CookieConsentBanner />
          </Suspense>
        )}
      </body>
    </html>
  )
}
