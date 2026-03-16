import type { LegalConfig } from '@/types'

export const legalConfig: LegalConfig = {
    impressum: {
        responsible: '[Geschäftsführer – bitte ergänzen]',
        address: 'Industriestraße 8, 37079 Göttingen',
        phone: '+49 551 63 41 800',
        email: 'service@autotechnik-meier.de',
        taxId: '[USt-IdNr. – bitte ergänzen]',
        registerCourt: 'Amtsgericht Göttingen',
        registerNumber: '[HRB-Nummer – bitte ergänzen]',
        profession: 'KFZ-Meisterbetrieb',
        supervisoryAuthority: 'Handwerkskammer Hildesheim-Südniedersachsen',
        disputeResolution:
            'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/',
    },
    datenschutz: {
        responsiblePerson: '[Geschäftsführer – bitte ergänzen]',
        dataProtectionOfficer: '',
        hostingProvider: 'Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, USA (vercel.com)',
        emailProvider: 'Resend (resend.com)',
        analyticsProvider: '',
        additionalServices: [],
    },
}
