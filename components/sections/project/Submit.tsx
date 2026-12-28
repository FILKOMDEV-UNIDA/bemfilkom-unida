import { projectPageCopy } from '../../../data/project'

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'

export function Submit() {
  return (
    <section className={`${wrapClass} border-t border-white/10 py-16 sm:py-24 xl:py-[120px]`}>
      <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-aqua uppercase">
          {projectPageCopy.submit.eyebrow}
        </p>
        <h2
          className={`${trimText} mt-4 text-balance font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-white`}
        >
          {projectPageCopy.submit.title}
        </h2>
        <p className="mt-6 max-w-[560px] text-balance text-base leading-relaxed text-silver sm:text-lg">
          {projectPageCopy.submit.description}
        </p>

        <div
          role="img"
          aria-label="QR code placeholder for the project submission form"
          className="mt-12 flex size-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-midnight sm:mt-14 sm:size-80"
        >
          <span className="font-mono text-sm tracking-[0.14em] text-white/60 uppercase">
            {projectPageCopy.submit.qrPlaceholder}
          </span>
          <span className="text-sm text-silver">Google Form</span>
        </div>
        <p className="mt-5 text-sm text-silver">{projectPageCopy.submit.qrLabel}</p>
      </div>
    </section>
  )
}
