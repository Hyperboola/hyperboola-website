import Link from 'next/link'
import HyperboolaLogo from '@/components/HyperboolaLogo'
import { SITE } from '@/lib/site'

const pages = [
  { label: 'OOrbit', href: '/oorbit' },
  { label: 'Aperidata', href: '/aperidata' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const elsewhere = [
  { label: 'App Store', href: SITE.appStore },
  { label: 'Instagram', href: SITE.aperidataInstagram },
  { label: 'GitHub', href: SITE.github },
]

const legal = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms of service', href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-5 py-14 sm:px-8 md:grid-cols-[1.6fr,1fr,1fr,1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="Hyperboola, home" className="inline-block">
            <HyperboolaLogo />
          </Link>
          <p className="mt-4 max-w-[28ch] text-[15px] leading-relaxed text-dim">
            Games and data projects, made in Milan.
          </p>
        </div>

        <FooterList title="Pages" links={pages} />
        <FooterList title="Elsewhere" links={elsewhere} external />
        <FooterList title="Legal" links={legal} />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 text-[14px] text-dim sm:px-8">
        © {new Date().getFullYear()} Hyperboola
      </div>
    </footer>
  )
}

function FooterList({
  title,
  links,
  external = false,
}: {
  title: string
  links: { label: string; href: string }[]
  external?: boolean
}) {
  return (
    <div>
      <h2 className="mb-3 text-[14px] font-medium text-dim">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            {external ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[15px] text-haze hover:text-ink">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-[15px] text-haze hover:text-ink">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
