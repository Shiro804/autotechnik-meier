import type { FunnelConfig } from '@/types'

export const funnelConfig: FunnelConfig = {
    funnels: [],
    global: {
        exitIntent: { enabled: false, delay: 5000, showOnce: true },
        floatingCta: {
            enabled: false,
            label: 'Termin vereinbaren',
            href: '/kontakt',
            showAfterScroll: 300,
        },
        stickyHeaderCta: {
            enabled: false,
            label: 'Termin vereinbaren',
            href: '/kontakt',
        },
    },
}
