import { Link } from '@tanstack/react-router'
import { nav, type NavItem } from '../../data/nav'
import { BrandLogo } from './BrandLogo'
import { ThemeToggle } from './ThemeToggle'

export function NavLinks({
  links = nav,
  variant = 'pill',
}: {
  links?: NavItem[]
  variant?: 'pill' | 'plain'
}) {
  if (variant === 'plain') {
    return (
      <nav className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="text-sm text-[var(--muted)] transition hover:text-[var(--text)]"
            activeProps={{ className: 'font-semibold !text-[var(--text)]' }}
            activeOptions={{ exact: link.to === '/' }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    )
  }

  return (
    <nav className="flex flex-wrap items-center gap-1">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)] sm:px-5"
          activeProps={{
            className:
              '!bg-[var(--text)] !text-[var(--bg)] shadow-[0_10px_30px_rgba(2,6,23,0.35)] hover:!text-[var(--bg)]',
          }}
          activeOptions={{ exact: link.to === '/' }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

export function NavbarHeader({ links = nav }: { links?: NavItem[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <BrandLogo className="h-10 w-10 shrink-0" />
          <span className="flex flex-col text-[13px] font-semibold leading-tight tracking-tight text-[var(--text)]">
            <span>BEM Fakultas Ilmu Komputer</span>
            <span>Universitas Djuanda</span>
          </span>
        </Link>
        <div className="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
          <NavLinks links={links} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
