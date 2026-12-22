import type { Event } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { formatEventCardDate } from '../../../lib/formatEventDate'
import { ArrowUpRightIcon } from '../../icons'
import { EventArtwork } from './EventArtwork'

const trimText = '[text-box:trim-both_cap_alphabetic]'

export function EventCard({ event, onOpen }: { event: Event; onOpen: (event: Event) => void }) {
  const date = formatEventCardDate(event.date)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[32px] bg-midnight pt-6">
      <div className="flex h-full flex-col gap-[34px]">
        <div className="flex flex-col gap-10 px-6">
          <div className="flex flex-col gap-2">
            <h3
              className={`${trimText} font-sans text-[18px] leading-[1.35] font-semibold tracking-[0.02em] text-white xl:text-[19px]`}
            >
              {event.title}
            </h3>
            <p
              className={`${trimText} line-clamp-2 font-sans text-[14px] leading-[1.45] text-silver`}
            >
              {event.brief}
            </p>
          </div>
          <div className="flex items-center justify-end gap-10">
            <div
              className={`${trimText} flex flex-1 items-start gap-2 font-display tracking-[0.02em] whitespace-nowrap text-white`}
            >
              <span className="font-display text-[80px] leading-[1.2] font-medium">
                {date.day}
              </span>
              <span className={`${trimText} text-[20px] leading-[0.93] font-normal`}>
                {date.monthLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpen(event)}
              aria-label={eventsPageCopy.card.openDetail(event.title)}
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ocean text-[#ffffff] transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <ArrowUpRightIcon className="size-[22px]" />
            </button>
          </div>
        </div>
        <EventArtwork event={event} compact className="mt-auto h-[112px] rounded-[32px]" />
      </div>
    </article>
  )
}
