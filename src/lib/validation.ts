import { z } from 'zod'

// ─── Kontaktformular ─────────────────────────────────────────────────

export const contactFormSchema = z.object({
    name: z.string().min(2, 'Name muss mindestens 2 Zeichen lang sein'),
    email: z.string().email('Bitte gültige E-Mail-Adresse eingeben'),
    phone: z.string().optional(),
    subject: z.string().optional(),
    message: z.string().min(10, 'Nachricht muss mindestens 10 Zeichen lang sein'),
    consent: z.literal(true).refine((v) => v === true, {
        message: 'Bitte stimmen Sie der Datenschutzerklärung zu',
    }),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// ─── Lead / Funnel ───────────────────────────────────────────────────

export const leadFormSchema = z.object({
    name: z.string().min(2, 'Name muss mindestens 2 Zeichen lang sein'),
    email: z.string().email('Bitte gültige E-Mail-Adresse eingeben'),
    phone: z.string().min(6, 'Bitte Telefonnummer eingeben'),
    service: z.string().optional(),
    message: z.string().optional(),
    consent: z.literal(true).refine((v) => v === true, {
        message: 'Bitte stimmen Sie der Datenschutzerklärung zu',
    }),
})

export type LeadFormData = z.infer<typeof leadFormSchema>

// ─── Newsletter ──────────────────────────────────────────────────────

export const newsletterFormSchema = z.object({
    email: z.string().email('Bitte gültige E-Mail-Adresse eingeben'),
    consent: z.literal(true).refine((v) => v === true, {
        message: 'Bitte stimmen Sie der Datenschutzerklärung zu',
    }),
})

export type NewsletterFormData = z.infer<typeof newsletterFormSchema>

// ─── Rückruf ─────────────────────────────────────────────────────────

export const callbackFormSchema = z.object({
    name: z.string().min(2, 'Name muss mindestens 2 Zeichen lang sein'),
    phone: z.string().min(6, 'Bitte Telefonnummer eingeben'),
    preferredTime: z.string().optional(),
    consent: z.literal(true).refine((v) => v === true, {
        message: 'Bitte stimmen Sie der Datenschutzerklärung zu',
    }),
})

export type CallbackFormData = z.infer<typeof callbackFormSchema>
