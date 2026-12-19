import { navLinks, profile } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200 bg-black px-6 py-16 text-white lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="footer-wordmark font-black text-neutral-700">KHIN</p>

        <div className="mt-12 grid gap-12 border-t border-neutral-800 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center bg-white text-sm font-bold text-black">
                {profile.initials}
              </span>
              <span className="text-sm font-medium text-neutral-400">{profile.shortName}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Software engineer based in Yangon. Coding, AI, documentation, design, and data
              analysis — with a focus on accuracy and reliability.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Navigation
            </p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-2xl font-semibold tracking-tight text-white transition-colors hover:text-neutral-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Connect
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  {profile.email}
                </a>
              </li>
              {profile.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {phone.label}
                  </a>
                </li>
              ))}
              <li className="text-sm text-neutral-400">{profile.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-8">
          <p className="text-xs text-neutral-500">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
