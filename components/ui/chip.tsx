import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type ChipProps = {
  icon?: ReactNode
  label: string
  iconBg?: string
  iconColor?: string
  className?: string
}

export function Chip({ icon, label, iconBg, iconColor, className }: ChipProps) {
  return (
    <span
      className={cn(
        'mx-[0.06em] inline-flex translate-y-[-0.06em] items-center gap-[0.28em] rounded-full bg-[#ffffff] py-[0.08em] pr-[0.42em] pl-[0.1em] align-middle leading-none text-[#0b1220] shadow-[0_2px_10px_rgba(2,13,33,0.35)]',
        className,
      )}
    >
      {icon ? (
        <span
          className="inline-flex size-[0.92em] shrink-0 items-center justify-center rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </span>
      ) : null}
      {label}
    </span>
  )
}
