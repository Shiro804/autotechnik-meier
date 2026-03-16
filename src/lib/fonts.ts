import localFont from 'next/font/local'

// Self-hosted Fonts (DSGVO-konform: kein Google Fonts CDN)
// Ersetze diese mit den Fonts deiner Wahl
// Lade .woff2 Dateien nach /public/fonts/

export const fontHeading = localFont({
    src: [
        {
            path: '../../public/fonts/heading-regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../../public/fonts/heading-bold.woff2',
            weight: '700',
            style: 'normal',
        },
    ],
    variable: '--font-heading',
    display: 'swap',
    fallback: ['system-ui', 'Arial', 'sans-serif'],
})

export const fontBody = localFont({
    src: [
        {
            path: '../../public/fonts/body-regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../../public/fonts/body-medium.woff2',
            weight: '500',
            style: 'normal',
        },
        {
            path: '../../public/fonts/body-bold.woff2',
            weight: '700',
            style: 'normal',
        },
    ],
    variable: '--font-body',
    display: 'swap',
    fallback: ['system-ui', 'Arial', 'sans-serif'],
})
