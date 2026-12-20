import { eventsPageCopy } from '../../../data/eventsPage'

export function Intro() {
  return (
    <div>
      <h1 className="text-5xl font-extrabold tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl xl:text-8xl">
        {eventsPageCopy.hero.title}
        <span
          className="ml-1 inline-block size-[0.14em] rounded-full bg-[var(--accent)]"
          aria-hidden="true"
        />
        <span className="sr-only">.</span>
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)]">
        {eventsPageCopy.hero.description}
      </p>
    </div>
  )
}
