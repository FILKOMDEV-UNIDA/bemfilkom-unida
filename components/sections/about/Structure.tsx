import { useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { BPH, DIVISIONS, type Division, type Member } from '../../../data/about'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from './icons'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trackClass =
  'pl-[max(1.5rem,calc((100vw-1320px)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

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
      className="font-display text-[42px] leading-[1.1] font-semibold tracking-[0.02em] text-white sm:text-6xl lg:text-[80px]"
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {accentInitials ? (
            <>
              <span className="text-ocean">{line.charAt(0)}</span>
              {line.slice(1)}
            </>
          ) : (
            line
          )}
        </span>
      ))}
    </h2>
  )
}

function Description({ text }: { text: string }) {
  return (
    <p className="text-[17px] leading-[1.2] tracking-[0.02em] text-silver lg:text-[20px]">{text}</p>
  )
}

function ProkerLink({ label }: { label: string }) {
  return (
    <Link
      to="/events"
      aria-label={`Lihat proker ${label}`}
      className="group inline-flex items-center gap-2.5 rounded-[32px] border-2 border-[#1a7a9e] px-7 py-[18px] text-[17px] leading-[1.1] font-medium text-[#1a7a9e] transition-colors hover:bg-[#1a7a9e]/10 lg:text-[20px]"
    >
      lihat proker mereka
      <ArrowRightIcon className="h-[17px] w-5 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

function MemberCard({ member, className = '' }: { member: Member; className?: string }) {
  return (
    <article className={`overflow-hidden rounded-[32px] bg-midnight pb-[26px] ${className}`}>
      <div data-speed="0.1" className="relative aspect-[424/354] overflow-hidden rounded-[32px]">
        <img
          src={member.image}
          alt={`Foto ${member.name}`}
          width="848"
          height="708"
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover"
        />
      </div>
      <div className="px-[30px] pt-[26px]">
        <h3 className="font-display text-[32px] leading-[0.98] font-semibold text-white lg:text-[46px]">
          {member.name}
        </h3>
        <p className="mt-3 text-sm text-silver">{member.role}</p>
        <div aria-hidden="true" className="mt-6 flex items-center justify-between text-fog">
          <span className="flex items-center gap-5">
            <LinkedInIcon className="size-6" />
            <GitHubIcon className="size-6" />
          </span>
          <ArrowUpRightIcon className="size-5" />
        </div>
      </div>
    </article>
  )
}

function BphSection({ division }: { division: Division }) {
  return (
    <section
      id={division.id}
      aria-labelledby={`${division.id}-title`}
      className={`${wrapClass} mt-[120px] scroll-mt-32 lg:mt-[200px]`}
    >
      <div className="grid items-center gap-12 lg:grid-cols-[424px_1fr] lg:gap-6">
        <div>
          <SectionTitle id={division.id} lines={division.titleLines} accentInitials />
          <div className="mt-10 max-w-[424px]">
            <Description text={division.description} />
          </div>
          <div className="mt-[30px] lg:mt-[60px]">
            <ProkerLink label="Badan Pengurus Harian" />
          </div>
        </div>
        <div className="mx-auto grid w-full max-w-[460px] gap-6 sm:max-w-none sm:grid-cols-2">
          {division.members.map((member) => (
            <MemberCard key={member.name} member={member} className="w-full pb-[30px]" />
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
    const first = track?.firstElementChild as HTMLElement | undefined
    const step = first ? first.offsetWidth + 24 : 448
    track?.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section
      id={division.id}
      aria-labelledby={`${division.id}-title`}
      className="mt-[120px] scroll-mt-32 lg:mt-[200px]"
    >
      <div className={`${wrapClass} flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between`}>
        <SectionTitle id={division.id} lines={division.titleLines} />
        <div className="w-full max-w-[616px] shrink-0">
          <Description text={division.description} />
          <div className="mt-10 flex items-center justify-between lg:mt-[60px]">
            <ProkerLink label={title} />
            <div className="flex items-center gap-[18px]">
              <button
                type="button"
                aria-label={`Geser anggota ${title} ke kiri`}
                onClick={() => scrollByCard(-1)}
                className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] lg:size-[60px]"
              >
                <ChevronRightIcon className="h-[18px] w-[10px] -scale-x-100 lg:h-[23px] lg:w-3" />
              </button>
              <button
                type="button"
                aria-label={`Geser anggota ${title} ke kanan`}
                onClick={() => scrollByCard(1)}
                className="flex size-[46px] items-center justify-center rounded-full bg-midnight text-fog transition-colors hover:bg-[#1a7a9e] lg:size-[60px]"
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
        className={`${trackClass} mt-[60px] flex snap-x snap-mandatory gap-6 overflow-x-auto [scroll-padding-left:max(1.5rem,calc((100vw-1320px)/2))] lg:mt-[100px]`}
      >
        {division.members.map((member) => (
          <MemberCard
            key={member.name}
            member={member}
            className="w-[300px] shrink-0 snap-start sm:w-[360px] lg:w-[424px]"
          />
        ))}
      </div>
    </section>
  )
}

export function Structure() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (
      params.get('reducedMotion') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const layers = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('[data-speed]') ?? [],
    )
    let frame = 0

    const update = () => {
      frame = 0
      const viewportHeight = window.innerHeight
      for (const layer of layers) {
        const rect = layer.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > viewportHeight) continue
        const image = layer.firstElementChild as HTMLElement | null
        if (!image) continue
        const progress = Math.min(
          1,
          Math.max(-1, (viewportHeight / 2 - (rect.top + rect.height / 2)) / viewportHeight),
        )
        const shift = progress * Number(layer.dataset.speed ?? 0) * rect.height * 0.15
        image.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`
      }
    }

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  return (
    <div ref={rootRef}>
      <BphSection division={BPH} />

      {DIVISIONS.map((division) => (
        <DivisionSection key={division.id} division={division} />
      ))}
    </div>
  )
}
