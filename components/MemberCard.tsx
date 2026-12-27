import { useState } from 'react'
import type { Member } from '../data/about'
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from './icons'

const trimText = '[text-box:trim-both_cap_alphabetic]'

export function MemberCard({ member, className }: { member: Member; className: string }) {
  const [highlighted, setHighlighted] = useState(false)

  return (
    <article
      className={`relative isolate overflow-hidden rounded-[32px] bg-midnight before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_55%_26%_at_46.7%_101.5%,rgba(14,116,144,0.16),rgba(14,116,144,0.06)_45%,transparent_75%)] dark:before:bg-[radial-gradient(ellipse_55%_26%_at_46.7%_101.5%,#073d58,#073d58d9_30%,#073d586b_60%,#073d581c_84%,#073d5800)] before:opacity-0 motion-safe:before:transition-opacity hover:before:opacity-100 ${highlighted ? 'before:opacity-100' : ''} ${className}`}
    >
      <div className="aspect-[424/354] overflow-hidden rounded-[32px]">
        <img
          src={member.image}
          alt={`Foto ${member.name}`}
          width="848"
          height="708"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-6 pt-[26px] xl:px-[30px]">
        <h3 className={`${trimText} font-display text-[32px] leading-[0.9817] font-semibold text-white xl:text-[46px]`}>
          {member.name}
        </h3>
        <p className={`${trimText} mt-3 text-sm leading-[0.9817] text-silver`}>
          {member.role}
          {member.year ? ` · ${member.year}` : ''}
        </p>
        <div className="mt-6 flex items-start justify-between text-fog">
          <span className="flex items-center gap-6">
            {member.linkedin ? (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`LinkedIn ${member.name}`}
                className="relative z-10 -m-2.5 inline-flex size-11 items-center justify-center rounded-full transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <LinkedInIcon className="size-6" />
              </a>
            ) : (
              <LinkedInIcon className="size-6" />
            )}
            {member.github ? (
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub ${member.name}`}
                className="relative z-10 -m-2.5 inline-flex size-11 items-center justify-center rounded-full transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <GitHubIcon className="size-6" />
              </a>
            ) : (
              <GitHubIcon className="size-6" />
            )}
          </span>
          <ArrowUpRightIcon className="size-5" />
        </div>
      </div>
      <button
        type="button"
        aria-label={`Sorot kartu ${member.name}`}
        aria-pressed={highlighted}
        onClick={(event) => {
          const input = event.nativeEvent
          if (event.detail === 0 || (input instanceof PointerEvent && input.pointerType !== 'mouse')) {
            event.currentTarget.focus({ preventScroll: true })
            setHighlighted((current) => !current)
          }
        }}
        onBlur={() => setHighlighted(false)}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-inset"
      />
    </article>
  )
}
