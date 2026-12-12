
import { focusAreas } from '../../../data/home'

export function InfoStrip() {
  return (
    <section className="w-full overflow-hidden bg-midnight">
      <div className="w-full overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)]">
        <div className="flex w-max animate-marquee py-[33px] hover:[animation-play-state:paused]">
          {[0, 1, 2, 3].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy > 0}
              className="flex shrink-0"
            >
              {focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="flex shrink-0 items-center gap-4 pr-16"
                >
                  <img
                    src={area.icon}
                    alt=""
                    className="h-9 w-auto xl:h-11"
                  />

                  <p className="whitespace-nowrap font-display text-[24px] font-medium md:text-[26px] xl:text-[28px]">
                    {area.label}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}