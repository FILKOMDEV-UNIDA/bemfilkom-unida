import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { events } from '../../../data/home'
import { getMonthGrid, toISODate } from '../../../lib/calendar'

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const monthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' })
const dayFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const sortedEvents = [...events].sort((a, b) => a.date.localeCompare(b.date))

function formatDateLong(isoDate: string) {
  return dayFormatter.format(new Date(`${isoDate}T00:00:00`))
}

export function Timeline() {
  const today = toISODate(new Date())

  const [view, setView] = useState(() => {
    const date = new Date()
    return { year: date.getFullYear(), month: date.getMonth() + 1 }
  })
  const [selectedDate, setSelectedDate] = useState(today)

  const grid = useMemo(() => getMonthGrid(view.year, view.month), [view])
  const eventDates = useMemo(() => new Set(sortedEvents.map((item) => item.date)), [])
  const panelEvent = sortedEvents.find((item) => item.date === selectedDate)
  const upcomingEvent = sortedEvents.find((item) => item.date > selectedDate)

  const moveMonth = (delta: number) =>
    setView((current) => {
      const date = new Date(current.year, current.month - 1 + delta, 1)
      return { year: date.getFullYear(), month: date.getMonth() + 1 }
    })

  const selectDay = (date: string) => {
    setSelectedDate(date)
    const parsed = new Date(`${date}T00:00:00`)
    setView({ year: parsed.getFullYear(), month: parsed.getMonth() + 1 })
  }

  return (
    <section id="timeline" className="mx-auto mt-[50px] max-w-[1512px] px-6 md:px-12 xl:px-24">
      <div className="rounded-[40px] bg-midnight px-6 py-12 md:px-12 xl:px-[45px] xl:pb-[45px] xl:pt-[47px]">
        <p className="font-display text-5xl font-semibold leading-[1.1] tracking-[0.02em] md:text-7xl xl:text-[96px]">
          time-line
          <br />
          <span className="text-ocean">Programs.</span>
        </p>
        <div className="mt-10 flex flex-col gap-3 xl:mt-[35px] xl:flex-row">
          <div className="rounded-[18px] bg-night p-6 md:p-12 xl:w-[738px] xl:shrink-0 xl:px-16 xl:py-14">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold md:text-4xl">
                  {monthFormatter.format(new Date(view.year, view.month - 1, 1))}
                </p>
                <img src="/images/home/cal-chevron.svg" alt="" aria-hidden className="h-6 w-3" />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Bulan sebelumnya"
                  onClick={() => moveMonth(-1)}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                >
                  <LuChevronLeft className="size-6" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label="Bulan berikutnya"
                  onClick={() => moveMonth(1)}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                >
                  <LuChevronRight className="size-6" aria-hidden />
                </button>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-7">
              {weekdays.map((day) => (
                <p key={day} className="text-center text-sm font-semibold text-neutral-500">
                  {day}
                </p>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-7">
              {grid.map((day) => {
                const selected = day.date === selectedDate
                const isToday = day.date === today
                const hasEvent = eventDates.has(day.date)
                return (
                  <button
                    key={day.date}
                    type="button"
                    aria-label={formatDateLong(day.date)}
                    aria-current={isToday ? 'date' : undefined}
                    aria-pressed={selected}
                    onClick={() => selectDay(day.date)}
                    className={`relative flex h-[52px] items-center justify-center text-base transition-colors md:h-[69px] ${
                      day.inMonth ? 'text-white' : 'text-[#808080]'
                    } ${
                      selected
                        ? 'rounded-[18px] bg-aqua font-bold text-night hover:bg-aqua'
                        : 'hover:bg-white/10'
                    } ${isToday && !selected ? 'font-bold text-aqua' : ''}`}
                  >
                    {day.day}
                    {hasEvent && !selected && (
                      <span
                        aria-hidden
                        className="absolute bottom-1.5 size-1.5 rounded-full bg-aqua md:bottom-2.5"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="rounded-[18px] bg-night p-6 md:p-[30px] xl:flex-1">
            {panelEvent ? (
              <div className="flex h-full flex-col justify-between gap-10">
                <div className="flex flex-col gap-6">
                  {panelEvent.image && (
                    <img
                      src={panelEvent.image}
                      alt=""
                      aria-hidden
                      className="h-[180px] w-full rounded-[18px] object-cover"
                    />
                  )}
                  <p className="w-fit rounded-full border-[1.5px] border-aqua-deep px-[15px] py-2 text-sm font-semibold text-aqua-soft">
                    {panelEvent.badge}
                  </p>
                  <div>
                    <p className="font-display text-4xl font-semibold md:text-[48px]">
                      {panelEvent.title}
                    </p>
                    <p className="mt-2 text-xl font-medium text-silver md:text-2xl">
                      {panelEvent.department}
                    </p>
                  </div>
                  {panelEvent.team.length > 0 && (
                    <div className="flex flex-col gap-5">
                      <p className="text-xl font-bold">{panelEvent.teamLabel}</p>
                      <div className="flex -space-x-[9px]">
                        {panelEvent.team.map((avatar) => (
                          <img
                            key={avatar}
                            src={avatar}
                            alt=""
                            aria-hidden
                            className="size-[52px] rounded-full border-2 border-night object-cover"
                          />
                        ))}
                        <p className="flex size-[52px] items-center justify-center rounded-full border-2 border-night bg-deep text-base font-semibold">
                          {panelEvent.extraMembers}
                        </p>
                      </div>
                    </div>
                  )}
                  <ul className="mt-10 flex flex-col gap-[26px] text-xl font-medium text-silver">
                    {panelEvent.meta.map((item, index) => (
                      <li key={item.text} className="flex items-center gap-[10px]">
                        <img
                          src={item.icon}
                          alt=""
                          aria-hidden
                          className={`${index === 3 ? 'h-8 w-[26px]' : 'size-7'} invert dark:invert-0`}
                        />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/events"
                  className="flex items-center justify-end gap-2 text-xl text-neutral-500 transition-colors hover:text-white"
                >
                  {panelEvent.linkLabel}
                  <img src="/images/home/tl-arrow.svg" alt="" aria-hidden className="h-6 w-6" />
                </Link>
              </div>
            ) : (
              <div className="flex h-full flex-col justify-center gap-4">
                <p className="font-display text-3xl font-semibold md:text-4xl">Tidak ada program</p>
                <p className="text-xl text-silver">
                  Belum ada program pada {formatDateLong(selectedDate)}.
                </p>
                {upcomingEvent && (
                  <p className="text-xl font-medium text-aqua-soft">
                    Program berikutnya: {upcomingEvent.title} — {formatDateLong(upcomingEvent.date)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
