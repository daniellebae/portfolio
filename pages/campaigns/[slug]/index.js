import Link from 'next/link'
import Layout from '../../../components/Layout'
import Reveal from '../../../components/Reveal'
import { campaigns } from '../../../data/content'

// one campaign: just its posts, each a simple link to its own page
export default function Campaign({ slug }) {
  const c = campaigns.find(x => x.slug === slug)
  return (
    <Layout title={c.title} art={['peaks-left.png', 'peaks-right.png']} label="작업">
      <article className="wrap">
        <Link href="/campaigns" className="text-xs underline inline-block mb-10 min-h-[44px]">← All campaigns</Link>
        <Reveal><h2 className="h2">{c.title}</h2></Reveal>
        <Reveal delay={80}><ul className="link-list brush-list mt-6">
          {c.posts.map(p => <li key={p.slug}><Link href={`/campaigns/${c.slug}/${p.slug}`}>{p.title} <span aria-hidden="true">→</span></Link></li>)}
        </ul></Reveal>
      </article>
    </Layout>
  )
}
export function getStaticPaths() { return { paths: campaigns.map(c => ({ params: { slug: c.slug } })), fallback: false } }
export function getStaticProps({ params }) { return { props: { slug: params.slug } } }
