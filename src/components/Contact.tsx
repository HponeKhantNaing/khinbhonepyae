import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'ok'>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('ok')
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

            <form name="contact" onSubmit={handleSubmit} className="space-y-4">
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
                className="rounded-full bg-black px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Send message
              </button>
              {status === 'ok' && (
                <p className="text-sm text-neutral-600">
                  Your email app should open with this message. You can also write to {profile.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
