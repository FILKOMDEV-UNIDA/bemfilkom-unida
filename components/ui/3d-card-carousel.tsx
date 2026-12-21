import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from 'react'
import { LuArrowUpRight, LuMapPin } from 'react-icons/lu'
import { formatEventDate } from '../../lib/formatEventDate'

export type EventCardTone = 'emerald' | 'amber' | 'sky' | 'zinc'

export interface EventCardDetails {
  title: string
  date: string
  category: string
  status: string
  location: string
  summary?: string
  code?: string
  image?: string
  video?: string
  tone?: EventCardTone
}

export interface EventCardCarouselHandle {
  goTo: (index: number) => void
  step: (direction: number) => void
}

export interface EventCardCarouselProps {
  cards: EventCardDetails[]
  className?: string
  ariaLabel?: string
  backLabel?: string
  openLabel?: (title: string) => string
  onActiveChange?: (index: number) => void
  onOpen?: (index: number) => void
  ref?: Ref<EventCardCarouselHandle>
}

const toneClasses: Record<EventCardTone, string> = {
  emerald:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-300/30 dark:bg-emerald-400/15 dark:text-emerald-200',
  amber:
    'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:border-amber-300/30 dark:bg-amber-400/15 dark:text-amber-200',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-200',
  zinc: 'border-white/20 bg-white/10 text-white/80',
}

const thicknessLayers = [-1.47, -0.73, 0, 0.73, 1.47]

export function EventCardCarousel({
  cards,
  className = '',
  ariaLabel = 'Kartu acara',
  backLabel = 'Acara',
  openLabel,
  onActiveChange,
  onOpen,
  ref,
}: EventCardCarouselProps) {
  const cardCount = cards.length
  const containerRef = useRef<HTMLDivElement | null>(null)
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([])
  const frameId = useRef<number>(0)

  const progress = useRef<number>(0)
  const targetProgress = useRef<number>(0)
  const lastInteraction = useRef<number>(0)
  const lastReportedIndex = useRef<number>(0)
  const onActiveChangeRef = useRef(onActiveChange)
  const reducedMotion = useRef(false)
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const drag = useRef({ active: false, x: 0, y: 0, pointerType: '' })

  const [metrics, setMetrics] = useState({ cardW: 336, cardH: 211 })

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange
  }, [onActiveChange])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      reducedMotion.current = query.matches
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const shift = (direction: number) => {
    targetProgress.current += direction
    lastInteraction.current = performance.now()
  }

  useImperativeHandle(
    ref,
    () => ({
      goTo: (index: number) => {
        if (cardCount === 0) return
        targetProgress.current = Math.max(0, Math.min(cardCount - 1, index))
        lastInteraction.current = performance.now()
      },
      step: shift,
    }),
    [cardCount],
  )

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const targetX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      const targetY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
      mouse.current.targetX = Math.max(-1, Math.min(1, targetX))
      mouse.current.targetY = Math.max(-1, Math.min(1, targetY))
    }

    const handleMouseLeave = () => {
      mouse.current.targetX = 0
      mouse.current.targetY = 0
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const updateMetrics = () => {
      const width = element.clientWidth || window.innerWidth
      const height = element.clientHeight || window.innerHeight

      let cardW = Math.round(width * 0.66 + 40)
      const heightFactor = Math.min(1, Math.max(0.86, height / 640))
      cardW = Math.round(cardW * heightFactor)
      const maxByWidth = Math.round((width - 24) / 1.42)
      cardW = Math.min(400, maxByWidth, Math.max(190, cardW))
      const cardH = Math.round(cardW / 1.5925)

      setMetrics({ cardW, cardH })
    }

    updateMetrics()
    const observer = new ResizeObserver(updateMetrics)
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      let delta = event.deltaY
      if (event.deltaMode === 1) delta *= 32
      else if (event.deltaMode === 2) delta *= element.clientHeight
      if (Math.abs(delta) < 0.01 && Math.abs(event.deltaX) > 0.01) delta = event.deltaX

      targetProgress.current -= delta * 0.0022
      lastInteraction.current = performance.now()
    }

    element.addEventListener('wheel', handleWheel, { passive: false })
    return () => element.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    const renderLoop = () => {
      const now = performance.now()
      if (reducedMotion.current) {
        if (!drag.current.active && now - lastInteraction.current > 600) {
          targetProgress.current = Math.round(targetProgress.current)
        }
        progress.current = targetProgress.current
        mouse.current.x = 0
        mouse.current.y = 0
      } else {
        if (!drag.current.active && now - lastInteraction.current > 600) {
          const nearestCard = Math.round(targetProgress.current)
          targetProgress.current += (nearestCard - targetProgress.current) * 0.07
        }

        progress.current += (targetProgress.current - progress.current) * 0.1
        mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08
        mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08
      }

      const height = containerRef.current?.clientHeight || window.innerHeight
      const { cardH } = metrics
      const virtualActiveIndex = progress.current

      for (let i = 0; i < cardCount; i++) {
        const card = cardsRefs.current[i]
        if (!card) continue

        let offset = i - virtualActiveIndex
        const halfCount = cardCount / 2
        while (offset > halfCount) offset -= cardCount
        while (offset < -halfCount) offset += cardCount

        const absOffset = Math.abs(offset)
        const sign = Math.sign(offset)
        const fadeSpan = 0.5
        const opacity = Math.max(0, Math.min(1, (halfCount - absOffset) / fadeSpan))

        if (opacity <= 0.001) {
          card.style.visibility = 'hidden'
          card.style.opacity = '0'
          continue
        }

        card.style.visibility = 'visible'

        const gap = 36
        const peekAmount = -55
        const perspective = 1350

        let y = 0
        let z = 0
        let rotation = 0

        if (absOffset <= 1) {
          const t = absOffset
          const easedT = t * t * (3 - 2 * t)
          const targetY = cardH + gap
          y = -sign * (easedT * targetY)
          z = 400 + easedT * (220 - 400)
          rotation = easedT * 132
        } else if (absOffset <= 2) {
          const t = absOffset - 1
          const easedT = t * t * (3 - 2 * t)
          const yStart = cardH + gap
          const zStart = 220
          const rotationStart = 132
          const zEnd = -60
          const rotationEnd = 175
          const scaleEnd = perspective / (perspective - zEnd)
          const yEnd = (height / 2 - peekAmount) / scaleEnd - cardH / 2
          const currentY = yStart + easedT * (yEnd - yStart)
          y = -sign * currentY
          z = zStart + easedT * (zEnd - zStart)
          rotation = rotationStart + easedT * (rotationEnd - rotationStart)
        } else {
          const t = Math.min(absOffset - 2, 1)
          const easedT = t * t * (3 - 2 * t)
          const zStart = -60
          const rotationStart = 175
          const zEnd = -250
          const rotationEnd = 195
          const scaleStart = perspective / (perspective - zStart)
          const yStart = (height / 2 - peekAmount) / scaleStart - cardH / 2
          const scaleEnd = perspective / (perspective - zEnd)
          const yEnd = (height / 2 + 100) / scaleEnd + cardH / 2
          const currentY = yStart + easedT * (yEnd - yStart)
          y = -sign * currentY
          z = zStart + easedT * (zEnd - zStart)
          rotation = rotationStart + easedT * (rotationEnd - rotationStart)
        }

        const localCardRotation = -sign * rotation
        const centerFactor = Math.max(0, 1 - absOffset)
        const maxTiltY = 15
        const maxTiltX = 12

        const activeTiltX = reducedMotion.current ? 0 : -mouse.current.y * maxTiltX * centerFactor
        const activeTiltY = reducedMotion.current ? 0 : mouse.current.x * maxTiltY * centerFactor

        const totalRotX = localCardRotation + activeTiltX
        const totalRotY = activeTiltY

        card.style.zIndex = Math.round(z).toString()
        card.style.opacity = opacity.toFixed(3)
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-3deg)`
      }

      const nearestIndex = Math.round(progress.current)
      const settled =
        !drag.current.active &&
        Math.abs(progress.current - nearestIndex) < 0.02 &&
        Math.abs(targetProgress.current - nearestIndex) < 0.02

      if (settled && cardCount > 0) {
        const activeIndex = ((nearestIndex % cardCount) + cardCount) % cardCount
        if (activeIndex !== lastReportedIndex.current) {
          lastReportedIndex.current = activeIndex
          onActiveChangeRef.current?.(activeIndex)
        }
      }
    }

    const tick = () => {
      renderLoop()
      frameId.current = requestAnimationFrame(tick)
    }

    frameId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId.current)
  }, [cardCount, metrics])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault()
      shift(1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault()
      shift(-1)
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return

    drag.current = {
      active: true,
      x: event.clientX,
      y: event.clientY,
      pointerType: event.pointerType,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return

    const dx = event.clientX - drag.current.x
    const dy = event.clientY - drag.current.y
    drag.current.x = event.clientX
    drag.current.y = event.clientY

    const isTouch = drag.current.pointerType === 'touch'
    const delta = isTouch ? dx : dy
    targetProgress.current -= delta * (isTouch ? 0.012 : 0.008)
    lastInteraction.current = performance.now()
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return

    drag.current.active = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    lastInteraction.current = performance.now()
  }

  const radius = Math.max(10, Math.round(metrics.cardW * 0.048))
  const padding = Math.max(11, Math.round(metrics.cardW * 0.06))
  const baseFont = Math.max(10, metrics.cardW * 0.055)
  const mediaRadius = Math.max(8, radius - 6)

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative flex h-full w-full touch-pan-y select-none items-center justify-center bg-transparent text-white outline-none focus-visible:ring-2 focus-visible:ring-aqua ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(47, 197, 224, 0.3), rgba(17, 82, 109, 0.14) 42%, transparent 72%)',
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/20 blur-[80px]" />
      <div className="pointer-events-none absolute left-[38%] top-[58%] h-[34%] w-[34%] rounded-full bg-ocean/20 blur-[70px]" />

      <div
        className="pointer-events-none relative flex h-full w-full items-center justify-center"
        style={{ perspective: '1350px' }}
      >
        <div
          className="absolute"
          style={{
            width: `${metrics.cardW}px`,
            height: `${metrics.cardH}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {cards.map((details, i) => {
            const date = formatEventDate(details.date)
            const tone = details.tone ?? 'zinc'
            const isInitialActive = i === 0

            return (
              <div
                key={`${details.title}-${i}`}
                ref={(element) => {
                  cardsRefs.current[i] = element
                }}
                className="absolute inset-0"
                style={{
                  width: `${metrics.cardW}px`,
                  height: `${metrics.cardH}px`,
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'visible',
                  willChange: 'transform',
                  opacity: isInitialActive ? 1 : 0,
                  visibility: isInitialActive ? 'visible' : 'hidden',
                  zIndex: isInitialActive ? 400 : 0,
                  transform: isInitialActive
                    ? 'translateY(0px) translateZ(400px) rotateX(0deg) rotateY(0deg) rotateZ(-3deg)'
                    : undefined,
                }}
              >
                {thicknessLayers.map((zOffset, layerIdx) => {
                  const isFrontFace = layerIdx === thicknessLayers.length - 1
                  const isBackFace = layerIdx === 0

                  if (!isFrontFace && !isBackFace) {
                    return (
                      <div
                        key={layerIdx}
                        className="pointer-events-none absolute inset-0 overflow-hidden border border-white/10 bg-deep"
                        style={{
                          borderRadius: `${radius}px`,
                          transform: `translateZ(${zOffset}px)`,
                        }}
                      />
                    )
                  }

                  if (isFrontFace) {
                    return (
                      <div
                        key={layerIdx}
                        className="pointer-events-none absolute inset-0 overflow-hidden border border-white/10 bg-midnight"
                        style={{
                          borderRadius: `${radius}px`,
                          transform: `translateZ(${zOffset}px)`,
                          backfaceVisibility: 'hidden',
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 50px rgba(2,6,23,0.45), 0 0 46px rgba(47,197,224,0.2)',
                        }}
                      >
                        <div
                          className="flex h-full flex-col text-white"
                          style={{ padding, fontSize: baseFont }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              className="line-clamp-2 font-semibold leading-snug"
                              style={{ fontSize: '1.02em' }}
                            >
                              {details.title}
                            </h3>
                            <span
                              className={`shrink-0 rounded-full border px-2 py-0.5 font-medium ${toneClasses[tone]}`}
                              style={{ fontSize: '0.6em' }}
                            >
                              {details.status}
                            </span>
                          </div>

                          <div className="mt-[0.5em] flex items-end justify-between gap-2">
                            <div className="flex items-end gap-[0.45em]">
                              <span
                                className="font-bold leading-[0.8] tracking-tight"
                                style={{ fontSize: '2.15em' }}
                              >
                                {date.day}
                              </span>
                              <span
                                className="flex flex-col pb-[0.15em] font-mono uppercase leading-tight text-white/55"
                                style={{ fontSize: '0.56em' }}
                              >
                                <span>{date.month}</span>
                                <span>{date.year}</span>
                              </span>
                            </div>

                            {onOpen ? (
                              <button
                                type="button"
                                onClick={() => onOpen(i)}
                                aria-label={
                                  openLabel
                                    ? openLabel(details.title)
                                    : `Lihat detail ${details.title}`
                                }
                                className="pointer-events-auto mb-[0.1em] flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-aqua text-[#ffffff] shadow-[0_0_22px_rgba(47,197,224,0.55)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                                style={{ width: '2em', height: '2em', fontSize: baseFont }}
                              >
                                <LuArrowUpRight className="h-[0.95em] w-[0.95em]" aria-hidden />
                              </button>
                            ) : (
                              <span
                                className="mb-[0.1em] flex shrink-0 items-center justify-center rounded-full bg-aqua text-[#ffffff] shadow-[0_0_22px_rgba(47,197,224,0.55)]"
                                style={{ width: '2em', height: '2em', fontSize: baseFont }}
                              >
                                <LuArrowUpRight className="h-[0.95em] w-[0.95em]" aria-hidden />
                              </span>
                            )}
                          </div>

                          <div
                            className="relative mt-[0.5em] min-h-0 flex-1 overflow-hidden bg-deep"
                            style={{ borderRadius: `${mediaRadius}px` }}
                          >
                            {details.video ? (
                              <video
                                src={details.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                            ) : details.image ? (
                              <img
                                src={details.image}
                                alt=""
                                draggable={false}
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                            ) : null}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                            <span
                              className="absolute left-[0.6em] top-[0.6em] rounded-full border border-white/15 bg-black/45 px-2 py-0.5 font-mono uppercase tracking-[0.14em] text-[#ffffff]/80 backdrop-blur"
                              style={{ fontSize: '0.54em' }}
                            >
                              {details.category}
                            </span>

                            <span
                              className="absolute bottom-[0.55em] left-[0.6em] right-[0.6em] flex items-center gap-1 text-[#ffffff]/90"
                              style={{ fontSize: '0.58em' }}
                            >
                              <LuMapPin className="h-[1.25em] w-[1.25em] shrink-0" aria-hidden />
                              <span className="truncate">{details.location}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  }

                  if (isBackFace) {
                    return (
                      <div
                        key={layerIdx}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden border border-white/10 bg-midnight"
                        style={{
                          borderRadius: `${radius}px`,
                          transform: `translateZ(${zOffset}px) rotateX(180deg)`,
                          backfaceVisibility: 'hidden',
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 50px rgba(2,6,23,0.45), 0 0 46px rgba(47,197,224,0.2)',
                        }}
                      >
                        <div
                          className="absolute inset-0"
                          style={{ filter: 'blur(16px)', transform: 'scale(1.15)' }}
                        >
                          {details.video ? (
                            <video
                              src={details.video}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          ) : details.image ? (
                            <img
                              src={details.image}
                              alt=""
                              draggable={false}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          ) : null}
                        </div>

                        <div className="absolute inset-0 bg-midnight/80" />
                        <div className="absolute inset-x-0 top-[14%] h-[16%] bg-night/70 backdrop-blur" />

                        <div
                          className="absolute inset-x-0 bottom-0 flex flex-col text-white"
                          style={{ padding, fontSize: baseFont }}
                        >
                          <span
                            className="font-mono uppercase tracking-[0.22em] text-aqua"
                            style={{ fontSize: '0.55em' }}
                          >
                            {backLabel} · {details.category}
                          </span>
                          <span
                            className="mt-1 line-clamp-2 font-semibold leading-snug"
                            style={{ fontSize: '1em' }}
                          >
                            {details.title}
                          </span>
                          <span
                            className="mt-1 font-mono text-white/70"
                            style={{ fontSize: '0.6em' }}
                          >
                            {date.full}
                          </span>
                          <span
                            className="mt-0.5 flex items-center gap-1 text-white/65"
                            style={{ fontSize: '0.6em' }}
                          >
                            <LuMapPin className="h-[1.2em] w-[1.2em] shrink-0" aria-hidden />
                            <span className="truncate">{details.location}</span>
                          </span>
                          {details.summary ? (
                            <p
                              className="mt-1 line-clamp-2 text-white/55"
                              style={{ fontSize: '0.58em' }}
                            >
                              {details.summary}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    )
                  }

                  return null
                })}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default EventCardCarousel
