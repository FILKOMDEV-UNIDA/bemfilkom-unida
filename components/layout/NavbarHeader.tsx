import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { nav, type NavItem } from '../../data/nav'
import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from '../ui/resizable-navbar'

export function NavLinks({ links = nav }: { links?: NavItem[] }) {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-1">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="relative rounded-full px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
          activeProps={{ className: 'bg-white !text-night hover:bg-white' }}
          activeOptions={{ exact: link.to === '/' }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

export function NavbarHeader({ links = nav }: { links?: NavItem[] }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <Navbar className="top-0">
      <NavBody className="bg-night/60">
        <Link to="/" className="relative z-20 mr-4 flex items-center gap-3 px-2 py-1">
          <img src="/logo-bem.webp" alt="BEM FILKOM UNIDA" className="h-12 w-auto" />
          <span className="hidden text-sm font-bold leading-tight text-white xl:block">
            BEM Fakultas Ilmu Komputer
            <br />
            Universitas Djuanda
          </span>
        </Link>
        <NavLinks links={links} />
        <img
          src="/images/home/nav-icon.svg"
          alt=""
          aria-hidden
          className="relative z-20 h-12 w-12 shrink-0"
        />
      </NavBody>

      <MobileNav className="bg-night/60">
        <MobileNavHeader className="[&_svg]:text-white">
          <Link to="/" className="flex items-center gap-3 px-2 py-1">
            <img src="/logo-bem.webp" alt="BEM FILKOM UNIDA" className="h-12 w-auto" />
          </Link>
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          className="bg-night"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative w-full rounded-full px-4 py-2 text-base font-medium text-neutral-300"
              activeProps={{ className: 'bg-white !text-night' }}
              activeOptions={{ exact: link.to === '/' }}
            >
              {link.label}
            </Link>
          ))}
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  )
}
