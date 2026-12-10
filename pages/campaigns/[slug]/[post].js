import { useState } from 'react'
import Link from 'next/link'
import Layout from '../../../components/Layout'
import Reveal from '../../../components/Reveal'
import Lightbox from '../../../components/Lightbox'
import PostCarousel from '../../../components/PostCarousel'
import { campaigns } from '../../../data/content'

// one post: its slides in a grid; click a slide to view it full size
export default function Post({ slug, post }) {
  const c = campaigns.find(x => x.slug === slug)
  const i = c.posts.findIndex(p => p.slug === post), p = c.posts[i]
  const prev = c.posts[i - 1], next = c.posts[i + 1]
  const [open, setOpen] = useState(null)
  return (
    <Layout title={`${p.title} | ${c.title}`} art={['peaks-left.png', 'peaks-right.png']} label="작업">
      <article className="wrap">
        <Link href={`/campaigns/${c.slug}`} className="text-xs underline inline-block mb-10 min-h-[44px]">← {c.title}</Link>
        <Reveal><h2 className="h2">{p.title}</h2></Reveal>
        <PostCarousel post={p} first showTitle={false} onOpen={k => setOpen(k)} />
        <nav className="grid grid-cols-2 gap-4 mt-20 pt-8 brush-top" aria-label="More posts">
          <div>{prev && <Link href={`/campaigns/${c.slug}/${prev.slug}`} className="text-sm group"><span className="block text-xs mb-1" style={{ color: 'var(--muted)' }}>← Previous</span><span className="group-hover:underline">{prev.title}</span></Link>}</div>
          <div className="text-right">{next && <Link href={`/campaigns/${c.slug}/${next.slug}`} className="text-sm group"><span className="block text-xs mb-1" style={{ color: 'var(--muted)' }}>Next →</span><span className="group-hover:underline">{next.title}</span></Link>}</div>
        </nav>
      </article>
      {open !== null && <Lightbox items={p.slides.map(s => ({ src: s.src, alt: s.alt }))} index={open} onClose={() => setOpen(null)} />}
    </Layout>
  )
}
export function getStaticPaths() {
  return { paths: campaigns.flatMap(c => c.posts.map(p => ({ params: { slug: c.slug, post: p.slug } }))), fallback: false }
}
export function getStaticProps({ params }) { return { props: { slug: params.slug, post: params.post } } }
