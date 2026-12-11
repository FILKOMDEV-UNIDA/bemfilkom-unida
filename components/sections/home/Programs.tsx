import { programs } from '../../../data/home'

export function Programs() {
  return (
    <section id="programs" className="mx-auto mt-[80px] max-w-[1512px] px-6 md:px-12 xl:px-24">
      <div className="overflow-clip rounded-[40px] bg-midnight">
        <div className="px-6 pb-10 pt-12 md:px-12 xl:pl-[45px] xl:pr-0 xl:-mr-[169px] xl:pb-[45px] xl:pt-[59px]">
          <div className="flex flex-col gap-[96px]">
            <div className="flex flex-col items-start gap-6 xl:flex-row xl:items-center xl:gap-[214px]">
              <p className="font-display text-5xl font-semibold leading-[1.1] tracking-[0.02em] md:text-7xl xl:text-[96px]">
                Our -
                <br aria-hidden />
                <span className="text-ocean">Programs.</span>
              </p>
              <p className="w-full text-[20px] leading-[1.23] tracking-[0.52px] md:text-[26px] xl:w-[454px] xl:shrink-0">
                {programs.intro}
              </p>
            </div>
            <div className="overflow-hidden">
              <div className="flex w-max animate-program-scroll gap-8 hover:[animation-play-state:paused] motion-reduce:animate-none [--step:332px] md:[--step:492px]">
                {[...programs.items, ...programs.items].map((program, index) => (
                  <div
                    key={index}
                    aria-hidden={index >= programs.items.length || undefined}
                    className="group relative h-[420px] w-[300px] shrink-0 overflow-clip rounded-[18px] md:h-[588px] md:w-[460px]"
                  >
                  <img
                    src={program.image}
                    alt={program.title ?? 'Program BEM FILKOM'}
                    className="size-full object-cover"
                  />
                  {program.title && (
                    <div className="absolute inset-x-0 bottom-0 flex h-[300px] flex-col justify-end bg-gradient-to-b from-[rgba(41,94,217,0)] to-midnight to-[51.6%] px-[27px] py-[42px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:h-[401px]">
                      <div className="flex translate-y-3 flex-col gap-5 transition-transform duration-300 group-hover:translate-y-0">
                        <p className="flex items-center gap-3 font-display text-[32px] font-semibold md:text-[40px]">
                          {program.title}
                          <span aria-hidden className="text-[24px] font-normal md:text-[30px]">
                            ↗
                          </span>
                        </p>
                        <p className="text-[15px] leading-[1.3] text-neutral-500">
                          {program.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
