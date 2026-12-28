import { Link } from '@tanstack/react-router'
import { formatEventDate } from '../../../lib/formatEventDate'
import { getArticleSlugForEvent } from '../../../data/articles'
import { eventStatusLabels, type Event } from '../../../data/events'
import { eventsPageCopy } from '../../../data/eventsPage'
import { ArrowUpRightIcon, ChevronRightIcon } from '../../icons'

const trimText = '[text-box:trim-both_cap_alphabetic]'

export function FeaturedEventCard({ event }: { event: Event }) {
  const date = formatEventDate(event.date)
  const articleSlug = getArticleSlugForEvent(event.code)

  return (
    <div className="relative mt-10 flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-[32px] bg-midnight sm:min-h-[480px] xl:mt-[74px] xl:min-h-[540px]">
      {event.image && (
        <img
          src={event.image}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,33,0.55)_0%,rgba(4,13,33,0.25)_35%,rgba(4,13,33,0.85)_75%,rgba(4,13,33,0.98)_100%)]"
      />

      <div className="relative flex items-center justify-between gap-4 p-6 sm:p-8 xl:p-10">
        <span className="rounded-full border border-aqua/40 bg-midnight/70 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-aqua uppercase backdrop-blur-sm">
          {eventStatusLabels[event.status]}
        </span>
        <span className="font-mono text-xs tracking-[0.16em] text-white/70 uppercase">
          {event.code}
        </span>
      </div>

      <div className="relative flex flex-col gap-4 p-6 sm:p-8 xl:p-10">
        <div className="flex items-baseline gap-2 font-display text-[#ffffff]">
          <span className="text-4xl leading-none font-medium sm:text-5xl">{date.day}</span>
          <span className="text-base font-medium tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
            {date.month}
          </span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h3
              className={`${trimText} font-display text-3xl leading-[1.15] font-semibold text-[#ffffff] sm:text-4xl xl:text-5xl`}
            >
              {event.title}
            </h3>
            <p className="max-w-2xl text-base leading-[1.45] text-[rgba(255,255,255,0.85)] sm:text-lg">
              {event.brief}
            </p>
          </div>
          {articleSlug && (
            <Link
              to="/articles/$slug"
              params={{ slug: articleSlug }}
              aria-label={eventsPageCopy.card.readArticle(event.title)}
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ocean text-white transition-colors hover:bg-[#1a7a9e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <ArrowUpRightIcon className="size-[22px]" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export function EventRow({ event }: { event: Event }) {
  const date = formatEventDate(event.date)
  const articleSlug = getArticleSlugForEvent(event.code)

  return (
    <div className="flex min-h-[76px] w-full items-center gap-4 rounded-[20px] bg-midnight px-5 py-4 text-left sm:gap-6 sm:px-6">
      <div className="flex w-14 shrink-0 items-baseline gap-1 font-display text-white">
        <span className="text-2xl leading-none font-semibold">{date.day}</span>
        <span className="text-xs font-medium text-silver uppercase">{date.month}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className={`${trimText} text-base font-semibold text-white sm:text-lg`}>
          {event.title}
        </span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-silver">
          <span>{event.category}</span>
          {event.status !== 'planned' && (
            <span className="text-aqua">{eventStatusLabels[event.status]}</span>
          )}
        </span>
      </div>
      {articleSlug && (
        <Link
          to="/articles/$slug"
          params={{ slug: articleSlug }}
          aria-label={eventsPageCopy.card.readArticle(event.title)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-white/15 px-3.5 text-xs font-semibold text-white transition-colors hover:border-aqua hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
        >
          {eventsPageCopy.card.readLabel}
          <ChevronRightIcon className="size-3.5" />
        </Link>
      )}
    </div>
  )
}
