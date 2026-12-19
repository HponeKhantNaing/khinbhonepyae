import { experience } from '../data/content'

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="text-sm text-neutral-500">Background</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">
            Experience
          </h2>
        </div>

        <div className="space-y-0">
          {experience.map((item, i) => (
            <div
              key={item.company}
              className={`grid gap-4 border-t border-neutral-200 py-10 sm:grid-cols-12 sm:gap-8 ${
                i === experience.length - 1 ? 'border-b' : ''
              }`}
            >
              <div className="sm:col-span-3">
                <p className="text-sm text-neutral-500">{item.period}</p>
                <p className="mt-1 text-sm text-neutral-400">{item.location}</p>
              </div>
              <div className="sm:col-span-4">
                <h3 className="text-xl font-bold tracking-tight text-black">{item.role}</h3>
                <p className="mt-1 text-neutral-600">{item.company}</p>
              </div>
              <div className="sm:col-span-5">
                <p className="text-sm leading-relaxed text-neutral-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
