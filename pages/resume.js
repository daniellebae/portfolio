import { useState } from 'react'
import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import Stamp from '../components/Stamp'
import { resumes, resumeLinks } from '../data/resume'

// the resume, embedded as the page itself: the paper melts into the background.
// a red stamp switches between the one-page and full versions.
export default function Resume() {
  const [which, setWhich] = useState('short')
  const r = resumes[which], full = which === 'full'
  return (
    <Layout title="Resume" art={['bamboo-bird-left.png', 'bamboo-bird-right.png']} label="이력서">
      <section className="wrap">
        <Reveal>
          <div className="flex items-start justify-between gap-6">
            <div><h2 className="h2">Resume</h2>
              <p className="p mb-8">A quick look at what I’ve done over the years.</p></div>
            <Stamp text={full ? 'SHORT' : 'FULL'} hint={full ? 'One page' : 'See more'}
              label={full ? 'Show the one-page resume' : 'Show the full resume'} onClick={() => setWhich(full ? 'short' : 'full')} />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10">
            <a className="btn solid" href={r.pdf} download={r.download}>Download PDF</a>
            <span className="text-xs" style={{ color: 'var(--muted)' }}>
              {resumeLinks.map(([k, href], i) => <span key={k}>{i > 0 && ' · '}<a className="underline" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{k}</a></span>)}
            </span>
          </div>
        </Reveal>
        <div key={which} className="resume-pages lang-fade">
          {r.pages.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={i === 0 ? `Danielle Bae’s ${full ? 'full' : 'one-page'} resume${r.pages.length > 1 ? `, page ${i + 1} of ${r.pages.length}` : ''}` : `Page ${i + 1} of ${r.pages.length}`}
              className="resume-page" loading={i === 0 ? 'eager' : 'lazy'} />
          ))}
          <div className="sr-only">{r.text}</div>
        </div>
      </section>
    </Layout>
  )
}
