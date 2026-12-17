import { useEffect, useRef } from 'react'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const sceneRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const nearRef = useRef<HTMLImageElement>(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const rawProgress = params.get('p')
    const parsedProgress = rawProgress === null || rawProgress.trim() === '' ? NaN : Number(rawProgress)
    const forcedProgress = Number.isFinite(parsedProgress)
      ? Math.min(1, Math.max(0, parsedProgress))
      : null
    const reducedMotion =
      params.get('reducedMotion') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = !reducedMotion && window.matchMedia('(pointer: fine)').matches
    let frame = 0

    const update = () => {
      frame = 0
      const hero = heroRef.current
      const scene = sceneRef.current
      const title = titleRef.current
      const near = nearRef.current
      if (!hero || !scene || !title || !near) return
      if (reducedMotion) {
        scene.style.transform = 'none'
        title.style.transform = 'none'
        title.style.opacity = ''
        near.style.transform = 'none'
        return
      }
      const rect = hero.getBoundingClientRect()
      const progress = forcedProgress ?? Math.min(1, Math.max(0, -rect.top / rect.height))
      const pointerX = forcedProgress === null ? pointerRef.current.x : 0
      const pointerY = forcedProgress === null ? pointerRef.current.y : 0
      scene.style.transform = `translate3d(${(-pointerX * 2).toFixed(1)}px, ${(progress * 5 - pointerY * 1).toFixed(1)}px, 0)`
      title.style.transform = `translate3d(${(pointerX * 1).toFixed(1)}px, ${(-progress * 5 + pointerY * 1).toFixed(1)}px, 0)`
      title.style.opacity = `${(1 - progress * 0.03).toFixed(3)}`
      near.style.transform = `translate3d(${(pointerX * 2).toFixed(1)}px, ${(-progress * 12 + pointerY * 2).toFixed(1)}px, 0)`
    }

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const onPointerMove = (event: PointerEvent) => {
      const rect = heroRef.current?.getBoundingClientRect()
      if (!rect || rect.width === 0 || rect.height === 0) return
      pointerRef.current = {
        x: Math.min(1, Math.max(-1, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
        y: Math.min(1, Math.max(-1, ((event.clientY - rect.top) / rect.height) * 2 - 1)),
      }
      requestUpdate()
    }

    update()
    if (params.get('screenshot') === '1') {
      document.fonts.ready
        .then(() => {
          update()
          window.requestAnimationFrame(() =>
            window.requestAnimationFrame(() => {
              document.body.id = 'screenshot-ready'
            }),
          )
        })
        .catch(() => undefined)
    }
    if (reducedMotion || forcedProgress !== null) return () => window.cancelAnimationFrame(frame)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    if (finePointer) heroRef.current?.addEventListener('pointermove', onPointerMove)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      heroRef.current?.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <section id="kabinet" className={`${wrapClass} scroll-mt-32 pt-10 lg:pt-[99px]`}>
      <figure
        ref={heroRef}
        className="relative aspect-[4/3] overflow-hidden rounded-[24px] sm:aspect-[16/9] lg:aspect-[1320/736] lg:rounded-[32px]"
      >
        <div className="absolute inset-0 scale-[1.01]">
          <img
            ref={sceneRef}
            src="/images/about/hero-background.webp"
            alt=""
            aria-hidden="true"
            width="2400"
            height="1350"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <h1 ref={titleRef} className="absolute inset-0 will-change-transform">
            <span className="sr-only">Kabinet Ekakarsa</span>
            <img
              src="/images/about/hero-text.webp"
              alt=""
              aria-hidden="true"
              width="2400"
              height="1350"
              className="h-full w-full object-cover"
            />
          </h1>
          <img
            ref={nearRef}
            src="/images/about/hero-orang.webp"
            alt="Seluruh anggota Kabinet Ekakarsa BEM FILKOM berdiri di tangga gedung kampus"
            width="2400"
            height="1350"
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </div>
      </figure>
    </section>
  )
}
