import type { Event } from '../../../data/events'

const trimText = '[text-box:trim-both_cap_alphabetic]'

export function EventArtwork({
  event,
  className,
  compact = false,
}: {
  event: Event
  className: string
  compact?: boolean
}) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-[radial-gradient(circle_at_20%_20%,#1a7a9e_0%,#073d58_48%,#04121f_100%)] ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:34px_34px]"
      />
      <div
        aria-hidden
        className={`absolute -right-12 -bottom-16 rounded-full bg-[#2fc5e0]/25 blur-3xl ${compact ? 'size-36' : 'size-56'}`}
      />
      <span
        className={`${trimText} absolute font-mono text-[11px] tracking-[0.18em] text-[rgba(255,255,255,0.7)] uppercase ${compact ? 'top-3.5 left-5' : 'top-5 left-6'}`}
      >
        {event.code}
      </span>
      <p
        className={`${trimText} absolute font-display font-semibold tracking-[0.02em] text-[#ffffff] ${compact ? 'inset-x-5 bottom-3.5 text-[22px] leading-[1.05]' : 'inset-x-6 bottom-6 text-[26px] leading-[1.05] sm:text-[30px]'}`}
      >
        {event.category}
      </p>
    </div>
  )
}
