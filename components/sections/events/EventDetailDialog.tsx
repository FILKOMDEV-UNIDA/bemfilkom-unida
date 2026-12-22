import { useEffect, useRef } from 'react'
import { LuX } from 'react-icons/lu'
import { eventStatusLabels, type Event } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { EventArtwork } from './EventArtwork'

export function EventDetailDialog({
  event,
  onClose,
}: {
  event: Event
  onClose: () => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-detail-title"
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-white/10 bg-midnight text-white shadow-[0_30px_80px_rgba(2,6,23,0.55)]"
      >
        <div className="relative h-52 w-full overflow-hidden sm:h-64">
          <EventArtwork event={event} className="size-full" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={eventsPageCopy.detail.close}
            className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-[#ffffff] backdrop-blur transition hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
          >
            <LuX className="size-5" aria-hidden />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1 text-xs font-semibold text-aqua">
              {eventStatusLabels[event.status]}
            </span>
            <span className="font-mono text-xs tracking-[0.16em] text-silver uppercase">
              {event.code}
            </span>
          </div>

          <h2
            id="event-detail-title"
            className="mt-4 font-display text-3xl leading-[1.15] font-semibold tracking-[0.02em] text-white sm:text-4xl"
          >
            {event.title}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-silver">{event.summary}</p>

          <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-silver uppercase">
                {eventsPageCopy.detail.time}
              </dt>
              <dd className="mt-1 text-base font-medium text-white">{event.time}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-silver uppercase">
                {eventsPageCopy.detail.target}
              </dt>
              <dd className="mt-1 text-base font-medium text-white">{event.target}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-silver uppercase">
                {eventsPageCopy.detail.category}
              </dt>
              <dd className="mt-1 text-base font-medium text-white">{event.category}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-silver uppercase">
                {eventsPageCopy.detail.code}
              </dt>
              <dd className="mt-1 font-mono text-base font-medium text-white">{event.code}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
