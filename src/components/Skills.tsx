import { skillMeta, skills } from '../data/content'

const categories = [
  { key: 'languages' as const, label: 'Languages' },
  { key: 'frameworks' as const, label: 'Frameworks' },
  { key: 'tools' as const, label: 'Databases & Tools' },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="text-sm text-neutral-500">Expertise</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">Skills</h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {categories.map(({ key, label }) => (
            <div key={key}>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                {label}
              </h3>
              <ul className="space-y-3">
                {skills[key].map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-neutral-200 pb-3 text-lg font-medium tracking-tight text-black"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-neutral-200 pt-12 md:grid-cols-2">
          {skillMeta.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                {group.label}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neutral-300 px-3 py-1 text-sm text-neutral-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
