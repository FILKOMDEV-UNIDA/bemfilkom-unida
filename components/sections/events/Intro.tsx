import { eventsPageCopy } from '../../../data/eventsPage'

export function Intro() {
  return (
    <div>
      <h1 className="font-display text-[clamp(3.25rem,12vw,7rem)] font-semibold leading-[0.95] tracking-[0.01em] text-white">
        {eventsPageCopy.hero.title}
        <span className="text-aqua">.</span>
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-silver sm:text-lg">
        {eventsPageCopy.hero.description}
      </p>
    </div>
  )
}
