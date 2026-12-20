export function BrandLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brand-ring" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2dd4bf" />
          <stop offset="0.5" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#brand-ring)" />
      <circle cx="24" cy="24" r="19.5" fill="#0b1424" />
      <circle cx="24" cy="24" r="17.5" fill="#f8fafc" />
      <rect x="15" y="15" width="18" height="18" rx="5" fill="#1d4ed8" />
      <rect x="18.5" y="23" width="3" height="6.5" rx="1" fill="#a5f3fc" />
      <rect x="22.5" y="19.5" width="3" height="10" rx="1" fill="#ffffff" />
      <rect x="26.5" y="21.5" width="3" height="8" rx="1" fill="#7dd3fc" />
    </svg>
  )
}
