import { useState } from 'react'
import { site } from '../data/content'

// messages are delivered by FormSubmit (formsubmit.co): free, no account or keys needed.
// the very first message triggers a one-time activation email to the address below;
// once that link is clicked, every message lands straight in the inbox.
const ENDPOINT = `https://formsubmit.co/ajax/${site.email}`

export default function Contact() {
  const [s, setS] = useState('idle')
  async function submit(e) {
    e.preventDefault()
    const form = e.target, f = new FormData(form)
    if (f.get('_honey')) return // a bot filled the hidden field
    setS('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.get('name'), email: f.get('email'), message: f.get('message'),
          _subject: `New message from ${f.get('name')} via your portfolio`, _template: 'table', _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'send failed')
      setS('sent'); form.reset()
    } catch { setS('error') }
  }
  return (
    <form onSubmit={submit} className="grid gap-4 max-w-md">
      <input className="input" name="name" placeholder="Your name" required aria-label="Your name" />
      <input className="input" name="email" type="email" placeholder="Your email" required aria-label="Your email" />
      <textarea className="input" name="message" rows={5} placeholder="Say hi" required aria-label="Message" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex items-center gap-4">
        <button className="btn solid" disabled={s === 'sending'}>{s === 'sending' ? 'Sending…' : 'Send message'}</button>
        <span role="status" className="text-xs" style={{ color: '#6b6b6b' }}>
          {s === 'sent' && 'Thank you! I’ll reply soon.'}
          {s === 'error' && <>Couldn’t send. Email me at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></>}
        </span>
      </div>
    </form>
  )
}
