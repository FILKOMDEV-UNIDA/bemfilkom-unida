import { eventsPageCopy } from '../../../data/eventsPage'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'

export function Intro() {
  return (
    <section className={`${wrapClass} pt-16 sm:pt-24 lg:pt-[160px] xl:pt-[297px]`}>
      <div className="max-w-[924px]">
        <h2
          className={`${trimText} font-display text-[clamp(2.75rem,10vw,3.5rem)] leading-[1.1] font-semibold tracking-[0.02em] text-white sm:text-7xl xl:text-[90px]`}
        >
          {eventsPageCopy.hero.title}
          <span className="text-[#1a7a9e]">.</span>
        </h2>
        <p
          className={`${trimText} mt-10 max-w-[924px] text-[17px] leading-[1.2] tracking-[0.02em] text-silver xl:text-[24px]`}
        >
          {eventsPageCopy.hero.description}
        </p>
      </div>
    </section>
  )
}
