import { nav, type NavItem } from '../../data/nav'
import { NavLinks } from './NavbarHeader'

export function Footer({ links = nav }: { links?: NavItem[] }) {
  return (
    <footer className="mt-16 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-4 py-10 text-sm sm:px-6">
        <div>
          <p className="font-semibold text-[var(--text)]">BEM FILKOM UNIDA</p>
          <p className="mt-1 max-w-xs text-[var(--muted)]">
            Badan Eksekutif Mahasiswa Fakultas Ilmu Komputer
          </p>
        </div>
        <NavLinks links={links} variant="plain" />
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-6 text-xs text-[var(--muted)] sm:px-6">
        &copy; {new Date().getFullYear()} BEM FILKOM UNIDA
      </p>
    </footer>
  )
}
