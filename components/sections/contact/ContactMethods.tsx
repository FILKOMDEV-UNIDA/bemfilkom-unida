import { LuInstagram, LuLinkedin, LuMail, LuMapPin, LuMessageCircle } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { contactLocation, contactMethods, type ContactMethod } from '../../../data/contact'

const methodIcons: Record<ContactMethod['icon'], IconType> = {
  mail: LuMail,
  whatsapp: LuMessageCircle,
  instagram: LuInstagram,
  linkedin: LuLinkedin,
}

function HoverGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(115%_65%_at_50%_108%,rgba(14,116,144,0.14)_0%,rgba(14,116,144,0.06)_45%,transparent_78%)] dark:bg-[radial-gradient(115%_65%_at_50%_108%,#094d66_0%,rgba(6,46,74,0.5)_45%,rgba(4,13,33,0)_78%)]"
    />
  )
}

function CardArrow() {
  return (
    <span className="absolute right-6 top-1/2 z-10 -translate-y-1/2">
      <img
        src="/images/contact/arrow-up-right.svg"
        alt=""
        aria-hidden="true"
        className="size-[15px] opacity-70 invert transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 dark:invert-0"
      />
    </span>
  )
}

function MethodCard({ method }: { method: ContactMethod }) {
  const Icon = methodIcons[method.icon]

  return (
    <a
      href={method.href}
      target="_blank"
      rel="noreferrer"
      className="group relative flex min-h-[94px] items-center gap-5 overflow-clip rounded-[18px] bg-midnight px-6 py-4 transition-colors hover:bg-deep dark:hover:bg-[#06122b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
    >
      <HoverGlow />
      <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-aqua inset-ring-1 inset-ring-white/10">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="relative z-10 flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
          {method.label}
        </span>
        <span className="font-display text-xl font-semibold tracking-[0.01em] text-white md:text-2xl">
          {method.value}
        </span>
      </div>
      <CardArrow />
    </a>
  )
}

export function ContactMethods() {
  return (
    <div className="flex flex-col gap-3 lg:h-full">
      {contactMethods.map((method) => (
        <MethodCard key={method.label} method={method} />
      ))}
      <a
        href={contactLocation.href}
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-clip rounded-[18px] bg-midnight px-6 pb-5 pt-5 transition-colors hover:bg-deep dark:hover:bg-[#06122b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:flex lg:flex-1 lg:flex-col"
      >
        <HoverGlow />
        <div className="relative z-10 flex items-start gap-5 pr-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-aqua inset-ring-1 inset-ring-white/10">
            <LuMapPin className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
              {contactLocation.label}
            </span>
            <span className="font-display text-xl font-semibold tracking-[0.01em] text-white md:text-2xl">
              {contactLocation.value}
            </span>
          </div>
        </div>
        <span className="absolute right-6 top-5 z-10">
          <img
            src="/images/contact/arrow-up-right.svg"
            alt=""
            aria-hidden="true"
            className="size-[15px] opacity-70 invert transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 dark:invert-0"
          />
        </span>
        <div className="relative z-10 mt-5 h-[159px] overflow-hidden rounded-[12px] inset-ring-1 inset-ring-white/10 lg:h-auto lg:flex-1">
          <img
            src={contactLocation.image}
            alt="Peta lokasi Universitas Djuanda"
            className="h-full w-full object-cover"
          />
        </div>
      </a>
    </div>
  )
}
