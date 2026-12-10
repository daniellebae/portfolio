import Link from 'next/link'
import Layout from '../../components/Layout'
import Reveal from '../../components/Reveal'
import { campaigns } from '../../data/content'

// a simple list of campaigns: each name opens its list of posts
export default function Campaigns() {
  return (
    <Layout title="My campaigns" art={['peaks-left.png', 'peaks-right.png']} label="작업">
      <section className="wrap">
        <Reveal><h2 className="h2">Marketing projects I’ve worked on so far.</h2>
          <p className="p mb-12 one-line">My work over the past three(ish) years. Click on any campaign to learn more about it.</p></Reveal>
        <Reveal delay={80}><ul className="link-list brush-list">
          {campaigns.map(c => <li key={c.slug}><Link href={`/campaigns/${c.slug}`}>{c.title} <span aria-hidden="true">→</span></Link></li>)}
        </ul></Reveal>
      </section>
    </Layout>
  )
}
