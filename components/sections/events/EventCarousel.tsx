import { useRef, useState } from 'react'
import { eventStatusLabels, events, type EventStatus } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import {
  EventCardCarousel,
  type EventCardCarouselHandle,
  type EventCardTone,
} from '../../ui/3d-card-carousel'
import { Intro } from './Intro'

type Filter = 'all' | EventStatus

const filters: { value: Filter, label: string }[] = [
  { value: 'all', label: eventsPageCopy.filters.all },
  { value: 'upcoming', label: eventStatusLabels.upcoming },
  { value: 'planned', label: eventStatusLabels.planned },
  { value: 'completed', label: eventStatusLabels.completed },
]

const statusTones: Record<EventStatus, EventCardTone> = {
  upcoming: 'sky',
  planned: 'amber',
  completed: 'emerald',
}

const cards = events.map((event) => ({
  title: event.title,
  date: event.date,
  category: event.category,
  status: eventStatusLabels[event.status],
  location: event.location,
  summary: event.summary,
  code: event.code,
  image: event.image,
  video: event.video,
  tone: statusTones[event.status],
}))

export function EventCarousel() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [activeCardIndex, setActiveCardIndex] = useState(0)
  const carouselRef = useRef<EventCardCarouselHandle>(null)
  const programmaticTarget = useRef<number | null>(null)

  const handleSelect = (value: Filter) => {
    setActiveFilter(value)
    const targetIndex =
      value === 'all' ? 0 : events.findIndex((event) => event.status === value)
    if (targetIndex >= 0) {
      programmaticTarget.current = targetIndex
      carouselRef.current?.goTo(targetIndex)
    }
  }

  const handleActiveChange = (index: number) => {
    setActiveCardIndex(index)
    const programmatic = programmaticTarget.current
    if (programmatic !== null) {
      programmaticTarget.current = null
      if (index === programmatic) return
    }
    const status = events[index]?.status
    if (status) setActiveFilter(status)
  }

  const activeEvent = events[activeCardIndex]

  return (
    <section className="relative">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-8">
        <div className="lg:pt-6">
          <Intro />

          <div className="mt-12">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {eventsPageCopy.upcoming.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {eventsPageCopy.upcoming.description}
            </p>

            <div
              className="mt-6 flex flex-wrap gap-2"
              role="group"
              aria-label={eventsPageCopy.filters.groupLabel}
            >
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleSelect(item.value)}
                  aria-pressed={activeFilter === item.value}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    activeFilter === item.value
                      ? 'border-transparent bg-[var(--accent)] text-white shadow-[0_10px_30px_rgba(37,99,235,0.35)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
              {events.length} {eventsPageCopy.upcoming.countSuffix}
            </p>
          </div>

          <div className="mt-10 border-t border-[var(--border)] pt-8">
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-3xl">
              {eventsPageCopy.planned.titleLead}{' '}
              <span className="text-[var(--accent)]">{eventsPageCopy.planned.titleAccent}</span>
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {eventsPageCopy.planned.description}
            </p>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[var(--muted)]">
            {eventsPageCopy.hint}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => carouselRef.current?.step(-1)}
              aria-label={eventsPageCopy.controls.previous}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-blue-400/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => carouselRef.current?.step(1)}
              aria-label={eventsPageCopy.controls.next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-blue-400/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative mt-10 h-[560px] sm:h-[640px] lg:mt-0 lg:h-[calc(100vh-6rem)] lg:max-h-[820px] lg:min-h-[600px]">
          <EventCardCarousel
            ref={carouselRef}
            cards={cards}
            ariaLabel={eventsPageCopy.carousel.label}
            backLabel={eventsPageCopy.carousel.backLabel}
            onActiveChange={handleActiveChange}
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {activeEvent
          ? eventsPageCopy.carousel.announce(
              activeCardIndex,
              events.length,
              activeEvent.title,
              eventStatusLabels[activeEvent.status],
            )
          : ''}
      </p>
    </section>
  )
}
