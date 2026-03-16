interface StructuredDataProps {
    additionalData?: Record<string, unknown>
}

const SITE_URL = 'https://autotechnik-meier.vercel.app'

export function StructuredData({ additionalData }: StructuredDataProps) {
    const baseSchema = {
        '@context': 'https://schema.org',
        '@type': 'AutoRepair',
        name: 'AutoTechnik Meier GmbH',
        image: `${SITE_URL}/images/og-image.jpg`,
        telephone: '+49 551 63 41 800',
        email: 'service@autotechnik-meier.de',
        url: SITE_URL,
        priceRange: '€€',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Industriestraße 8',
            addressLocality: 'Göttingen',
            postalCode: '37079',
            addressRegion: 'Niedersachsen',
            addressCountry: 'DE',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 51.5328,
            longitude: 9.9354,
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '07:30',
                closes: '18:00',
            },
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Saturday'],
                opens: '08:00',
                closes: '13:00',
            },
        ],
        areaServed: ['Göttingen', 'Bovenden', 'Rosdorf', 'Friedland', 'Gleichen'],
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: 4.9,
            reviewCount: 340,
        },
        ...additionalData,
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(baseSchema) }}
        />
    )
}

export function BreadcrumbSchema({ items }: { items: { name: string; href: string }[] }) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: `${siteUrl}${item.href}`,
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function FaqSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}
