import { lazy, Suspense } from 'react'
import { profile, stats } from '../data/content'

const WireframeBackground = lazy(() =>
  import('./WireframeBackground').then((m) => ({ default: m.WireframeBackground })),
)

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-white px-6 pt-32 pb-20 text-black lg:px-10 lg:pt-40"
    >
      <Suspense fallback={<div className="absolute inset-0 bg-white" aria-hidden="true" />}>
        <WireframeBackground />
      </Suspense>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          <span className="text-sm text-neutral-600">{profile.availability}</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-8">
          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-7xl xl:text-8xl">
            Software engineer
          </h1>
          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-neutral-400 sm:text-6xl lg:text-7xl xl:text-8xl">
            building reliable systems
          </h1>
        </div>

        <p className="mt-12 max-w-xl text-lg leading-relaxed text-neutral-600">
          {profile.role} and {profile.university} graduate. I work across coding, AI,
          documentation, design, and data analysis — with FE certification and internship
          experience in Japan.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#focus"
            className="rounded-full bg-black px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View my focus
          </a>
          <a
            href="#contact"
            className="rounded-full border border-neutral-300 bg-white/60 px-8 py-3.5 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-black"
          >
            Get in touch →
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-neutral-200 pt-10 sm:max-w-lg">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
