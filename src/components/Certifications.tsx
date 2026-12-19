import { certifications } from '../data/content'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="text-sm text-neutral-500">Credentials</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">
            Certifications
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-wider text-neutral-500">
                  {item.year}
                </span>
                <span className="text-xs text-neutral-400">{item.issuer}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-black">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
