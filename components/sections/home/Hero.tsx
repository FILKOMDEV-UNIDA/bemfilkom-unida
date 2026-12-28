import { Fragment, lazy, Suspense, useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { LuBookOpen, LuBriefcase, LuCalendarDays, LuCodeXml } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { hero } from '../../../data/home'
import { Chip } from '../../ui/chip'

const BackgroundCubesGrid = lazy(() =>
  import('../../ui/background-cubes-grid').then((module) => ({
    default: module.BackgroundCubesGrid,
  })),
)

const chipIcons: Record<(typeof hero.chips)[number]['icon'], IconType> = {
  calendar: LuCalendarDays,
  book: LuBookOpen,
  code: LuCodeXml,
  briefcase: LuBriefcase,
}

export function Hero() {
  const [isDarkTheme, setIsDarkTheme] = useState(
    () =>
      typeof document === 'undefined' ||
      document.documentElement.classList.contains('dark'),
  )
  const [showCubes, setShowCubes] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px) and (pointer: fine)')
    const update = () => setShowCubes(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const updateTheme = () =>
      setIsDarkTheme(document.documentElement.classList.contains('dark'))
    updateTheme()
    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative overflow-clip bg-night">
      {showCubes && (
        <Suspense fallback={null}>
          <BackgroundCubesGrid
            topColor={isDarkTheme ? '#111827' : '#f8fafc'}
            leftColor={isDarkTheme ? '#0b3548' : '#e8eef2'}
            rightColor={isDarkTheme ? '#040d21' : '#d3dde5'}
            glowColor={isDarkTheme ? '#2fc5e0' : '#0891b2'}
            glow={0.35}
            gap={0.06}
            idleDelay={0.5}
          />
        </Suspense>
      )}
      <div className="pointer-events-none absolute left-1/2 top-[522px] h-[1182px] w-[1900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,#2fc5e0_0%,rgba(66,163,255,0.52)_50%,rgba(15,43,179,0)_100%)]" />
      <div className="relative mx-auto flex w-full max-w-[1142px] flex-col items-center px-6 pb-20 pt-16 text-center sm:pb-28 md:pb-40 md:pt-28">
        <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/15">
          {hero.badge}
        </p>
        <h1 className="mt-7 max-w-[1000px] font-display text-[34px] font-semibold leading-[1.42] tracking-[-0.03em] text-white md:text-[48px] xl:text-[60px]">
          {hero.headlineStart}{' '}
          {hero.chips.map((chip, index) => {
            const Icon = chipIcons[chip.icon]
            const isLast = index === hero.chips.length - 1
            return (
              <Fragment key={chip.label}>
                <span className="whitespace-nowrap">
                  {isLast ? `${hero.headlineConjunction} ` : null}
                  <Chip
                    icon={<Icon className="size-[0.5em]" aria-hidden />}
                    label={chip.label}
                    iconBg={chip.bg}
                    iconColor={chip.fg}
                  />
                  {index < hero.chips.length - 2 ? ',' : null}
                </span>
                {isLast ? null : ' '}
              </Fragment>
            )
          })}
          {` ${hero.headlineEnd}`}
        </h1>
        <p className="mt-6 max-w-[600px] text-balance text-lg leading-relaxed text-white/80 md:text-xl">
          {hero.subtitle}
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={hero.ctaHref}
            className="inline-flex h-[52px] items-center justify-center rounded-full bg-[#1A7A9E] px-7 text-base font-semibold text-[#FFF] transition-colors hover:bg-[#0B3548] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            {hero.ctaLabel}
          </a>
          <Link
            to={hero.secondaryCtaHref}
            className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/30 px-7 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            {hero.secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
