import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import type { Division, Program } from '../../data/about'
import { MemberCard } from '../MemberCard'
import { ArrowRightIcon, ChevronRightIcon } from '../icons'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trackClass =
  'px-[max(1.5rem,calc((100%-1320px)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
const trimText = '[text-box:trim-both_cap_alphabetic]'
const glowClass =
  'relative isolate overflow-hidden rounded-[24px] bg-midnight before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_60%_30%_at_50%_104%,rgba(14,116,144,0.14),rgba(14,116,144,0.05)_45%,transparent_75%)] dark:before:bg-[radial-gradient(ellipse_60%_30%_at_50%_104%,#073d58,#073d58d9_30%,#073d586b_60%,#073d581c_84%,#073d5800)]'

function titleLines(division: Division) {
  return ['Proker', ...division.titleLines]
}

function ProgramCard({
  program,
  open,
  onToggle,
}: {
  program: Program
  open: boolean
  onToggle: () => void
}) {
  const buttonId = `proker-${program.title.toLowerCase().replace(/\s+/g, '-')}-button`
  const bodyId = `proker-${program.title.toLowerCase().replace(/\s+/g, '-')}-body`
  const hasDetail = Boolean(
    program.description ||
      program.target ||
      program.time ||
      program.status ||
      program.background ||
      program.goals?.length,
  )

  return (
    <article className={glowClass}>
      <h2>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={hasDetail ? bodyId : undefined}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 sm:px-7 xl:px-9 xl:py-6"
        >
          <span
            className={`${trimText} font-display text-2xl leading-[1.3] font-semibold tracking-[0.02em] text-white sm:text-3xl xl:text-[32px]`}
          >
            {program.title}
          </span>
          <ChevronRightIcon
            className={`h-5 w-3.5 shrink-0 text-white transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-90' : '-rotate-90'}`}
          />
        </button>
      </h2>

      {open && hasDetail && (
        <div
          id={bodyId}
          role="region"
          aria-labelledby={buttonId}
          className="px-5 pb-6 sm:px-6 xl:px-8 xl:pb-8"
        >
          {program.description && (
            <p
              className="max-w-[1227px] text-[15px] leading-[1.5] tracking-[0.02em] text-white xl:text-[17px]"
            >
              {program.description}
            </p>
          )}
          {(program.target || program.time || program.status) && (
            <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-3">
              {program.target && (
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-silver uppercase">
                    Sasaran
                  </dt>
                  <dd className="mt-1 text-[15px] leading-[1.4] tracking-[0.02em] text-white xl:text-[17px]">
                    {program.target}
                  </dd>
                </div>
              )}
              {program.time && (
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-silver uppercase">
                    Waktu
                  </dt>
                  <dd className="mt-1 text-[15px] leading-[1.4] tracking-[0.02em] text-white xl:text-[17px]">
                    {program.time}
                  </dd>
                </div>
              )}
              {program.status && (
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-silver uppercase">
                    Status
                  </dt>
                  <dd className="mt-1 text-[15px] leading-[1.4] tracking-[0.02em] text-white xl:text-[17px]">
                    {program.status}
                  </dd>
                </div>
              )}
            </dl>
          )}
          {program.background && (
            <>
              <h3 className="mt-5 font-display text-lg leading-[1.3] font-bold text-white xl:text-xl">
                Latar Belakang
              </h3>
              <p
                className="mt-1.5 max-w-[1227px] text-[15px] leading-[1.5] tracking-[0.02em] text-white xl:text-[17px]"
              >
                {program.background}
              </p>
            </>
          )}
          {program.goals && program.goals.length > 0 && (
            <>
              <h3 className="mt-5 font-display text-lg leading-[1.3] font-bold text-fog xl:text-xl">
                Tujuan Utama
              </h3>
              <ul className="mt-1.5 list-disc ps-5 text-[15px] leading-[1.5] tracking-[0.02em] text-white xl:text-[17px]">
                {program.goals.map((goal) => (
                  <li key={goal} className="mt-1 first:mt-0">
                    {goal}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </article>
  )
}

export function Proker({ division }: { division: Division }) {
  const [openTitle, setOpenTitle] = useState<string | null>(division.programs[0]?.title ?? null)
  const trackRef = useRef<HTMLDivElement>(null)
  const lines = titleLines(division)
  const title = division.titleLines.join(' ').replace(/\.$/, '')

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    const first = track?.firstElementChild
    if (!track || !first) return

    const step = first.getBoundingClientRect().width + 24
    track.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <>
      <section className={`${wrapClass} pt-16 sm:pt-24 lg:pt-[160px] xl:pt-[297px]`}>
        <Link
          to="/about"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-silver transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
        >
          <ArrowRightIcon className="size-4 -scale-x-100" />
          Back to About
        </Link>
        <h1
          className={`${trimText} mt-6 font-display text-[clamp(2.75rem,10vw,3.5rem)] leading-[1.1] font-semibold tracking-[0.02em] text-white sm:text-7xl xl:text-[90px]`}
        >
          {lines.map((line, index) => (
            <span key={line} className={index === lines.length - 1 ? 'text-[#1a7a9e]' : undefined}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </h1>
        <p
          className={`${trimText} mt-10 max-w-[924px] text-[17px] leading-[1.2] tracking-[0.02em] text-silver xl:text-[24px]`}
        >
          {division.description}
        </p>
      </section>

      {division.programs.length > 0 && (
        <section aria-label={`Program kerja ${title}`} className={`${wrapClass} mt-8 xl:mt-10`}>
          <div className="flex flex-col gap-4 xl:gap-5">
            {division.programs.map((program) => (
              <ProgramCard
                key={program.title}
                program={program}
                open={openTitle === program.title}
                onToggle={() =>
                  setOpenTitle((current) => (current === program.title ? null : program.title))
                }
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="anggota-title" className="mt-16 sm:mt-24 xl:mt-[169px]">
        <div className={`${wrapClass} flex items-center justify-between gap-4`}>
          <h2
            id="anggota-title"
            className={`${trimText} font-display text-[clamp(2rem,10vw,2.625rem)] leading-[1.1] font-semibold tracking-[0.02em] text-white sm:text-6xl xl:text-[80px]`}
          >
            Anggota.
          </h2>
          <div className="flex items-center gap-3 xl:gap-[18px]">
            <button
              type="button"
              aria-label={`Geser anggota ${title} ke kiri`}
              onClick={() => scrollByCard(-1)}
              className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] focus-visible:ring-2 focus-visible:ring-aqua lg:size-[60px]"
            >
              <ChevronRightIcon className="h-[18px] w-[10px] -scale-x-100 lg:h-[23px] lg:w-3" />
            </button>
            <button
              type="button"
              aria-label={`Geser anggota ${title} ke kanan`}
              onClick={() => scrollByCard(1)}
              className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] focus-visible:ring-2 focus-visible:ring-aqua lg:size-[60px]"
            >
              <ChevronRightIcon className="h-[18px] w-[10px] lg:h-[23px] lg:w-3" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label={`Daftar anggota ${title}`}
          className={`${trackClass} mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto [scroll-padding-inline:max(1.5rem,calc((100%-1320px)/2))] xl:mt-[42px]`}
        >
          {division.members.map((member) => (
            <MemberCard
              key={member.name}
              member={member}
              className="w-[min(300px,100%)] shrink-0 snap-start pb-[26px] sm:w-[360px] xl:w-[424px]"
            />
          ))}
        </div>
      </section>
    </>
  )
}
