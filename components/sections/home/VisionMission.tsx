import { visionMission } from '../../../data/home'

export function VisionMission() {
  return (
    <section className="mx-auto mt-16 max-w-[1512px] px-6 sm:mt-24 md:mt-[100px] md:px-12 xl:mt-[150px] xl:px-24">
      <div className="flex flex-col gap-10 xl:flex-row xl:gap-[165px]">
        <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[0.02em] sm:text-[44px] md:text-6xl xl:w-[507px]">
          Vision &amp; Mission.
        </h2>
        <p className="text-[20px] leading-[1.23] tracking-[0.52px] text-fog md:text-[26px] xl:w-[648px]">
          {visionMission.intro}
        </p>
      </div>
      <div className="mt-14 flex flex-col gap-10 xl:mt-[120px] xl:flex-row xl:gap-[161px]">
        <div className="relative shrink-0 overflow-clip rounded-[32px] bg-midnight xl:sticky xl:top-24 xl:h-[370px] xl:w-[511px] xl:self-start">
          <img
            src="/images/home/vision-wave.svg"
            alt=""
            aria-hidden
            className="absolute left-[-265px] top-[calc(50%+16px)] w-[1007px] max-w-none"
          />
          <div className="relative flex flex-col gap-6 p-8 xl:absolute xl:left-[50px] xl:top-[59px] xl:w-[411px] xl:gap-[38px] xl:p-0">
            <p className="font-display text-[32px] font-semibold leading-none tracking-[2px] text-aqua-soft xl:text-[40px]">
              Vision
            </p>
            <p className="text-[20px] leading-[1.26] tracking-[0.48px] xl:text-[24px]">
              {visionMission.vision}
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-[53px]">
          <p className="font-display text-[40px] font-semibold leading-none tracking-[2px] text-aqua-soft">
            Mission
          </p>
          <div className="flex flex-col gap-10">
            {visionMission.missions.map((mission) => (
              <div key={mission.number} className="mission-reveal flex gap-[22px]">
                <p className="font-display text-[40px] font-semibold leading-[1.1] tracking-[0.02em]">
                  {mission.number}
                </p>
                <div className="flex flex-col gap-[14px]">
                  <p className="text-2xl font-bold leading-[1.1] md:text-[40px]">{mission.title}</p>
                  <p className="text-[20px] font-medium leading-[31px] md:text-2xl">
                    {mission.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
