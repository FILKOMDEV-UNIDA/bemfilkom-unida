import { about, stats, type HomeStat } from '../../../data/home'
import { useEffect, useRef, useState } from 'react'

function CountUp({ value, duration = 1800 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)

  const [, digits = '', suffix = ''] = value.match(/^(\d+)(.*)$/) ?? []
  const target = Number(digits)

  useEffect(() => {
    const el = ref.current
    if (!el || !digits) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        let start: number | undefined
        const tick = (now: number) => {
          start ??= now
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(target * eased))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [digits, target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {digits ? `${count}${suffix}` : value}
    </span>
  )
}

function StatCard({ stat, index }: { stat: HomeStat; index: number }) {
  return (
    <div
      style={{ ['--i' as string]: index }}
      className="stat-stack group relative overflow-clip rounded-[20px] bg-deep px-[25px] py-8 transition-colors duration-300 dark:bg-midnight sm:dark:group-hover:bg-deep"
    >
      <img
        src="/images/home/stat-ellipse.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-[15px] top-12 h-[142px] w-[342px] max-w-none translate-y-0 opacity-100 transition-all duration-700 ease-out sm:translate-y-16 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
      />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-5xl font-semibold tracking-[0.02em]">
            <CountUp value={String(stat.value)} />
          </p>
          <img
            src={stat.icon}
            alt=""
            aria-hidden
            className={`${stat.iconClass} invert dark:invert-0`}
          />
        </div>
        <p className="text-2xl font-medium">{stat.label}</p>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section
      id="about"
      className="mx-auto mt-14 max-w-[1512px] px-6 md:mt-[90px] md:px-12 xl:px-24"
    >
      <div className="flex flex-col gap-12 xl:flex-row xl:items-stretch">
        <div className="xl:w-[760px]">
          <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[0.02em] sm:text-[44px] md:text-6xl">
            Badan Eksekutif Mahasiswa <span className="text-aqua">FILKOM.</span>
          </h2>
          <p className="mt-[30px] text-[20px] leading-[1.23] tracking-[0.52px] text-fog md:text-[26px]">
            {about.intro}
          </p>
          <div className="mt-[38px] flex max-w-[648px] flex-col gap-4 sm:grid sm:grid-cols-2 sm:gap-6">
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
        <div className="group relative h-[420px] w-full shrink-0 overflow-hidden rounded-[30px] xl:h-auto xl:w-[560px]">
          <img
            src={about.photo}
            alt="Mahasiswa BEM FILKOM UNIDA"
            loading="lazy"
            decoding="async"
            className="absolute inset-px h-[calc(100%-2px)] w-[calc(100%-2px)] rounded-[29px] object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,33,0)_25%,rgba(8,20,55,0.55)_55%,rgba(6,16,44,0.88)_75%,rgba(4,13,33,0.96)_100%)] transition-opacity duration-700 xl:opacity-0 xl:group-hover:opacity-100"
          />
          <div className="absolute bottom-6 left-6 flex items-center gap-3 transition-all duration-700 ease-out md:bottom-9 md:left-[54px] md:gap-5 xl:translate-y-6 xl:opacity-0 xl:group-hover:translate-y-0 xl:group-hover:opacity-100">
            <p className="font-display text-[26px] font-semibold leading-[1.1] tracking-[0.72px] text-[#ffffff] md:text-[36px]">
              {about.caption}
            </p>
            <img
              src="/images/home/caption-arrow.svg"
              alt=""
              aria-hidden
              className="size-5 md:size-[27px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
