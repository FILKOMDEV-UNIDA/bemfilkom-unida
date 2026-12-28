import { useMemo, useState } from 'react'
import {
  eventStatusLabels,
  eventStatuses,
  events,
  getCompletedEvents,
  getPlannedEvents,
  getUpcomingEvents,
  type Event,
  type EventStatus,
} from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { EventRow, FeaturedEventCard } from './EventCard'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'
const titleClass = `${trimText} font-display text-[clamp(2rem,7vw,2.5rem)] leading-[1.2] font-semibold tracking-[0.02em] text-white sm:text-5xl xl:text-[60px]`
const chipClass =
  'min-h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua'
const activeChipClass = 'border-ocean bg-ocean text-white'
const idleChipClass = 'border-white/15 bg-midnight text-silver hover:text-white'
const monthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' })

type StatusFilter = 'all' | EventStatus

function groupByMonth(items: Event[]) {
  const groups: { label: string; items: Event[] }[] = []
  for (const event of items) {
    const label = monthFormatter.format(new Date(`${event.date}T00:00:00`))
    const last = groups[groups.length - 1]
    if (last?.label === label) last.items.push(event)
    else groups.push({ label, items: [event] })
  }
  return groups
}

function EmptyState() {
  return (
    <div className="mt-10 rounded-[32px] bg-midnight px-8 py-12 text-center">
      <p className="font-display text-3xl font-semibold text-white">{eventsPageCopy.empty.title}</p>
      <p className="mt-3 text-base text-silver">{eventsPageCopy.empty.description}</p>
    </div>
  )
}

function MonthList({ groups }: { groups: { label: string; items: Event[] }[] }) {
  return (
    <div className="mt-10 flex flex-col gap-10 xl:mt-[74px]">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="text-sm font-semibold tracking-[0.14em] text-silver uppercase">
            {group.label}
          </h3>
          <ul className="mt-4 flex list-none flex-col gap-3">
            {group.items.map((event) => (
              <li key={event.code}>
                <EventRow event={event} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function EventList() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const categories = useMemo(() => [...new Set(events.map((event) => event.category))], [])
  const filtered = useMemo(
    () =>
      events.filter(
        (event) =>
          (statusFilter === 'all' || event.status === statusFilter) &&
          (categoryFilter === 'all' || event.category === categoryFilter),
      ),
    [statusFilter, categoryFilter],
  )
  const upcoming = getUpcomingEvents(filtered)
  const planned = getPlannedEvents(filtered)
  const completed = getCompletedEvents(filtered)

  const active =
    statusFilter === 'completed'
      ? []
      : [...upcoming, ...planned].sort((a, b) => a.date.localeCompare(b.date))
  const featured = statusFilter === 'all' ? active[0] : undefined
  const agenda = featured ? active.slice(1) : active
  const archive = statusFilter === 'completed' ? completed : []

  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: eventsPageCopy.filters.all },
    ...eventStatuses.map((status) => ({ value: status, label: eventStatusLabels[status] })),
  ]
  const categoryOptions = [
    { value: 'all', label: eventsPageCopy.filters.allCategory },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  return (
    <>
      <div className={`${wrapClass} mt-12 flex flex-col gap-3 sm:mt-16 xl:mt-[120px]`}>
        <div
          role="group"
          aria-label={eventsPageCopy.filters.statusLabel}
          className="flex flex-wrap gap-2"
        >
          {statusOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={statusFilter === option.value}
              onClick={() => setStatusFilter(option.value)}
              className={`${chipClass} ${statusFilter === option.value ? activeChipClass : idleChipClass}`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label={eventsPageCopy.filters.categoryLabel}
          className="flex flex-wrap gap-2"
        >
          {categoryOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={categoryFilter === option.value}
              onClick={() => setCategoryFilter(option.value)}
              className={`${chipClass} ${categoryFilter === option.value ? activeChipClass : idleChipClass}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {featured && (
        <section
          aria-labelledby="featured-events-title"
          className={`${wrapClass} mt-12 sm:mt-16 xl:mt-[80px]`}
        >
          <h2 id="featured-events-title" className={titleClass}>
            {eventsPageCopy.featured.title}
          </h2>
          <FeaturedEventCard event={featured} />
        </section>
      )}

      {agenda.length > 0 && (
        <section
          aria-labelledby="agenda-events-title"
          className={`${wrapClass} mt-16 sm:mt-24 xl:mt-[120px]`}
        >
          <h2 id="agenda-events-title" className={titleClass}>
            {eventsPageCopy.agenda.title}
          </h2>
          <MonthList groups={groupByMonth(agenda)} />
        </section>
      )}

      {statusFilter === 'completed' && (
        <section
          aria-labelledby="completed-events-title"
          className={`${wrapClass} mt-12 pb-16 sm:mt-16 xl:mt-[80px] xl:pb-[88px]`}
        >
          <h2 id="completed-events-title" className={titleClass}>
            {eventsPageCopy.archive.title}
          </h2>
          {archive.length > 0 ? <MonthList groups={groupByMonth(archive)} /> : <EmptyState />}
        </section>
      )}

      {!featured && agenda.length === 0 && statusFilter !== 'completed' && (
        <div className={`${wrapClass} pb-16 xl:pb-[88px]`}>
          <EmptyState />
        </div>
      )}
    </>
  )
}
