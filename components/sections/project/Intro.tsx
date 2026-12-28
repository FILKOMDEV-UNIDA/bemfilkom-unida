import { projectPageCopy, projectSlides } from '../../../data/project'
import { CoverflowCarousel } from '../../ui/coverflow-carousel'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'

export function Intro() {
  return (
    <section className="flex min-h-svh flex-col justify-between bg-night pb-8">
      <div className={`${wrapClass} pt-28 sm:pt-32`}>
        <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/80">
          {projectPageCopy.hero.badge}
        </span>
        <h1
          className={`${trimText} mt-7 max-w-[900px] text-balance font-display text-[clamp(2.25rem,7vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-white`}
        >
          {projectPageCopy.hero.title}
          <span className="text-aqua">.</span>
        </h1>
      </div>

      <div className={wrapClass}>
        <CoverflowCarousel
          slides={projectSlides}
          cardWidth="clamp(280px, 44vw, 620px)"
          aspect={16 / 10}
          showCaption
          showNavigation
          showPagination
          label={projectPageCopy.hero.title}
        />
      </div>

      <div
        className={`${wrapClass} flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-silver`}
      >
        <span>{projectSlides.length} project mahasiswa</span>
        <span>FILKOM Dev, Universitas Djuanda</span>
      </div>
    </section>
  )
}
