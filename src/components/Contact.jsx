import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { profile } from '../data/site'
import { LinkedInIcon } from './BrandIcons'

const SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const emailjsReady = Boolean(SERVICE && TEMPLATE && PUBLIC_KEY)

const field =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg placeholder:text-muted/60 focus:border-brass focus:outline-none focus:ring-0'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const { name, email, message } = Object.fromEntries(new FormData(form))
    if (!emailjsReady) {
      const subject = encodeURIComponent(`Hello from ${name}`)
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(SERVICE, TEMPLATE, { from_name: name, reply_to: email, message }, { publicKey: PUBLIC_KEY })
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:py-32">
        <div>
          <h2 className="display-md text-[clamp(3.2rem,8vw,6.5rem)]">Write to Sasidhar</h2>
          <p className="mt-8 max-w-[38ch] text-lg leading-relaxed opacity-75">
            For DevOps roles, infrastructure work or a conversation about Azure and Kubernetes.
          </p>
          <div className="mt-10 space-y-4 text-lg">
            <p>
              <a href={`mailto:${profile.email}`} className="fine-link">
                {profile.email}
              </a>
            </p>
            {profile.phone && (
              <p>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="fine-link">
                  {profile.phone}
                </a>
              </p>
            )}
            <p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 opacity-90 transition-opacity hover:opacity-100"
              >
                <LinkedInIcon /> <span className="fine-link">LinkedIn</span>
              </a>
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-8 self-end [--color-line:color-mix(in_srgb,var(--color-ink)_28%,transparent)]">
          <label className="block">
            <span className="text-[15px] opacity-70">Your name</span>
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block">
            <span className="text-[15px] opacity-70">Email</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block">
            <span className="text-[15px] opacity-70">Message</span>
            <textarea name="message" required rows={4} className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="border border-brass px-8 py-3.5 text-[15px] tracking-wide text-ink transition-colors hover:bg-brass hover:text-paper disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending message' : 'Send message'}
            </button>
            <p role="status" aria-live="polite" className="text-[15px]">
              {status === 'sent' && 'Message sent. Sasidhar will reply by email.'}
              {status === 'error' && (
                <>
                  The message didn't send. Email{' '}
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>{' '}
                  instead.
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
