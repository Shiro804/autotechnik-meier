import { cn } from '@/lib/utils'

interface SectionWrapperProps {
    children: React.ReactNode
    className?: string
    id?: string
    background?: 'default' | 'muted' | 'primary' | 'dark'
}

export function SectionWrapper({
    children,
    className,
    id,
    background = 'default',
}: SectionWrapperProps) {
    const bgClasses = {
        default: 'bg-background bg-concrete-texture',
        muted: 'bg-muted',
        primary: 'bg-primary text-primary-foreground',
        dark: 'bg-charcoal text-background',
    }

    return (
        <section id={id} className={cn('py-20 md:py-28', bgClasses[background], className)}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
        </section>
    )
}
