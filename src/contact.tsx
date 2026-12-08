import { useState, type FormEvent } from 'react'
import { Check, Copy } from 'lucide-react'
import { person } from './data'
import { Section } from './ui'

const minimumLength = 30
const minimumWords = 5
const maximumLength = 1500

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'unavailable'>('idle')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [openedDraft, setOpenedDraft] = useState(false)

  async function copy() {
    try { await navigator.clipboard.writeText(person.email); setCopyStatus('copied') }
    catch { setCopyStatus('unavailable') }
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name') ?? '').replace(/\s+/g, ' ').trim()
    const email = String(fields.get('email') ?? '').trim()
    const note = message.trim()
    setOpenedDraft(false)
    if (!name) {
      setError('Enter your name.')
      form.querySelector<HTMLInputElement>('[name="name"]')?.focus()
      return
    }
    if (note.length < minimumLength || note.split(/\s+/u).length < minimumWords) {
      setError('Enter at least 30 characters and 5 words.')
      form.querySelector<HTMLTextAreaElement>('textarea')?.focus()
      return
    }
    setError('')
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${note.replace(/\r?\n/g, '\r\n')}\r\n\r\nFrom ${name} (${email})`)
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
    setOpenedDraft(true)
  }

  return <Section id="contact" className="contact-section dark portfolio-contact" title="Let’s" emphasis="talk.">
    <p className="portfolio-contact-intro">Have an internship opportunity, an app idea, or a question about one of my projects? Tell me what you have in mind.</p>
    <form className="portfolio-contact-form" onSubmit={openDraft} aria-label="Contact form">
      <div className="portfolio-contact-field">
        <label htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
        <input id="contact-name" name="name" placeholder="Your name" autoComplete="name" required maxLength={100} />
      </div>
      <div className="portfolio-contact-field">
        <label htmlFor="contact-email">Email <span aria-hidden="true">*</span></label>
        <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} />
      </div>
      <div className="portfolio-contact-field">
        <label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" placeholder="What would you like to work on together?" rows={5} required minLength={minimumLength} maxLength={maximumLength} value={message}
          onChange={event => { setMessage(event.currentTarget.value); setError(''); setOpenedDraft(false) }} aria-describedby="contact-message-hint" />
        <p id="contact-message-hint" className="portfolio-contact-help">{message.length.toLocaleString('en-IN')} characters · 30 characters and 5 words minimum</p>
      </div>
      <button className="portfolio-contact-submit" type="submit">Send Message</button>
      <p className="portfolio-contact-help">Opens a draft in your email app for you to send.</p>
      {(error || openedDraft) && <p className="portfolio-contact-status" role="status">{error || 'Continue in your email app to send. If it didn’t open, you can email me directly below.'}</p>}
    </form>
    <div className="portfolio-contact-direct">
      <div className="portfolio-contact-address">
        <a href={'mailto:' + person.email}>{person.email}</a>
        <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copy}>
          {copyStatus === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        </button>
      </div>
      <p className="sr-only" role="status">{copyStatus === 'copied' ? 'Email address copied.' : copyStatus === 'unavailable' ? 'Could not copy. You can select the email address.' : ''}</p>
    </div>
  </Section>
}
