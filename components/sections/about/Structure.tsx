import { Fragment, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { BPH, DIVISIONS, type Division, type Member } from '../../../data/about'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from '../../icons'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trackClass =
  'px-[max(1.5rem,calc((100%-1320px)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
const trimText = '[text-box:trim-both_cap_alphabetic]'

function SectionTitle({
  id,
  lines,
  accentInitials = false,
}: {
  id: string
  lines: string[]
  accentInitials?: boolean
}) {
  return (
    <h2
      id={`${id}-title`}
      className={`${trimText} font-display text-[clamp(2rem,10vw,2.625rem)] leading-[1.1] font-semibold tracking-[0.02em] text-white sm:text-6xl xl:text-[80px]`}
    >
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {accentInitials ? (
            <>
              <span className="text-ocean">{line.charAt(0)}</span>
              {line.slice(1)}
            </>
          ) : (
            line
          )}
        </Fragment>
      ))}
    </h2>
  )
}

function Description({ text }: { text: string }) {
  return (
    <p className={`${trimText} text-[17px] leading-[1.2] tracking-[0.02em] text-silver xl:text-[20px]`}>{text}</p>
  )
}

function ProkerLink({ label, slug }: { label: string; slug: string }) {
  return (
    <Link
      to="/about/$slug"
      params={{ slug }}
      aria-label={`Lihat proker ${label}`}
      className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-[32px] border-2 border-[#1a7a9e] px-5 text-[17px] leading-[1.1] font-medium tracking-[0.02em] whitespace-nowrap text-[#1a7a9e] transition-colors hover:bg-[#1a7a9e]/10 xl:h-[57px] xl:w-[282px] xl:justify-center xl:text-[20px]"
    >
      lihat proker mereka
      <ArrowRightIcon className="h-[17px] w-5 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

export function MemberCard({ member, className }: { member: Member; className: string }) {
  const [highlighted, setHighlighted] = useState(false)

  return (
    <article
      className={`relative isolate overflow-hidden rounded-[32px] bg-midnight before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_55%_26%_at_46.7%_101.5%,#073d58,#073d58d9_30%,#073d586b_60%,#073d581c_84%,#073d5800)] before:opacity-0 motion-safe:before:transition-opacity hover:before:opacity-100 ${highlighted ? 'before:opacity-100' : ''} ${className}`}
    >
      <div className="aspect-[424/354] overflow-hidden rounded-[32px]">
        <img
          src={member.image}
          alt={`Foto ${member.name}`}
          width="848"
          height="708"
          loading="lazy"
          decoding="async"
          style={{
            objectPosition: member.imagePosition,
            transform: member.imageScale ? `scale(${member.imageScale})` : undefined,
          }}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-6 pt-[26px] xl:px-[30px]">
        <h3 className={`${trimText} font-display text-[32px] leading-[0.9817] font-semibold text-white xl:text-[46px]`}>
          {member.name}
        </h3>
        <p className={`${trimText} mt-3 text-sm leading-[0.9817] text-silver`}>{member.role}</p>
        <div className="mt-6 flex items-start justify-between text-fog">
          <span className="flex items-center gap-5">
            {member.linkedin ? (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`LinkedIn ${member.name}`}
                className="relative z-10 inline-flex transition hover:text-white"
              >
                <LinkedInIcon className="size-6" />
              </a>
            ) : (
              <LinkedInIcon className="size-6" />
            )}
            {member.github ? (
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub ${member.name}`}
                className="relative z-10 inline-flex transition hover:text-white"
              >
                <GitHubIcon className="size-6" />
              </a>
            ) : (
              <GitHubIcon className="size-6" />
            )}
          </span>
          <ArrowUpRightIcon className="size-5" />
        </div>
      </div>
      <button
        type="button"
        aria-label={`Sorot kartu ${member.name}`}
        aria-pressed={highlighted}
        onClick={(event) => {
          const input = event.nativeEvent
          if (event.detail === 0 || (input instanceof PointerEvent && input.pointerType !== 'mouse')) {
            event.currentTarget.focus({ preventScroll: true })
            setHighlighted((current) => !current)
          }
        }}
        onBlur={() => setHighlighted(false)}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-inset"
      />
    </article>
  )
}

function BphSection({ division }: { division: Division }) {
  return (
    <section
      id={division.id}
      aria-labelledby={`${division.id}-title`}
      className={`${wrapClass} mt-[120px] scroll-mt-32 xl:mt-[200px]`}
    >
      <div className="grid gap-12 xl:grid-cols-3 xl:gap-6">
        <div>
          <SectionTitle id={division.id} lines={division.titleLines} accentInitials />
          <div className="mt-10 max-w-[424px]">
            <Description text={division.description} />
          </div>
          <div className="mt-[30px] xl:mt-[60px]">
            <ProkerLink label="Badan Pengurus Harian" slug={division.id} />
          </div>
        </div>
        <div className="mx-auto grid w-full max-w-[460px] gap-6 sm:max-w-none sm:grid-cols-2 xl:col-span-2 xl:items-start">
          {division.members.slice(0, 2).map((member) => (
            <MemberCard key={member.name} member={member} className="pb-[30px]" />
          ))}
        </div>
      </div>
    </section>
  )
}

function DivisionSection({ division }: { division: Division }) {
  const trackRef = useRef<HTMLDivElement>(null)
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
    <section
      id={division.id}
      aria-labelledby={`${division.id}-title`}
      className="mt-[120px] scroll-mt-32 xl:mt-[186px] xl:[#bph+&]:mt-[182px]"
    >
      <div className={`${wrapClass} grid gap-8 xl:min-h-[183px] xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-6 min-[1368px]:grid-cols-[minmax(0,1fr)_616px]`}>
        <SectionTitle id={division.id} lines={division.titleLines} />
        <div className="w-full max-w-[616px]">
          <Description text={division.description} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 xl:mt-[60px]">
            <ProkerLink label={title} slug={division.id} />
            <div className="ml-auto flex items-center gap-3 xl:gap-[18px]">
              <button
                type="button"
                aria-label={`Geser anggota ${title} ke kiri`}
                onClick={() => scrollByCard(-1)}
                className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] lg:size-[60px]"
              >
                <ChevronRightIcon className="h-[18px] w-[10px] -scale-x-100 lg:h-[23px] lg:w-3" />
              </button>
              <button
                type="button"
                aria-label={`Geser anggota ${title} ke kanan`}
                onClick={() => scrollByCard(1)}
                className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] lg:size-[60px]"
              >
                <ChevronRightIcon className="h-[18px] w-[10px] lg:h-[23px] lg:w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label={`Daftar anggota ${title}`}
        className={`${trackClass} mt-[60px] flex snap-x snap-mandatory gap-6 overflow-x-auto [scroll-padding-inline:max(1.5rem,calc((100%-1320px)/2))] xl:mt-[100px]`}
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
  )
}

export function Structure() {
  return (
    <>
      <BphSection division={BPH} />

      {DIVISIONS.map((division) => (
        <DivisionSection key={division.id} division={division} />
      ))}
    </>
  )
}
