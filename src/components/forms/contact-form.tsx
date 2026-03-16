'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { contactFormSchema, type ContactFormData } from '@/lib/validation'
import { submitContactForm } from '@/actions/contact'

export function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
    })

    async function onSubmit(data: ContactFormData) {
        setStatus('loading')
        const result = await submitContactForm(data)
        if (result.success) {
            setStatus('success')
            reset()
        } else {
            setStatus('error')
        }
    }

    if (status === 'success') {
        return (
            <div className="flex flex-col items-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center border-2 border-primary bg-primary/5">
                    <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold uppercase">Nachricht gesendet!</h3>
                <p className="text-muted-foreground">
                    Vielen Dank. Wir melden uns schnellstmöglich bei Ihnen.
                </p>
                <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-sm font-bold uppercase tracking-wider text-primary hover:underline cursor-pointer"
                >
                    Neue Nachricht senden
                </button>
            </div>
        )
    }

    const inputClasses = "w-full border-2 border-border bg-background px-4 py-3 text-sm transition-all duration-200 focus:border-primary focus:outline-none placeholder:text-muted-foreground/50"
    const labelClasses = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground"

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className={labelClasses}>Name *</label>
                <input
                    {...register('name')}
                    className={inputClasses}
                    placeholder="Vor- und Nachname"
                />
                {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className={labelClasses}>E-Mail *</label>
                    <input
                        {...register('email')}
                        type="email"
                        className={inputClasses}
                        placeholder="ihre@email.de"
                    />
                    {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                </div>
                <div>
                    <label className={labelClasses}>Telefon</label>
                    <input
                        {...register('phone')}
                        type="tel"
                        className={inputClasses}
                        placeholder="+49 ..."
                    />
                </div>
            </div>

            <div>
                <label className={labelClasses}>Betreff</label>
                <select
                    {...register('subject')}
                    className={inputClasses}
                    defaultValue=""
                >
                    <option value="" disabled>Bitte wählen</option>
                    <option value="Inspektion">Inspektion & Wartung</option>
                    <option value="TÜV">HU & AU (TÜV)</option>
                    <option value="Reifen">Reifen & Räder</option>
                    <option value="Bremsen">Bremsenservice</option>
                    <option value="Klima">Klima & Elektrik</option>
                    <option value="Unfall">Unfallreparatur</option>
                    <option value="Sonstiges">Sonstiges</option>
                </select>
            </div>

            <div>
                <label className={labelClasses}>Nachricht *</label>
                <textarea
                    {...register('message')}
                    rows={5}
                    className={inputClasses}
                    placeholder="Beschreiben Sie Ihr Anliegen (Fahrzeugtyp, Baujahr, etc.) ..."
                />
                {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                )}
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
                <input
                    {...register('consent')}
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-primary"
                />
                <span className="text-sm text-muted-foreground">
                    Ich stimme der Verarbeitung meiner Daten gemäß der{' '}
                    <a href="/datenschutz" className="font-semibold text-primary hover:underline" target="_blank">
                        Datenschutzerklärung
                    </a>{' '}
                    zu. *
                </span>
            </label>
            {errors.consent && (
                <p className="text-xs text-red-600">{errors.consent.message}</p>
            )}

            {status === 'error' && (
                <div className="flex items-center gap-2 border-2 border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4" />
                    Fehler beim Senden. Bitte versuchen Sie es erneut.
                </div>
            )}

            <button
                type="submit"
                disabled={status === 'loading'}
                className="flex w-full items-center justify-center gap-2 border-2 border-primary bg-primary px-6 py-4 font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90 disabled:opacity-60 cursor-pointer"
            >
                {status === 'loading' ? (
                    'Wird gesendet...'
                ) : (
                    <>
                        <Send className="h-4 w-4" /> Nachricht senden
                    </>
                )}
            </button>
        </form>
    )
}
