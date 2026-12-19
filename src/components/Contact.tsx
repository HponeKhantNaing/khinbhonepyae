import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      })

      if (!response.ok) {
        throw new Error('Form submission failed')
      }

      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="hatch-pattern rounded-2xl border border-neutral-200 bg-neutral-50 p-10 sm:p-14 lg:p-20">
          <p className="text-sm text-neutral-500">Contact</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
            Let&apos;s make an impact together.
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <p className="text-sm text-neutral-500">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block text-2xl font-bold tracking-tight text-black transition-colors hover:text-neutral-600 sm:text-3xl"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Phone</p>
                {profile.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="mt-1 block text-xl font-bold tracking-tight text-black transition-colors hover:text-neutral-600 sm:text-2xl"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
              <div>
                <p className="text-sm text-neutral-500">Location</p>
                <p className="mt-1 text-lg text-neutral-700">{profile.address}</p>
              </div>
            </div>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <label className="block">
                <span className="text-sm text-neutral-500">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-black"
                />
              </label>
              <label className="block">
                <span className="text-sm text-neutral-500">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-black"
                />
              </label>
              <label className="block">
                <span className="text-sm text-neutral-500">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-black"
                />
              </label>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-black px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'ok' && (
                <p className="text-sm text-neutral-600">Thank you. Your message has been sent.</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-neutral-600">
                  The form could not be sent. Please email {profile.email} instead.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
