export type SocialIcon = 'github' | 'linkedin' | 'instagram' | 'tiktok'

export type SocialLink = {
  label: string
  href: string
  icon: SocialIcon
}

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/FILKOMDEV-UNIDA',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/bem-filkom-unida',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/bemfilkom.unida',
    icon: 'instagram',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@bemfilkom.unida',
    icon: 'tiktok',
  },
]
