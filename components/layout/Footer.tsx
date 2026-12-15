import { Link } from '@tanstack/react-router'
import { nav, type NavItem } from '../../data/nav'
import { socialLinks, type SocialIcon } from '../../data/social'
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

export function Footer({ links = nav }: { links?: NavItem[] }) {
  return (
    <footer className="mx-auto mt-[150px] w-full max-w-[1512px]">
      <div className="rounded-t-[32px] bg-midnight px-6 pb-16 pt-[76px] md:px-12 xl:px-[100px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="w-full max-w-[408px]">
            <div className="flex items-center gap-4">
              <img src="/logo-bem.webp" alt="BEM FILKOM UNIDA" className="h-[88px] w-auto" />
              <div className="flex flex-col gap-4 text-xl font-bold leading-normal">
                <p>BEM Fakultas Ilmu Komputer</p>
                <p>Universitas Djuanda</p>
              </div>
            </div>
            <div className="mt-[34px] flex flex-col gap-[34px]">
              <p className="font-display text-[50px] font-semibold leading-[1.1] tracking-[1px]">
                Social media<span className="text-ocean">.</span>
              </p>
              <ul className="flex items-center gap-5 text-fog">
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
          <nav className="flex flex-wrap gap-10">
            <div className="flex w-[186px] flex-col gap-6">
              <p className="text-[22px] font-bold">Menu</p>
              <div className="flex flex-col gap-[14px] text-[20px] text-fog">
                {links.map((link) => (
                  <Link key={link.to} to={link.to} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex w-[186px] flex-col gap-6">
              <p className="text-[22px] font-bold">Program</p>
              <div className="flex flex-col gap-[14px] text-[20px] text-fog">
                {programLinks.map((link) => (
                  <Link
                    key={link.hash}
                    to="/"
                    hash={link.hash}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  )
}
