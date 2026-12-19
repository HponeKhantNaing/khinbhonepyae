import { focusAreas, focusGrid } from '../data/content'

export function Focus() {
  return (
    <section
      id="focus"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-neutral-500">Capabilities</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">
              Where I focus
            </h2>
          </div>
          <p className="max-w-sm text-sm text-neutral-600">
            Engineering, analysis, and documentation — applied with accuracy and reliability.
          </p>
        </div>

        <div className="mb-24 grid gap-6 md:grid-cols-3">
          {focusAreas.map((area, i) => (
            <article
              key={area.title}
              className="flex min-h-[280px] flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-8"
            >
              <div>
                <span className="text-xs uppercase tracking-wider text-neutral-500">
                  {String(i + 1).padStart(2, '0')} · {area.category}
                </span>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-black">{area.title}</h3>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-neutral-600">{area.description}</p>
            </article>
          ))}
        </div>

        <div className="grid border border-neutral-200 md:grid-cols-2">
          {focusGrid.map((item, i) => (
            <div
              key={item.label}
              className={`border-neutral-200 p-8 sm:p-10 lg:p-12 ${
                i % 2 === 0 ? 'md:border-r' : ''
              } ${i < 2 ? 'border-b' : ''}`}
            >
              <p className="text-sm text-neutral-500">{item.label}</p>
              <p className="mt-6 text-xl font-semibold leading-snug tracking-tight text-black sm:text-2xl">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
