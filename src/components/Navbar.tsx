'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import HyperboolaLogo from '@/components/HyperboolaLogo'
import AppStoreButton from '@/components/AppStoreButton'

const navLinks = [
  { href: '/oorbit', label: 'OOrbit' },
  { href: '/aperidata', label: 'Aperidata' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="relative z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <Link href="/" aria-label="Hyperboola, home">
          <HyperboolaLogo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[15px] font-medium transition-colors ${
                  active ? 'text-ink underline decoration-lilac decoration-2 underline-offset-[10px]' : 'text-haze hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <AppStoreButton size="sm" label="Get OOrbit" />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 px-2 py-2 text-[15px] font-medium text-ink md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-void px-5 pb-8 pt-2 md:hidden"
      >
        <nav aria-label="Main" className="flex flex-col">
          <Link href="/" className="py-3 text-2xl font-semibold text-ink">
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className="py-3 text-2xl font-semibold text-ink aria-[current=page]:text-lilac"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <AppStoreButton className="mt-6 w-full" />
      </div>
    </header>
  )
}
