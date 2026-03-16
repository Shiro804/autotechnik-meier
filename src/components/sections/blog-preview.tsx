'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Calendar } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/section-wrapper'

interface BlogPost {
    slug: string
    title: string
    excerpt: string
    date: string
    category?: string
}

interface BlogPreviewProps {
    title?: string
    posts?: BlogPost[]
}

const defaultPosts: BlogPost[] = [
    {
        slug: 'inspektion-wie-oft',
        title: 'Wie oft muss mein Auto zur Inspektion?',
        excerpt: 'Herstellerintervalle, Verschleißteile und warum sich regelmäßige Wartung langfristig auszahlt. Unser Werkstattmeister klärt auf.',
        date: 'März 2026',
        category: 'Wartung',
    },
    {
        slug: 'tuev-vorbereitung-tipps',
        title: 'TÜV-Vorbereitung: 5 Tipps für die Hauptuntersuchung',
        excerpt: 'Diese Mängel finden Prüfer am häufigsten. Was Sie vorab selbst checken können und wann ein Werkstatt-Vorab-Check sinnvoll ist.',
        date: 'Februar 2026',
        category: 'TÜV',
    },
    {
        slug: 'winterreifen-wechseln-wann',
        title: 'Winterreifen: Wann wechseln und was beachten?',
        excerpt: 'Die O-bis-O-Regel, gesetzliche Vorgaben und warum Profiltiefe allein nicht alles ist. Plus: So lagern Sie Ihre Reifen richtig.',
        date: 'Oktober 2025',
        category: 'Reifen',
    },
]

export function BlogPreview({
    title = 'Tipps & Ratgeber aus der Werkstatt',
    posts = defaultPosts,
}: BlogPreviewProps) {
    return (
        <SectionWrapper id="blog-preview">
            <div className="mb-14 flex items-end justify-between">
                <div>
                    <h2 className="mb-2 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl">
                        {title}
                    </h2>
                    <div className="h-1 w-16 bg-primary" />
                </div>
                <Link
                    href="/blog"
                    className="hidden items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary transition-all duration-200 hover:gap-3 md:flex"
                >
                    Alle Beiträge <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post, i) => (
                    <motion.article
                        key={post.slug}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="group block overflow-hidden border-2 border-border bg-card transition-all duration-200 hover:border-primary"
                        >
                            <div className="aspect-[16/9] bg-muted" />
                            <div className="p-6">
                                {post.category && (
                                    <span className="mb-2 inline-block border border-primary/30 bg-primary/5 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                        {post.category}
                                    </span>
                                )}
                                <h3 className="mb-2 font-heading text-lg font-bold uppercase tracking-wide text-card-foreground group-hover:text-primary">
                                    {post.title}
                                </h3>
                                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {post.date}
                                </div>
                            </div>
                        </Link>
                    </motion.article>
                ))}
            </div>
            <div className="mt-8 text-center md:hidden">
                <Link href="/blog" className="text-sm font-bold uppercase tracking-wider text-primary hover:underline">
                    Alle Beiträge anzeigen
                </Link>
            </div>
        </SectionWrapper>
    )
}
