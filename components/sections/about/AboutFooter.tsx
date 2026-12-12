import { Link } from '@tanstack/react-router'

const groups = [
  {
    title: 'About',
    links: [
      { label: 'Company', to: '/about', hash: 'kabinet' },
      { label: 'Leadership', to: '/about', hash: 'bph' },
      { label: 'Press', to: '/', hash: 'news' },
      { label: 'Careers' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Help Center', to: '/contact' },
      { label: 'Support Team' },
      { label: 'Community' },
      { label: 'Security FAQs' },
    ],
  },
  {
    title: 'Legal',
    links: [{ label: 'Terms Of Use' }, { label: 'Privacy Policy' }],
  },
] as const

export function AboutFooter() {
  return (
    <footer className="mx-auto mt-[120px] grid w-[min(1320px,100%-3rem)] gap-12 rounded-t-[32px] bg-midnight px-6 py-12 md:px-12 xl:mt-[173px] xl:grid-cols-[minmax(0,408px)_minmax(0,640px)] xl:justify-between xl:gap-10 xl:px-[100px] xl:pt-[76px] xl:pb-[77px]">
      <div>
        <div className="flex items-center gap-4">
          <img
            src="/images/about/footer-logo.webp"
            alt=""
            width="87"
            height="88"
            loading="lazy"
            className="size-14 shrink-0 sm:h-[88px] sm:w-[87px]"
          />
          <div className="grid gap-2 text-base font-bold sm:gap-4 sm:text-xl">
            <p className="[text-box:trim-both_cap_alphabetic]">Bem Fakultas Ilmu Komputer</p>
            <p className="[text-box:trim-both_cap_alphabetic]">Universitas Djuanda</p>
          </div>
        </div>
        <div className="mt-12 xl:mt-[110px]">
          <p className="font-display text-[clamp(2rem,10vw,50px)] leading-[1.1] font-semibold tracking-[0.02em] [text-box:trim-both_cap_alphabetic]">
            Social media<span className="text-ocean">.</span>
          </p>
          <img
            src="/images/home/social-icons.svg"
            alt=""
            width="153"
            height="24"
            loading="lazy"
            className="mt-[34px]"
          />
        </div>
      </div>
      <nav aria-label="Footer" className="grid gap-x-10 gap-y-8 min-[400px]:grid-cols-2 md:grid-cols-3 xl:pt-4">
        {groups.map(({ title, links }) => (
          <div key={title}>
            <p className="text-xl leading-[30px] font-bold xl:text-[22px]">{title}</p>
            <ul className="mt-6 grid gap-[14px] leading-[30px] whitespace-nowrap text-fog xl:text-[20px]">
              {links.map((link) => (
                <li key={link.label}>
                  {'to' in link ? (
                    <Link
                      to={link.to}
                      hash={'hash' in link ? link.hash : undefined}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    link.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  )
}
