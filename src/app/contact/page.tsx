import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Questions about OOrbit or Aperidata, bug reports, ideas: how to reach Hyperboola.',
  alternates: { canonical: '/contact' },
}

const methods: { label: string; value: string; href: string | null }[] = [
  { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { label: 'Instagram', value: '@aperidata', href: SITE.aperidataInstagram },
  { label: 'GitHub', value: 'github.com/Hyperboola', href: SITE.github },
  { label: 'Based in', value: 'Milan, Italy', href: null },
]

export default function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-28 pt-10 sm:px-8 md:pt-16">
      <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
        Get in touch
      </h1>
      <p className="mt-8 max-w-measure text-[19px] text-haze">
        Email is the quickest way to reach me, whether it’s about OOrbit, Aperidata or something else. For a bug in
        the game, tell me which iPhone you have and what happened just before.
      </p>

      <dl className="mt-12 divide-y divide-line border-y border-line">
        {methods.map((m) => (
          <div key={m.label} className="grid gap-1 py-5 sm:grid-cols-[140px,1fr] sm:gap-6">
            <dt className="text-[15px] text-dim">{m.label}</dt>
            <dd className="min-w-0 break-words text-[19px]">
              {m.href ? (
                <a
                  href={m.href}
                  {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="link"
                >
                  {m.value}
                </a>
              ) : (
                <span className="text-ink">{m.value}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-[17px] text-haze">
        Hiring? My background and CV are on the{' '}
        <Link href="/about" className="link">
          About page
        </Link>
        .
      </p>
    </section>
  )
}
