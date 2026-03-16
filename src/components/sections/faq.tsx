'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface FaqItem {
    question: string
    answer: string
}

interface FaqProps {
    title?: string
    subtitle?: string
    items?: FaqItem[]
}

const defaultItems: FaqItem[] = [
    {
        question: 'Brauche ich einen Termin?',
        answer: 'Für Inspektionen und größere Arbeiten empfehlen wir eine Terminvereinbarung. Ölwechsel und Reifenwechsel sind auch spontan möglich – kommen Sie einfach vorbei.',
    },
    {
        question: 'Reparieren Sie alle Automarken?',
        answer: 'Ja, wir sind eine freie Werkstatt und arbeiten an allen Marken – von Audi bis VW, von BMW bis Toyota. Wir verwenden Originalteile oder gleichwertige Qualitätsteile, ganz nach Ihrem Wunsch.',
    },
    {
        question: 'Was kostet eine Inspektion?',
        answer: 'Ab 189 Euro inklusive Ölwechsel. Den genauen Preis erhalten Sie vorab als verbindliches Festpreisangebot – abhängig von Fahrzeugmodell und Umfang der Inspektion.',
    },
    {
        question: 'Bieten Sie einen Hol- und Bringservice?',
        answer: 'Ja, im Stadtgebiet Göttingen holen wir Ihr Fahrzeug ab und bringen es zurück – kostenlos ab einem Auftragswert von 200 Euro. Sprechen Sie uns einfach bei der Terminvereinbarung an.',
    },
    {
        question: 'Haben Sie Ersatzwagen?',
        answer: 'Ja, wir haben 3 Leihwagen. Bei größeren Reparaturen stellen wir Ihnen kostenlos einen zur Verfügung. Bitte reservieren Sie den Leihwagen bei der Terminvereinbarung.',
    },
]

export function Faq({
    title = 'Häufige Fragen',
    subtitle = 'Antworten auf die wichtigsten Fragen rund um unseren KFZ-Service',
    items = defaultItems,
}: FaqProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <SectionWrapper id="faq" background="default">
            <div className="mx-auto max-w-3xl">
                <div className="mb-14 text-center">
                    <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                        {title}
                    </h2>
                    <div className="mx-auto mb-4 h-1 w-16 bg-primary" />
                    {subtitle && (
                        <p className="text-muted-foreground">{subtitle}</p>
                    )}
                </div>

                <div className="space-y-0 border-2 border-border">
                    {items.map((item, i) => {
                        const isOpen = openIndex === i
                        return (
                            <div
                                key={i}
                                className={`border-b border-border bg-card transition-all duration-200 last:border-b-0 ${
                                    isOpen ? 'bg-muted/30' : ''
                                }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-200 hover:bg-muted/30 cursor-pointer"
                                    aria-expanded={isOpen}
                                >
                                    <span className="pr-4 font-semibold text-card-foreground">{item.question}</span>
                                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 transition-all duration-200 ${isOpen ? 'border-primary bg-primary text-white' : 'border-border text-muted-foreground'}`}>
                                        {isOpen ? (
                                            <Minus className="h-4 w-4" />
                                        ) : (
                                            <Plus className="h-4 w-4" />
                                        )}
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className="border-t border-border/50 px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                                                {item.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    })}
                </div>
            </div>
        </SectionWrapper>
    )
}
