import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import { site } from '../data/content'

export default function ContactPage() {
  return (
    <Layout title="Contact" art={['watermelon-left.png', 'watermelon-right.png']} label="연락">
      <section className="wrap">
        <Reveal><h2 className="h2">Feel free to reach out!</h2>
          <p className="p mb-10">The best way to reach me is by email.</p>
          <div className="text-sm leading-8">
            {site.emails.map(([label, email]) => (
              <p key={email}>{label}: <a className="underline underline-offset-4" href={`mailto:${email}`}>{email}</a></p>
            ))}
          </div>
        </Reveal>
      </section>
    </Layout>
  )
}
