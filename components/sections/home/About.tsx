import { about, stats, type HomeStat } from '../../../data/home'

function StatCard({ stat }: { stat: HomeStat }) {
  return (
    <div className="group relative overflow-clip rounded-[20px] bg-deep px-[25px] py-8 transition-colors duration-300 hover:bg-midnight">
      <img
        src="/images/home/stat-ellipse.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-[15px] top-12 h-[142px] w-[342px] max-w-none opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-5xl font-semibold tracking-[0.02em]">{stat.value}</p>
          <img src={stat.icon} alt="" aria-hidden className={stat.iconClass} />
        </div>
        <p className="text-2xl font-medium">{stat.label}</p>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section
      id="about"
      className="mx-auto mt-[90px] max-w-[1512px] px-6 md:px-12 xl:px-24"
    >
      <div className="flex flex-col gap-12 xl:flex-row xl:items-center">
        <div className="xl:w-[760px]">
          <h2 className="font-display text-[44px] font-semibold leading-[1.1] tracking-[0.02em] md:text-6xl">
            Badan Eksekutif Mahasiswa <span className="text-ocean">Filkom.</span>
          </h2>
          <p className="mt-[30px] text-[20px] leading-[1.23] tracking-[0.52px] text-fog md:text-[26px]">
            {about.intro}
          </p>
          <div className="mt-[38px] grid max-w-[648px] gap-6 sm:grid-cols-2">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
        <img
          src={about.photo}
          alt="Mahasiswa BEM FILKOM UNIDA"
          className="h-[420px] w-full rounded-[30px] object-cover xl:h-[572px] xl:w-[560px]"
        />
      </div>
    </section>
  )
}
