'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { navigationConfig } from '@/config/navigation.config'
import { siteConfig } from '@/config/site.config'
import { features } from '@/config/features.config'
import { designConfig } from '@/config/design.config'
import { cn } from '@/lib/utils'

const filteredNav = navigationConfig.mainNav.filter((item) => {
    if (item.href === '/blog' && !features.blog) return false
    if (item.href === '/team' && !features.team) return false
    if (item.href === '/referenzen' && !features.references) return false
    return true
})

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [openDropdown, setOpenDropdown] = useState<string | null>(null)

    const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`

    return (
        <header
            className={cn(
                'top-0 z-50 border-b-2 border-border bg-background/98 backdrop-blur-sm',
                designConfig.header.position === 'sticky' && 'sticky',
                designConfig.header.position === 'fixed' && 'fixed inset-x-0',
                designConfig.header.position === 'static' && 'relative',
            )}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border-2 border-primary bg-primary text-xs font-extrabold uppercase tracking-wider text-white">
                        KFZ
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="font-heading text-xl font-bold uppercase tracking-wider text-foreground md:text-2xl">
                            AutoTechnik
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                            Meier
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden items-center gap-1 lg:flex">
                    {filteredNav.map((item) =>
                        item.children ? (
                            <div key={item.href} className="group relative">
                                <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground">
                                    {item.label}
                                    <ChevronDown className="h-3 w-3" />
                                </button>
                                <div className="invisible absolute left-0 top-full z-50 mt-1 w-56 border-2 border-border bg-background opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.href}
                                            href={child.href}
                                            className="block border-b border-border/50 px-4 py-3 text-sm font-medium text-muted-foreground transition-colors duration-200 last:border-b-0 hover:bg-muted hover:text-foreground"
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground"
                            >
                                {item.label}
                            </Link>
                        ),
                    )}
                </nav>

                {/* Desktop CTA + Phone */}
                <div className="hidden items-center gap-4 lg:flex">
                    {designConfig.header.showPhone && (
                        <a
                            href={phoneHref}
                            className="flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:text-foreground"
                        >
                            <Phone className="h-4 w-4" />
                            {siteConfig.contact.phone}
                        </a>
                    )}
                    {designConfig.header.showCta && (
                        <Link
                            href={navigationConfig.ctaButton.href}
                            className="border-2 border-primary bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                        >
                            {navigationConfig.ctaButton.label}
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="p-2 text-foreground lg:hidden"
                    aria-label="Menü öffnen"
                >
                    {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div
                className={cn(
                    'overflow-hidden border-t-2 border-border transition-all duration-300 lg:hidden',
                    mobileOpen ? 'max-h-screen' : 'max-h-0',
                )}
            >
                <nav className="flex flex-col gap-0 px-4 py-2">
                    {filteredNav.map((item) =>
                        item.children ? (
                            <div key={item.href}>
                                <button
                                    onClick={() =>
                                        setOpenDropdown(openDropdown === item.href ? null : item.href)
                                    }
                                    className="flex w-full items-center justify-between border-b border-border/50 px-2 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:text-primary"
                                >
                                    {item.label}
                                    <ChevronDown
                                        className={cn(
                                            'h-4 w-4 transition-transform duration-200',
                                            openDropdown === item.href && 'rotate-180',
                                        )}
                                    />
                                </button>
                                <div
                                    className={cn(
                                        'overflow-hidden transition-all duration-200',
                                        openDropdown === item.href ? 'max-h-screen' : 'max-h-0',
                                    )}
                                >
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.href}
                                            href={child.href}
                                            onClick={() => {
                                                setMobileOpen(false)
                                                setOpenDropdown(null)
                                            }}
                                            className="block border-b border-border/30 px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="border-b border-border/50 px-2 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:text-primary"
                            >
                                {item.label}
                            </Link>
                        ),
                    )}

                    {designConfig.header.showPhone && (
                        <a
                            href={phoneHref}
                            className="mt-2 flex items-center gap-3 px-2 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Phone className="h-4 w-4" />
                            {siteConfig.contact.phone}
                        </a>
                    )}

                    {designConfig.header.showCta && (
                        <Link
                            href={navigationConfig.ctaButton.href}
                            onClick={() => setMobileOpen(false)}
                            className="mt-2 mb-2 border-2 border-primary bg-primary px-4 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-primary/90"
                        >
                            {navigationConfig.ctaButton.label}
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    )
}
