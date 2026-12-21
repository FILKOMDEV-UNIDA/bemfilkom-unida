import { useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { eventStatusLabels, events, type EventStatus } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { formatEventDate } from '../../../lib/formatEventDate'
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const carouselRef = useRef<EventCardCarouselHandle>(null)
  const programmaticTarget = useRef<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [selectedIndex])

  const selectFilter = (value: Filter) => {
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

  const openDetail = (index: number) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setSelectedIndex(index)
  }

  const activeEvent = events[activeCardIndex]
  const selectedEvent = selectedIndex === null ? null : events[selectedIndex]

  return (
    <section className="relative overflow-x-clip pb-24 pt-16 sm:pt-20 lg:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,197,224,0.12),transparent)]"
      />
      <div className="relative mx-auto w-full max-w-[1512px] px-6 md:px-12 xl:px-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-8 xl:gap-12">
          <div className="lg:pt-8">
            <Intro />

            <div className="mt-12">
              <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[0.02em] text-white sm:text-5xl">
                {eventsPageCopy.upcoming.title}
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-silver">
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
                    onClick={() => selectFilter(item.value)}
                    aria-pressed={activeFilter === item.value}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${
                      activeFilter === item.value
                        ? 'border-transparent bg-aqua text-[#ffffff] shadow-[0_10px_30px_rgba(47,197,224,0.3)]'
                        : 'border-white/10 bg-white/5 text-silver hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-silver">
                {events.length} {eventsPageCopy.upcoming.countSuffix}
              </p>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="font-display text-3xl font-semibold leading-[1.15] tracking-[0.02em] text-white sm:text-4xl">
                {eventsPageCopy.planned.titleLead}{' '}
                <span className="text-aqua">{eventsPageCopy.planned.titleAccent}</span>
              </h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-silver">
                {eventsPageCopy.planned.description}
              </p>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-silver">{eventsPageCopy.hint}</p>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => carouselRef.current?.step(-1)}
                aria-label={eventsPageCopy.controls.previous}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-aqua/60 hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <LuChevronLeft className="size-5" aria-hidden />
              </button>

              <button
                type="button"
                onClick={() => carouselRef.current?.step(1)}
                aria-label={eventsPageCopy.controls.next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-aqua/60 hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <LuChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          <div className="relative mt-6 h-[560px] sm:h-[640px] lg:mt-0 lg:h-[calc(100vh-7rem)] lg:max-h-[820px] lg:min-h-[600px]">
            {events.length > 0 ? (
              <EventCardCarousel
                ref={carouselRef}
                cards={cards}
                ariaLabel={eventsPageCopy.carousel.label}
                backLabel={eventsPageCopy.carousel.backLabel}
                openLabel={eventsPageCopy.carousel.openDetail}
                onActiveChange={handleActiveChange}
                onOpen={openDetail}
              />
            ) : (
              <div className="flex h-full items-center justify-center rounded-[32px] border border-white/10 bg-midnight px-8 text-center">
                <div>
                  <p className="font-display text-3xl font-semibold text-white">
                    {eventsPageCopy.empty.title}
                  </p>
                  <p className="mt-3 text-base text-silver">{eventsPageCopy.empty.description}</p>
                </div>
              </div>
            )}
          </div>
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

      {selectedEvent ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <div
            aria-hidden
            onClick={() => setSelectedIndex(null)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-detail-title"
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-white/10 bg-midnight text-white shadow-[0_30px_80px_rgba(2,6,23,0.55)]"
          >
            <div className="relative h-52 w-full overflow-hidden sm:h-64">
              <img
                src={selectedEvent.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={eventsPageCopy.detail.close}
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-[#ffffff] backdrop-blur transition hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <LuX className="size-5" aria-hidden />
              </button>
              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-[#ffffff]/85 backdrop-blur">
                {selectedEvent.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1 text-xs font-semibold text-aqua">
                  {eventStatusLabels[selectedEvent.status]}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-silver">
                  {selectedEvent.code}
                </span>
              </div>

              <h2
                id="event-detail-title"
                className="mt-4 font-display text-3xl font-semibold leading-[1.15] tracking-[0.02em] text-white sm:text-4xl"
              >
                {selectedEvent.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-silver">
                {selectedEvent.summary}
              </p>

              <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {eventsPageCopy.detail.date}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    {formatEventDate(selectedEvent.date).full}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {eventsPageCopy.detail.location}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    {selectedEvent.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {eventsPageCopy.detail.category}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    {selectedEvent.category}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {eventsPageCopy.detail.code}
                  </dt>
                  <dd className="mt-1 font-mono text-base font-medium text-white">
                    {selectedEvent.code}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
