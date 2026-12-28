import { Link } from '@tanstack/react-router'
import { nav, type NavItem } from '../../data/nav'
import { socialLinks, type SocialIcon } from '../../data/social'
import { getCurrentYear } from '../../lib/copyright'
import { GitHubIcon, InstagramIcon, LinkedInIcon, TikTokIcon } from '../icons'

const socialIcons: Record<SocialIcon, typeof GitHubIcon> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
}

const programLinks = [
  { hash: 'programs', label: 'Program' },
  { hash: 'timeline', label: 'Timeline' },
  { hash: 'news', label: 'News' },
]

const footerLinkClass =
  'relative w-fit transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100'

export function Footer({ links = nav }: { links?: NavItem[] }) {
  return (
    <footer className="mx-auto mt-20 w-full max-w-[1512px] sm:mt-24 lg:mt-[150px]">
      <div className="rounded-t-[24px] bg-midnight px-5 pb-12 pt-12 sm:rounded-t-[32px] sm:px-8 sm:pb-14 sm:pt-16 md:px-12 md:pb-16 md:pt-[76px] xl:px-[100px]">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="w-full max-w-[408px]">
            <div className="flex items-center gap-3 sm:gap-4">
              <img src="/logo-bem.webp" alt="BEM FILKOM UNIDA" width={192} height={231} className="h-16 w-auto sm:h-[88px]" />
              <div className="flex flex-col gap-2 text-base font-bold leading-normal sm:gap-4 sm:text-xl">
                <p>BEM Fakultas Ilmu Komputer</p>
                <p>Universitas Djuanda</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-7 sm:mt-[34px] sm:gap-[34px]">
              <p className="font-display text-[32px] font-semibold leading-[1.1] tracking-[1px] sm:text-[40px] lg:text-[50px]">
                Social media<span className="text-aqua">.</span>
              </p>
              <ul className="flex flex-wrap items-center gap-5 text-fog">
                {socialLinks.map((link) => {
                  const Icon = socialIcons[link.icon]
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={link.label}
                        className="block transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                      >
                        <Icon className="size-6" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-12 lg:flex lg:gap-16">
            <div className="flex flex-col gap-5 sm:gap-6 lg:w-[186px]">
              <p className="text-lg font-bold sm:text-[22px]">Menu</p>
              <div className="flex flex-col gap-[14px] text-base text-fog sm:text-[20px]">
                {links.map((link) => (
                  <Link key={link.to} to={link.to} className={footerLinkClass}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5 sm:gap-6 lg:w-[186px]">
              <p className="text-lg font-bold sm:text-[22px]">Program</p>
              <div className="flex flex-col gap-[14px] text-base text-fog sm:text-[20px]">
                {programLinks.map((link) => (
                  <Link
                    key={link.hash}
                    to="/"
                    hash={link.hash}
                    className={footerLinkClass}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-fog sm:mt-14 sm:pt-8 sm:text-left">
          © {getCurrentYear()} BEM FILKOM UNIDA. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
