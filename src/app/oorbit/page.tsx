import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import AppStoreButton from '@/components/AppStoreButton'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'OOrbit, a one-tap space game for iPhone',
  description:
    'Catch the gravity, release at the perfect moment. OOrbit is a free one-tap arcade game for iPhone: hop between planets, collect stars, unlock ships.',
  alternates: { canonical: '/oorbit' },
  itunes: { appId: SITE.appStoreId },
}

const steps = [
  {
    title: 'Circle',
    text: 'Your ship circles the planet it’s on. Nothing to do yet: watch where it’s heading.',
  },
  {
    title: 'Tap',
    text: 'The ship lets go and flies straight on, in the direction it was moving at that moment.',
  },
  {
    title: 'Get caught',
    text: 'Reach the next planet’s gravity ring and it pulls you in. Miss it and the run is over.',
  },
]

const screenshots = [
  { src: '/oorbit/screens/01-home.webp', alt: 'Main menu with the Play button, missions, ships, settings and the daily gift' },
  { src: '/oorbit/screens/02-start.webp', alt: 'A run starting: the ship orbits a green and blue planet' },
  { src: '/oorbit/screens/03-orbit.webp', alt: 'The ship circling a lava planet, with the next planets above' },
  { src: '/oorbit/screens/04-flight.webp', alt: 'The ship flying through open space between two planets' },
  { src: '/oorbit/screens/05-game-over.webp', alt: 'Game over: 10 planets orbited, stars earned and progress to the next ship' },
  { src: '/oorbit/screens/06-missions.webp', alt: 'Missions screen with progress bars and star rewards' },
  { src: '/oorbit/screens/07-shop.webp', alt: 'Shop with ships priced in stars' },
  { src: '/oorbit/screens/08-settings.webp', alt: 'Settings: music, sound, haptics, remove ads' },
  { src: '/oorbit/screens/09-daily-gift.webp', alt: 'Daily gift: 200 stars, or 400 with a short video' },
]

const ships = [
  { name: 'Shuttle', price: null, src: '/oorbit/ship-shuttle.webp', w: 188, h: 240 },
  { name: 'Satellite', price: '250', src: '/oorbit/ship-satellite.webp', w: 198, h: 174 },
  { name: 'Rocket', price: '600', src: '/oorbit/ship-rocket.webp', w: 133, h: 240 },
  { name: 'Vega', price: '1,200', src: '/oorbit/ship-vega.webp', w: 202, h: 240 },
  { name: 'Spotnik', price: '2,500', src: '/oorbit/ship-spotnik.webp', w: 123, h: 240 },
  { name: 'Atlas', price: '4,000', src: '/oorbit/ship-atlas.webp', w: 113, h: 240 },
  { name: 'Space Explorer', price: '6,500', src: '/oorbit/ship-space-explorer.webp', w: 95, h: 240 },
  { name: 'Inter Stellar', price: '10,000', src: '/oorbit/ship-inter-stellar.webp', w: 135, h: 214 },
  { name: 'Optimus', price: '15,000', src: '/oorbit/ship-optimus.webp', w: 111, h: 240 },
  { name: 'Falcon', price: '25,000', src: '/oorbit/ship-falcon.webp', w: 165, h: 240 },
  { name: 'No Space-Time', price: '50,000', src: '/oorbit/ship-no-space-time.webp', w: 229, h: 121 },
]

const details: [string, React.ReactNode][] = [
  ['Price', 'Free, with ads. A one-time purchase of €4.99 removes them.'],
  ['Devices', 'iPhone, iOS 15.6 or later.'],
  ['Internet', 'Not needed. OOrbit plays offline.'],
  ['Languages', 'English, Italian, Spanish, French, German, Portuguese, Japanese, Korean and Chinese (Simplified).'],
  ['Age rating', '4+'],
  ['Made by', 'Michele Tarantino at Hyperboola, in Flutter.'],
]

export default function OOrbitPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-6 sm:px-8 md:grid-cols-[minmax(0,1fr),300px] md:gap-16 md:pb-28 md:pt-10">
        <div>
          <Image
            src="/products/oorbit-app-icon.png"
            alt=""
            width={192}
            height={192}
            priority
            className="h-20 w-20 rounded-[22px] sm:h-24 sm:w-24 sm:rounded-[26px]"
          />
          <h1 className="mt-8 text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">OOrbit</h1>
          <p className="mt-5 max-w-[22ch] text-[clamp(1.5rem,3vw,2rem)] font-medium leading-[1.2] tracking-[-0.015em] text-ink">
            Catch the gravity. Release at the perfect moment.
          </p>
          <p className="mt-6 max-w-[44ch] text-[19px] text-haze">
            A one-tap arcade game for iPhone. Hop from planet to planet across an endless universe, pick up stars on
            the way and spend them on new ships.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4">
            <AppStoreButton />
            <p className="text-[15px] text-dim">Free on iPhone. Plays offline.</p>
          </div>
        </div>
        <Image
          src="/oorbit/screens/03-orbit.webp"
          alt="OOrbit gameplay: the ship circling a lava planet, with the next planets above"
          width={1320}
          height={2868}
          sizes="300px"
          priority
          className="mx-auto h-auto w-[260px] rounded-[34px] border border-line md:w-full"
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
        <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">How to play</h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="block text-[56px] font-semibold leading-none tracking-[-0.04em] text-orbit tabular-nums">
                {i + 1}
              </span>
              <h3 className="mt-4 text-[21px] font-semibold">{s.title}</h3>
              <p className="mt-2 max-w-[34ch] text-[17px] text-haze">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-measure text-[17px] text-haze">
          Every planet you reach adds one to your score. Stars you pick up on the way are yours to keep, even when the
          run ends.
        </p>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Screenshots</h2>
        </div>
        <ul
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 scroll-px-5 sm:px-8 sm:scroll-px-8 xl:px-[calc((100vw_-_72rem)/2_+_2rem)] xl:scroll-px-[calc((100vw_-_72rem)/2_+_2rem)]"
          aria-label="OOrbit screenshots"
        >
          {screenshots.map((s) => (
            <li key={s.src} className="w-[200px] shrink-0 snap-start sm:w-[230px]">
              <Image
                src={s.src}
                alt={s.alt}
                width={1320}
                height={2868}
                sizes="230px"
                className="h-auto w-full rounded-[24px] border border-line"
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
        <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Ships</h2>
        <p className="mt-4 max-w-measure text-[19px] text-haze">
          You start with the Shuttle. Stars unlock the other ten, from the Satellite at 250 to the No Space-Time
          at 50,000, and there’s a random mode if you can’t choose.
        </p>
        <ul className="mt-12 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-6">
          {ships.map((ship) => (
            <li key={ship.name} className="flex flex-col items-center text-center">
              <div className="flex h-24 items-end">
                <Image
                  src={ship.src}
                  alt=""
                  width={ship.w}
                  height={ship.h}
                  className="w-auto"
                  style={{ height: Math.round((96 * ship.h) / 240) }}
                />
              </div>
              <h3 className="mt-4 text-[17px] font-semibold">{ship.name}</h3>
              <p className="mt-0.5 text-[15px] tabular-nums text-haze">
                {ship.price ? (
                  <>
                    <span className="text-star" aria-hidden="true">
                      ★
                    </span>{' '}
                    {ship.price}
                    <span className="sr-only"> stars</span>
                  </>
                ) : (
                  'Free'
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,5fr),minmax(0,7fr)] md:gap-16">
          <div>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Details</h2>
            <p className="mt-4 max-w-[36ch] text-[17px] text-haze">
              Found a bug, or have an idea for the game?{' '}
              <a href={`mailto:${SITE.email}?subject=OOrbit`} className="link">
                Send me an email
              </a>
              .
            </p>
            <div className="mt-8">
              <AppStoreButton />
            </div>
          </div>
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {details.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[140px,1fr] sm:gap-6">
                  <dt className="text-[15px] text-dim">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] text-dim">
              Read the{' '}
              <Link href="/privacy" className="link">
                privacy policy
              </Link>{' '}
              and the{' '}
              <Link href="/terms" className="link">
                terms of service
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
