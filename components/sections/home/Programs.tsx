import { Link } from '@tanstack/react-router'
import { getReportSlug } from '../../../data/articles'
import { programs } from '../../../data/home'

export function Programs() {
  const total = programs.items.length

  // --step = lebar card + gap, angka 8 = detik per card (makin besar makin lambat)
  const css = `
    @keyframes program-swipe {
      from { transform: translateX(0); }
      to { transform: translateX(calc(var(--step) * -${total})); }
    }
    .program-track {
      --step: 332px;
      animation: program-swipe ${total * 8}s linear infinite;
    }
    .program-track:hover { animation-play-state: paused; }
    @media (min-width: 768px) {
      .program-track { --step: 492px; }
    }
  `

  return (
    <section id="programs" className="mx-auto mt-[80px] max-w-[1512px] px-6 md:px-12 xl:px-24">
      <style>{css}</style>
      <div className="overflow-clip rounded-[40px] bg-midnight">
        <div className="px-6 pb-10 pt-12 md:px-12 xl:pl-[45px] xl:pr-0 xl:-mr-[169px] xl:pb-[45px] xl:pt-[59px]">
            <div className="flex flex-col gap-14 md:gap-[96px]">
              <div className="flex flex-col items-start gap-6 xl:flex-row xl:items-center xl:gap-[214px]">
                <p className="font-display text-4xl font-semibold leading-[1.1] tracking-[0.02em] sm:text-5xl md:text-7xl xl:text-[96px]">
                Our -
                <br aria-hidden />
                <span className="text-ocean">Programs.</span>
              </p>
              <div className="flex w-full flex-col gap-3 xl:w-[454px] xl:shrink-0">
                <p className="text-[20px] leading-[1.23] tracking-[0.52px] md:text-[26px]">
                  {programs.intro}
                </p>
                <p className="text-sm text-silver">{programs.subcopy}</p>
              </div>
            </div>

            <div className="relative -mx-6 overflow-hidden md:-mx-12 xl:-ml-[45px] xl:mr-[169px]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-midnight to-transparent md:w-52"
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-midnight to-transparent md:w-52"
              />

              <div className="program-track flex w-max gap-8">
                {[...programs.items, ...programs.items].map((program, index) => (
                  <Link
                    key={index}
                    to="/articles/$slug"
                    params={{ slug: getReportSlug(program.title ?? '') }}
                    tabIndex={index >= total ? -1 : undefined}
                    aria-hidden={index >= total || undefined}
                    aria-label={program.title ? `Baca laporan ${program.title}` : undefined}
                    className="group relative h-[420px] w-[300px] shrink-0 overflow-clip rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua md:h-[588px] md:w-[460px]"
                  >
                    <img
                      src={program.image}
                      alt={program.title ?? 'Program BEM FILKOM'}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-px h-[calc(100%-2px)] w-[calc(100%-2px)] rounded-[17px] object-cover"
                    />
                    {program.title && (
                      <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(180deg,rgba(4,13,33,0)_25%,rgba(8,20,55,0.55)_55%,rgba(6,16,44,0.88)_75%,rgba(4,13,33,0.96)_100%)] px-[27px] py-[42px] transition-opacity duration-700 xl:opacity-0 xl:group-hover:opacity-100">
                        <div className="flex flex-col gap-5 transition-transform duration-700 ease-out xl:translate-y-6 xl:group-hover:translate-y-0">
                          <p className="flex items-center gap-3 font-display text-[32px] font-semibold text-[#ffffff] md:text-[40px]">
                            {program.title}
                            <span aria-hidden className="text-[24px] font-normal md:text-[30px]">
                              ↗
                            </span>
                          </p>
                          <p className="text-[15px] leading-[1.3] text-[rgba(255,255,255,0.7)]">
                            {program.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}