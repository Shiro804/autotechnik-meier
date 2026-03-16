import type { ThemeConfig } from '@/types'

export const themeConfig: ThemeConfig = {
    colors: {
        primary: '#EA580C',
        primaryDark: '#C2410C',
        secondary: '#1C1917',
        accent: '#F97316',
        background: '#FAFAF9',
        foreground: '#1C1917',
        muted: '#F5F5F4',
        mutedForeground: '#57534E',
        card: '#FFFFFF',
        cardForeground: '#1C1917',
        border: '#D6D3D1',
    },
    fonts: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
    },
    borderRadius: '0.25rem',
    designPreset: 'bold',
}
