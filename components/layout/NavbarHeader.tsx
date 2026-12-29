
import { motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { nav, type NavItem } from '../../data/nav'

import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from '../ui/resizable-navbar'
import { AnimatedThemeToggler } from '../ui/animated-theme-toggler'

type Indicator = {
  x: number
  width: number
}

export function NavLinks({ links = nav }: { links?: NavItem[] }) {
  const navRef = useRef<HTMLElement>(null)
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const [indicator, setIndicator] = useState<Indicator>({
    x: 0,
    width: 0,
  })

  const [isReady, setIsReady] = useState(false)

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current
      if (!container) return

      const activeLink = container.querySelector<HTMLElement>(
        '[data-active="true"]'
      )

      if (!activeLink) {
        setIsReady(false)
        return
      }

      const containerRect = container.getBoundingClientRect()
      const activeRect = activeLink.getBoundingClientRect()

      setIndicator({
        x: activeRect.left - containerRect.left,
        width: activeRect.width,
      })

      setIsReady(true)
    }

    updateIndicator()

    const container = navRef.current
    if (!container) return

    const observer = new ResizeObserver(updateIndicator)
    observer.observe(container)

    return () => observer.disconnect()
  }, [pathname, links])

  return (
    <nav
      ref={navRef}
      className="relative isolate flex flex-wrap items-center justify-center gap-1"
    >
      {isReady && (
        <motion.span
          className="absolute top-0 bottom-0 left-0 z-0 rounded-full bg-white"
          initial={false}
          animate={{
            x: indicator.x,
            width: indicator.width,
          }}
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 35,
          }}
        />
      )}

      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          activeOptions={{ exact: link.to === '/' }}
          className="relative z-10 rounded-full text-sm transition-colors duration-200"
        >
          {({ isActive }) => (
            <motion.span
              data-active={isActive ? 'true' : 'false'}
              className={`
          block rounded-full px-4 py-2
          ${isActive
                  ? 'font-semibold text-night hover:!text-night'
                  : 'font-medium text-neutral-400 hover:text-white'
                }
        `}
              initial={false}
              whileHover={{
                y: -1,
              }}
              transition={{
                duration: 0.2,
                ease: 'easeOut',
              }}
            >
              {link.label}
            </motion.span>
          )}
        </Link>
      ))}
    </nav>
  )
}

export function NavbarHeader({
  links = nav,
}: {
  links?: NavItem[]
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setIsMobileMenuOpen(false)
    if (
      pathname !== '/' ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <Navbar>
      <NavBody
        className={`relative isolate transition-colors duration-300 ${isScrolled
          ? 'bg-night/60 backdrop-blur-md'
          : 'bg-transparent'
          }`}
      >
        <Link
          to="/"
          onClick={handleLogoClick}
          className="relative z-20 mr-4 flex items-center gap-3 px-2 py-1"
        >
          <img
            src="/logo-bem.webp"
            alt="BEM FILKOM UNIDA"
            width={192}
            height={231}
            className="h-12 w-auto"
          />

          <span className="hidden text-sm font-bold leading-tight text-white xl:block">
            BEM Fakultas Ilmu Komputer
            <br />
            Universitas Djuanda
          </span>
        </Link>

        <NavLinks links={links} />

        <AnimatedThemeToggler className="relative z-20 flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua" />
      </NavBody>

      <MobileNav className="border-b border-white/10 bg-night/90 backdrop-blur-md">
        <MobileNavHeader className="[&_svg]:text-white">
          <Link to="/" onClick={handleLogoClick} className="flex items-center gap-3 px-1 py-1">
            <img
              src="/logo-bem.webp"
              alt="BEM FILKOM UNIDA"
              width={192}
              height={231}
              className="h-10 w-auto"
            />
          </Link>

          <div className="flex items-center gap-2">
            <AnimatedThemeToggler className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua" />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </div>
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen}>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex min-h-11 w-full items-center rounded-full px-4 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              activeOptions={{ exact: link.to === '/' }}
            >
              {({ isActive }) => (
                <span className={isActive ? 'font-semibold text-aqua' : 'font-medium text-silver hover:text-white'}>
                  {link.label}
                </span>
              )}
            </Link>
          ))}
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  )
}