import type { TestimonialsConfig } from '@/types'

export const testimonialsConfig: TestimonialsConfig = {
    testimonials: [
        {
            id: '1',
            name: 'Stefan W.',
            role: 'Stammkunde seit 2012',
            text: 'Endlich eine Werkstatt, die ehrlich ist. Keine unnötigen Reparaturen, faire Rechnung. Ich bringe seit über zehn Jahren alle meine Autos hierher und wurde noch nie enttäuscht.',
            rating: 5,
        },
        {
            id: '2',
            name: 'Lisa M.',
            role: 'TÜV-Kundin',
            text: 'TÜV ohne Termin, in 45 Minuten fertig. So muss das sein! Der Vorab-Check hat zwei kleine Mängel gefunden, die sofort behoben wurden. Alles aus einer Hand.',
            rating: 5,
        },
        {
            id: '3',
            name: 'Andreas B.',
            role: 'Geschäftsführer',
            company: 'Firmenfuhrpark',
            text: 'Mein Firmenfuhrpark mit 8 Fahrzeugen wird hier top betreut. Immer zuverlässig, immer pünktlich. Die transparente Abrechnung macht die Kostenkontrolle einfach.',
            rating: 5,
        },
    ],
    averageRating: 4.9,
    totalReviews: 340,
    googleReviewsUrl: '',
}
