import { useCallback, useEffect, useRef, useState } from 'react'
import { getPlannedEvents, getUpcomingEvents, type Event } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { EventCard } from './EventCard'
import { EventDetailDialog } from './EventDetailDialog'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'
const titleClass = `${trimText} font-display text-[clamp(2rem,7vw,2.5rem)] leading-[1.2] font-semibold tracking-[0.02em] text-white sm:text-5xl xl:text-[60px]`
const gridClass = 'mt-10 grid list-none gap-6 sm:grid-cols-2 xl:mt-[74px] xl:grid-cols-4'

function EmptyState() {
  return (
    <div className="mt-10 rounded-[32px] bg-midnight px-8 py-12 text-center">
      <p className="font-display text-3xl font-semibold text-white">{eventsPageCopy.empty.title}</p>
      <p className="mt-3 text-base text-silver">{eventsPageCopy.empty.description}</p>
    </div>
  )
}

export function EventList() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const upcoming = getUpcomingEvents()
  const planned = getPlannedEvents()

  useEffect(() => {
    if (!selectedEvent) return

    return () => {
      triggerRef.current?.focus()
    }
  }, [selectedEvent])

  const openDetail = (event: Event) => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setSelectedEvent(event)
  }

  const closeDetail = useCallback(() => setSelectedEvent(null), [])

  return (
    <>
      <section
        aria-labelledby="upcoming-events-title"
        className={`${wrapClass} mt-16 sm:mt-24 xl:mt-[200px]`}
      >
        <h2 id="upcoming-events-title" className={titleClass}>
          {eventsPageCopy.upcoming.title}
        </h2>
        {upcoming.length > 0 ? (
          <ul className={gridClass}>
            {upcoming.map((event) => (
              <li key={event.code}>
                <EventCard event={event} onOpen={openDetail} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState />
        )}
      </section>

      <section
        aria-labelledby="planned-events-title"
        className={`${wrapClass} mt-16 pb-16 sm:mt-24 xl:mt-[200px] xl:pb-[88px]`}
      >
        <h2 id="planned-events-title" className={titleClass}>
          <span className="block">{eventsPageCopy.planned.titleLead}</span>{' '}
          <span className="block text-[#1a7a9e]">{eventsPageCopy.planned.titleAccent}</span>
        </h2>
        {planned.length > 0 ? (
          <ul className={gridClass}>
            {planned.map((event) => (
              <li key={event.code}>
                <EventCard event={event} onOpen={openDetail} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState />
        )}
      </section>

      {selectedEvent ? <EventDetailDialog event={selectedEvent} onClose={closeDetail} /> : null}
    </>
  )
}
