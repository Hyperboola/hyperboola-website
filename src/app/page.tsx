import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import AppStoreButton from '@/components/AppStoreButton'
import OrbitGame from '@/components/OrbitGame'
import HyperbolaDiagram from '@/components/HyperbolaDiagram'
import OOrbitWordmark from '@/components/OOrbitWordmark'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  // Shows Apple's "Get OOrbit" banner at the top of the page in iOS Safari.
  itunes: { appId: SITE.appStoreId },
}

const screens = [
  {
    src: '/oorbit/screens/06-missions.webp',
    alt: 'OOrbit missions screen: orbit 50 planets in a row, collect 10 stars in a row, collect 100 stars, orbit 1000 planets',
    title: 'Missions',
    text: 'Goals like orbiting 50 planets in a row. Each one pays out stars when you finish it.',
  },
  {
    src: '/oorbit/screens/07-shop.webp',
    alt: 'OOrbit shop: Shuttle, Satellite, Rocket, Vega and Spotnik ships with their star prices',
    title: 'Ships',
    text: '11 ships to unlock with your stars. Can’t pick one? Set it to random.',
  },
  {
    src: '/oorbit/screens/09-daily-gift.webp',
    alt: 'OOrbit daily gift: claim 200 stars, or watch an ad to double them to 400',
    title: 'Daily gift',
    text: 'Free stars every day you open the game, and a streak that keeps count.',
  },
]

const names: { term: string; text: React.ReactNode }[] = [
  { term: 'Maths', text: 'The hyperbola, one of the curves you get by slicing a cone.' },
  {
    term: 'Code',
    text: (
      <>
        There’s a{' '}
        <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[15px] text-ink">bool</code> in the middle:
        true or false, the smallest type in programming.
      </>
    ),
  },
  { term: 'Space', text: 'A hyperbola is also the path of something moving fast enough to escape a planet’s pull.' },
  { term: 'Words', text: 'Hyperbole, the figure of speech that exaggerates on purpose.' },
]

export default function Home() {
  return (
    <>
      {/* OOrbit, playable */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-6 sm:px-8 md:grid-cols-[minmax(0,1fr),340px] md:gap-16 md:pb-28 md:pt-10 lg:grid-cols-[minmax(0,1fr),360px]">
        <div>
          <OOrbitWordmark className="h-auto w-[210px] sm:w-[250px]" />
          <h1 className="mt-8 text-[clamp(3rem,8.5vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            <span className="block">One tap.</span>
            <span className="block">Next planet.</span>
          </h1>
          <p className="mt-7 max-w-[40ch] text-[19px] leading-[1.5] text-haze sm:text-[21px]">
            OOrbit is a space game you play with one finger. Your ship circles a planet; tap to let go and fly to the
            next one. Let go at the wrong moment and you drift off into space.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4">
            <AppStoreButton />
            <p className="text-[15px] text-dim">Free on iPhone. A one-time €4.99 removes the ads.</p>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[400px] md:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-[34px] border border-line md:aspect-[9/16]">
            <OrbitGame />
          </div>
          <figcaption className="mt-4 text-center text-[15px] text-dim">
            Go on, it’s playable.
          </figcaption>
        </figure>
      </section>

      {/* What the stars are for */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
        <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Stars, missions, ships
        </h2>
        <p className="mt-4 max-w-measure text-[19px] text-haze">
          Every run earns stars. Spend them on new ships, chase missions for more, and come back tomorrow for a free
          gift.
        </p>

        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0">
          {screens.map((s) => (
            <li key={s.title} className="w-[72%] shrink-0 snap-start sm:w-auto">
              <Image
                src={s.src}
                alt={s.alt}
                width={1320}
                height={2868}
                sizes="(min-width: 1152px) 340px, (min-width: 640px) 30vw, 72vw"
                className="h-auto w-full rounded-[28px] border border-line"
              />
              <h3 className="mt-5 text-[19px] font-semibold">{s.title}</h3>
              <p className="mt-1 max-w-[36ch] text-[16px] text-haze">{s.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-[17px]">
          <Link href="/oorbit" className="link">
            More about OOrbit
          </Link>
        </p>
      </section>

      {/* Aperidata */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,5fr),minmax(0,7fr)] md:items-center md:gap-16 md:py-32">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/aperidata/logo.png" alt="" width={48} height={48} className="rounded-xl" />
              <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-none tracking-[-0.03em]">
                Aperidata
              </h2>
            </div>
            <p className="mt-6 max-w-[40ch] text-[19px] text-haze">
              The other project. Every day it picks one official ISTAT statistic, checks it, and turns it into an
              Instagram carousel and a short video. Every number is computed from the data, and each post is reviewed
              by hand before it goes out.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[17px]">
              <Link href="/aperidata" className="link">
                How it works
              </Link>
              <a href={SITE.aperidataInstagram} target="_blank" rel="noopener noreferrer" className="link">
                @aperidata on Instagram
              </a>
            </p>
          </div>
          <Image
            src="/aperidata/esempio-serie.jpg"
            alt="Three slides of an Aperidata post about Italian inflation: cover, chart and closing slide"
            width={1640}
            height={675}
            sizes="(min-width: 1152px) 640px, (min-width: 768px) 55vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </section>

      {/* The name */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-24 sm:px-8 md:grid-cols-[220px,minmax(0,1fr)] md:gap-16 md:py-28">
          <HyperbolaDiagram className="mt-2 hidden h-auto w-[200px] md:block" />
          <div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
              Why Hyperboola
            </h2>
            <p className="mt-5 max-w-measure text-[19px] text-haze">
              There’s no single story behind the name. It packs in four things at once.
            </p>
            <dl className="mt-8 grid max-w-3xl gap-x-12 gap-y-7 sm:grid-cols-2">
              {names.map((n) => (
                <div key={n.term} className="border-t border-line pt-4">
                  <dt className="text-[17px] font-semibold text-ink">{n.term}</dt>
                  <dd className="mt-1 text-[16px] text-haze">{n.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-measure text-[19px] text-haze">
              Hyperboola is a one-person studio in Milan, run by Michele Tarantino.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[17px]">
              <Link href="/about" className="link">
                About Michele
              </Link>
              <Link href="/contact" className="link">
                Get in touch
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
