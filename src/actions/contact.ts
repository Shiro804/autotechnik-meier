'use server'

import { Resend } from 'resend'
import { contactFormSchema, type ContactFormData } from '@/lib/validation'
import { siteConfig } from '@/config/site.config'

export async function submitContactForm(data: ContactFormData) {
    const result = contactFormSchema.safeParse(data)
    if (!result.success) {
        return { success: false as const, error: result.error.flatten().fieldErrors }
    }

    try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        await resend.emails.send({
            from: 'noreply@autotechnik-meier.de',
            to: siteConfig.contact.email,
            subject: `Neue Kontaktanfrage von ${result.data.name}`,
            html: `<p><strong>Name:</strong> ${result.data.name}</p>
<p><strong>E-Mail:</strong> ${result.data.email}</p>
${result.data.phone ? `<p><strong>Telefon:</strong> ${result.data.phone}</p>` : ''}
${result.data.subject ? `<p><strong>Betreff:</strong> ${result.data.subject}</p>` : ''}
<p><strong>Nachricht:</strong><br>${result.data.message}</p>`,
        })
        return { success: true as const }
    } catch {
        return {
            success: false as const,
            error: { _form: ['Fehler beim Senden. Bitte versuchen Sie es erneut.'] },
        }
    }
}
