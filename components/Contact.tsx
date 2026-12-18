'use client'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail, Copy, Check } from 'lucide-react'
import { links } from '../app/content'
import { Resume, Socials } from './Details'

const target = process.env.NEXT_PUBLIC_FORM_ENDPOINT || 'https://formsubmit.co/ajax/' + links.email
export function Contact() {
  const [status, set] = useState<'idle' | 'sending' | 'done' | 'failed' | 'activation' | 'offline'>(
    'idle',
  )
  const [copied, setCopied] = useState(false)
  const [draft, setDraft] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_honey')) return
    const message = String(data.get('message')).trim(),
      name = String(data.get('name')).trim()
    if (!name || !message) {
      form.querySelector<HTMLInputElement>(!name ? '[name=name]' : 'textarea')?.focus()
      return
    }
    setDraft(
      'mailto:' +
        links.email +
        '?subject=' +
        encodeURIComponent('Portfolio enquiry from ' + name) +
        '&body=' +
        encodeURIComponent(message + '\n\n' + name + '\n' + data.get('email')),
    )
    if (location.protocol === 'file:') {
      set('offline')
      return
    }
    set('sending')
    try {
      const response = await fetch(target, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (/activat|confirm your email/i.test(result.message || '')) {
        set('activation')
        return
      }
      if (!response.ok || String(result.success) !== 'true') throw Error()
      set('done')
      form.reset()
    } catch {
      set('failed')
    }
  }
  return (
    <div className="contact-layout">
      <div className="contact-info">
        <p>Have a project in mind or an engineering opportunity to discuss?</p>
        <div className="email-line">
          <a href={'mailto:' + links.email}>
            <Mail size={20} />
            {links.email}
          </a>
          <button
            title={copied ? 'Copied' : 'Copy email address'}
            aria-label={copied ? 'Copied' : 'Copy email address'}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(links.email)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              } catch {
                location.href = 'mailto:' + links.email
              }
            }}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <Socials />
        <Resume download />
      </div>
      <form action={target.replace('/ajax/', '/')} method="POST" onSubmit={submit}>
        <div className="fields">
          <label>
            Name
            <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={90} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <input name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
        <input type="hidden" name="_subject" value="New portfolio enquiry" />
        <label>
          Message
          <textarea
            name="message"
            required
            rows={3}
            maxLength={3500}
            onChange={(e) =>
              e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter your message.')
            }
          />
        </label>
        <button className="btn primary magnet" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
          <ArrowUpRight />
        </button>
        <p className="notice" role="status">
          {status === 'done' ? (
            'Thank you. Your message was submitted.'
          ) : status === 'offline' ? (
            <>
              Local preview. <a href={draft}>Open this message in your email app</a>
            </>
          ) : status === 'activation' || status === 'failed' ? (
            <>
              Delivery could not be confirmed. <a href={draft}>Send by email instead</a>
            </>
          ) : (
            <>
              Delivered via{' '}
              <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noreferrer">
                FormSubmit
              </a>
              .
            </>
          )}
        </p>
      </form>
    </div>
  )
}
