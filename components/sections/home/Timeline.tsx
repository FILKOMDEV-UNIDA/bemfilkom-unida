import { Link } from '@tanstack/react-router'
import { event } from '../../../data/home'

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const calendar: Array<Array<[number, boolean]>> = [
  [
    [23, true],
    [24, true],
    [25, true],
    [26, true],
    [27, true],
    [28, true],
    [1, false],
  ],
  [
    [2, false],
    [3, false],
    [4, false],
    [5, false],
    [6, false],
    [7, false],
    [8, false],
  ],
  [
    [9, false],
    [10, false],
    [11, false],
    [12, false],
    [13, false],
    [14, false],
    [15, false],
  ],
  [
    [16, false],
    [17, false],
    [18, false],
    [19, false],
    [20, false],
    [21, false],
    [22, false],
  ],
  [
    [23, false],
    [24, false],
    [25, false],
    [26, false],
    [27, false],
    [28, false],
    [29, false],
  ],
  [
    [30, false],
    [31, false],
    [1, true],
    [2, true],
    [3, true],
    [4, true],
    [5, true],
  ],
]

export function Timeline() {
  return (
    <section id="timeline" className="mx-auto mt-[50px] max-w-[1512px] px-6 md:px-12 xl:px-24">
      <div className="rounded-[40px] bg-midnight px-6 py-12 md:px-12 xl:px-[45px] xl:pb-[45px] xl:pt-[47px]">
        <p className="font-display text-5xl font-semibold leading-[1.1] tracking-[0.02em] md:text-7xl xl:text-[96px]">
          time-line
          <br />
          <span className="text-ocean">Programs.</span>
        </p>
        <div className="mt-10 flex flex-col gap-3 xl:mt-[35px] xl:flex-row">
          <div className="rounded-[18px] bg-[#111827] p-6 md:p-12 xl:w-[738px] xl:shrink-0 xl:px-16 xl:py-14">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold md:text-4xl">{event.month}</p>
                <img src="/images/home/cal-chevron.svg" alt="" aria-hidden className="h-6 w-3" />
              </div>
              <img src="/images/home/cal-arrows.svg" alt="" aria-hidden className="h-6 w-[47px]" />
            </div>
            <div className="mt-12 grid grid-cols-7">
              {weekdays.map((day) => (
                <p key={day} className="text-center text-sm font-semibold text-neutral-500">
                  {day}
                </p>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-7">
              {calendar.flat().map(([day, out], index) => {
                const selected = day === 7 && !out
                return (
                  <div
                    key={index}
                    className={`flex h-[52px] items-center justify-center text-base md:h-[69px] ${
                      out ? 'text-[#808080]' : 'text-white'
                    } ${selected ? 'rounded-[18px] bg-aqua font-bold text-night' : ''}`}
                  >
                    {day}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="rounded-[18px] bg-[#111827] p-6 md:p-[30px] xl:flex-1">
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="flex flex-col gap-6">
                <p className="w-fit rounded-full border-[1.5px] border-aqua-deep px-[15px] py-2 text-sm font-semibold text-aqua-soft">
                  {event.badge}
                </p>
                <div>
                  <p className="font-display text-4xl font-semibold md:text-[48px]">{event.title}</p>
                  <p className="mt-2 text-xl font-medium text-silver md:text-2xl">
                    {event.department}
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <p className="text-xl font-bold">{event.teamLabel}</p>
                  <div className="flex -space-x-[9px]">
                    {event.team.map((avatar) => (
                      <img
                        key={avatar}
                        src={avatar}
                        alt=""
                        aria-hidden
                        className="size-[52px] rounded-full border-2 border-[#111827] object-cover"
                      />
                    ))}
                    <p className="flex size-[52px] items-center justify-center rounded-full border-2 border-[#111827] bg-deep text-base font-semibold">
                      {event.extraMembers}
                    </p>
                  </div>
                </div>
                <ul className="mt-10 flex flex-col gap-[26px] text-xl font-medium text-silver">
                  {event.meta.map((item, index) => (
                    <li key={item.text} className="flex items-center gap-[10px]">
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden
                        className={index === 3 ? 'h-8 w-[26px]' : 'size-7'}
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
                {event.linkLabel}
                <img src="/images/home/tl-arrow.svg" alt="" aria-hidden className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
