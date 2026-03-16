import { generateSeoMetadata } from '@/lib/seo'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { CtaBanner } from '@/components/sections/cta-banner'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
    const { slug } = await params
    return generateSeoMetadata({
        title: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        path: `/blog/${slug}`,
    })
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params

    return (
        <>
            <SectionWrapper>
                <article className="mx-auto max-w-3xl">
                    <p className="mb-4 text-sm text-muted-foreground">AutoTechnik Meier · Ratgeber</p>
                    <h1 className="mb-6 font-heading text-4xl font-bold md:text-5xl">
                        {slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                    </h1>
                    <div className="prose prose-lg max-w-none">
                        <p>Dieser Artikel wird in Kürze veröffentlicht. AutoTechnik Meier teilt hier regelmäßig Expertenwissen rund um Inspektion, TÜV, Reifenservice und Fahrzeugtechnik in Göttingen.</p>
                        <p>Haben Sie schon jetzt Fragen? Unser Team steht Ihnen unter <strong>+49 551 63 41 800</strong> oder per E-Mail an <strong>service@autotechnik-meier.de</strong> zur Verfügung.</p>
                    </div>
                </article>
            </SectionWrapper>
            <CtaBanner />
        </>
    )
}
