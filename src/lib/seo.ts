import type { Metadata } from 'next'
import { seoConfig } from '@/config/seo.config'
import { siteConfig } from '@/config/site.config'

interface GenerateMetadataProps {
    title?: string
    description?: string
    path?: string
    image?: string
    noIndex?: boolean
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autotechnik-meier.vercel.app'

export function generateSeoMetadata({
    title,
    description,
    path = '',
    image,
    noIndex = false,
}: GenerateMetadataProps = {}): Metadata {
    const finalTitle = title
        ? seoConfig.defaults.titleTemplate.replace('%s', title)
        : seoConfig.defaults.defaultTitle
    const finalDescription = description || seoConfig.defaults.description
    const canonicalUrl = `${siteUrl}${path}`
    const ogImage = image || seoConfig.defaults.openGraph.images[0]?.url

    return {
        title: finalTitle,
        description: finalDescription,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: finalTitle,
            description: finalDescription,
            url: canonicalUrl,
            siteName: siteConfig.company.name,
            locale: seoConfig.defaults.openGraph.locale,
            type: seoConfig.defaults.openGraph.type as 'website',
            images: ogImage
                ? [
                    {
                        url: ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`,
                        width: 1200,
                        height: 630,
                        alt: finalTitle,
                    },
                ]
                : undefined,
        },
        twitter: {
            card: 'summary_large_image',
            title: finalTitle,
            description: finalDescription,
        },
        icons: {
            icon: '/favicon.ico',
            apple: '/apple-touch-icon.png',
        },
        robots: noIndex ? { index: false, follow: false } : undefined,
        ...(seoConfig.googleVerification
            ? { verification: { google: seoConfig.googleVerification } }
            : {}),
    }
}

export function getCanonicalUrl(path: string = ''): string {
    return `${siteUrl}${path}`
}
