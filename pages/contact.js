import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import { site } from '../data/content'

export default function ContactPage() {
  return (
    <Layout title="Contact">
      <section className="wrap">
        <Reveal><h2 className="h2">Feel free to reach out!</h2>
          <p className="p mb-10">The best way to reach me is by email.</p>
          <dl className="max-w-md">
            {site.emails.map(([label, email]) => (
              <div key={email} className="flex justify-between items-baseline gap-6 py-5 text-sm" style={{ borderTop: '1px solid var(--line)' }}>
                <dt style={{ color: '#6b6b6b' }}>{label}</dt>
                <dd><a className="underline underline-offset-4" href={`mailto:${email}`}>{email}</a></dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </Layout>
  )
}
