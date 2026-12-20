export function BrandLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <img
      src="/logo-bem.webp"
      alt=""
      draggable={false}
      className={`object-contain ${className}`}
    />
  )
}
