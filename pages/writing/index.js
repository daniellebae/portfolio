import Link from 'next/link'
import Layout from '../../components/Layout'
import Reveal from '../../components/Reveal'
import { writings } from '../../data/content'
export default function Writing() {
  return (
    <Layout title="Written works" art={['lotus-bird-left.png', 'lotus-bird-right.png']} label="글">
      <section className="wrap">
        <Reveal><h2 className="h2">Articles and such.</h2>
          <p className="p mb-6">Click any piece to read more.</p></Reveal>
        <ul className="mt-6">{writings.map((w, i) => <Reveal key={w.slug} delay={i * 70}><li>
          <Link href={`/writing/${w.slug}`} className="grid md:grid-cols-[90px_1fr_110px] gap-2 md:gap-6 py-6 group brush-top">
            <span className="text-xs" style={{ color: 'var(--muted)' }}>{w.kind}</span>
            <span><span className="text-base font-normal group-hover:underline">{w.title}</span><span className="block text-sm mt-1" style={{ color: 'var(--muted)' }}>{w.blurb}</span></span>
            <span className="text-xs md:text-right" style={{ color: 'var(--muted)' }}>{w.date}</span></Link></li></Reveal>)}</ul>
      </section>
    </Layout>
  )
}
