import { generateSeoMetadata } from '@/lib/seo'
import { BlogPreview } from '@/components/sections/blog-preview'

export const metadata = generateSeoMetadata({
    title: 'Blog',
    description: 'KFZ-Ratgeber von AutoTechnik Meier Göttingen: Tipps zu Inspektion, TÜV-Vorbereitung, Reifenwechsel und Fahrzeugpflege.',
    path: '/blog',
})

export default function BlogPage() {
    return <BlogPreview />
}
