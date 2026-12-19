import { interests, languages, profile } from '../data/content'

export function About() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200 bg-white px-6 py-24 text-black lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <p className="text-sm text-neutral-500">About</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">
              Who I am
            </h2>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden bg-neutral-100">
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top grayscale"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="whitespace-pre-line text-lg leading-relaxed text-neutral-700">
              {profile.bio}
            </p>
            <div className="mt-10 space-y-4 border-t border-neutral-200 pt-10">
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Name</span>
                <span className="text-right font-medium text-black">{profile.name}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Date of birth</span>
                <span className="text-right font-medium text-black">{profile.birthDate}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Role</span>
                <span className="text-right font-medium text-black">{profile.role}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">University</span>
                <span className="text-right font-medium text-black">{profile.university}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Location</span>
                <span className="text-right font-medium text-black">{profile.address}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Email</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-right font-medium text-black transition-colors hover:text-neutral-600"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="shrink-0 text-neutral-500">Phone</span>
                <span className="text-right font-medium text-black">
                  {profile.phones.map((phone, index) => (
                    <span key={phone.href}>
                      {index > 0 ? ' / ' : ''}
                      <a href={phone.href} className="transition-colors hover:text-neutral-600">
                        {phone.label}
                      </a>
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-8 border-t border-neutral-200 pt-10 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Languages
                </p>
                <ul className="mt-4 space-y-2">
                  {languages.map((language) => (
                    <li key={language.name} className="text-sm text-neutral-700">
                      <span className="font-medium text-black">{language.name}</span>
                      <span className="text-neutral-500"> — {language.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Interests
                </p>
                <ul className="mt-4 space-y-2">
                  {interests.map((interest) => (
                    <li key={interest} className="text-sm font-medium text-black">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
