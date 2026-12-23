import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What data the OOrbit app collects, why, and how to control it.',
  alternates: { canonical: '/privacy' },
}

const lastUpdated = 'December 23, 2026'
const contactEmail = SITE.email

const h2 = 'font-semibold text-2xl tracking-[-0.02em] text-ink mb-4'
const body = 'text-white/60 space-y-4'
const strong = 'text-white/80'

function Mail() {
  return (
    <a href={`mailto:${contactEmail}`} className="link">
      {contactEmail}
    </a>
  )
}

function Ext({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link break-all">
      {href}
    </a>
  )
}

export default function Privacy() {
  return (
    <>
      {/* Hero */}
      <section className="pt-10 md:pt-16 pb-12">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <h1 className="font-semibold text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-[-0.03em]">
              Privacy Policy
            </h1>
          </div>
          <p className="text-dim">Last updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-28">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="prose prose-invert prose-lg max-w-none">
            {/* Intro */}
            <div className="glass rounded-2xl p-8 mb-8">
              <p className="text-white/70 leading-relaxed m-0">
                This Privacy Policy explains what data the <strong>OOrbit</strong> app collects, why, and how you can
                control it.
              </p>
            </div>

            <div className="space-y-8">
              {/* 1 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>1. Who we are</h2>
                <div className={body}>
                  <p>
                    OOrbit is a mobile game developed by <strong className={strong}>Hyperboola</strong>. Contact:{' '}
                    <Mail />
                  </p>
                </div>
              </div>

              {/* 2 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>2. No account, no personal details</h2>
                <div className={body}>
                  <p>
                    OOrbit does not require an account and does not ask for your name, email or phone number. Your game
                    progress (stars, ships, missions, records, settings) is stored on your device. On iPhone, a copy is
                    also saved in your own iCloud account, if iCloud is on, so you can restore it after reinstalling the
                    game or changing phone. That copy is handled by Apple: we cannot see it. You can delete your
                    progress, including the iCloud copy, anytime from Settings → &ldquo;Erase All Data&rdquo; in the
                    game. Uninstalling the app removes the data on the device, but not the iCloud copy.
                  </p>
                </div>
              </div>

              {/* 3 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>3. Analytics (Google Firebase Analytics)</h2>
                <div className={body}>
                  <p>
                    We use Firebase Analytics to understand how the game is played and to improve it. It collects usage
                    events (for example: run results and score, revives, rewards claimed, ships unlocked, in-app
                    purchase views and purchases), an app instance identifier and basic device information (model, OS
                    version, country). Analytics data is not used for advertising.
                  </p>
                </div>
              </div>

              {/* 4 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>4. Advertising (Google AdMob)</h2>
                <div className={body}>
                  <p>
                    OOrbit is free and shows ads through Google AdMob. AdMob may collect device identifiers (such as the
                    advertising ID / IDFA) and usage data to show and measure ads. Users in the EEA, UK and Switzerland
                    are asked for consent through Google&apos;s consent form. On iOS, the advertising identifier is used
                    only if you allow tracking in the App Tracking Transparency prompt.
                  </p>
                </div>
              </div>

              {/* 5 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>5. Ad campaign measurement (Meta and TikTok)</h2>
                <div className={body}>
                  <p>
                    We use Meta&apos;s App Events SDK and the TikTok Events SDK to measure the effectiveness of our ads on
                    Facebook, Instagram and TikTok. They are activated only after your consent (tracking allowed on iOS
                    and, where required, consent given in the consent form).
                  </p>
                  <p>
                    When active, they send to Meta and TikTok: app installs and launches, completion of the first run,
                    new records, ships unlocked with in-game stars, and the purchase of &ldquo;Remove Ads&rdquo; (price
                    and currency), together with the advertising identifier and basic device information. The TikTok
                    SDK also measures whether you come back to the game in the days after installing it. Meta&apos;s
                    automatic collection of additional metadata is disabled.
                  </p>
                </div>
              </div>

              {/* 6 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>6. In-app purchases</h2>
                <div className={body}>
                  <p>
                    Purchases are processed by Apple (App Store) or Google (Google Play). We never receive your payment
                    details.
                  </p>
                </div>
              </div>

              {/* 7 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>7. Your choices</h2>
                <div className={body}>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong className={strong}>iOS:</strong> you can allow or deny tracking anytime in Settings →
                      Privacy &amp; Security → Tracking.
                    </li>
                    <li>
                      <strong className={strong}>Android:</strong> you can reset or delete your advertising ID in your
                      device settings.
                    </li>
                    <li>
                      Where a consent form is required (for example in the EEA, UK and Switzerland), you can change your
                      ad consent anytime in the game, from Settings → &ldquo;Privacy choices&rdquo;.
                    </li>
                    <li>
                      You can also withdraw consent, or ask us to delete data related to you, by writing to <Mail />.
                    </li>
                  </ul>
                </div>
              </div>

              {/* 8 */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>8. Third-party privacy policies</h2>
                <div className={body}>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      <strong className={strong}>Google (Firebase, AdMob):</strong>{' '}
                      <Ext href="https://policies.google.com/privacy" />
                    </li>
                    <li>
                      <strong className={strong}>Meta:</strong> <Ext href="https://www.facebook.com/privacy/policy" />
                    </li>
                    <li>
                      <strong className={strong}>TikTok:</strong> <Ext href="https://www.tiktok.com/legal/privacy-policy" />
                    </li>
                    <li>
                      <strong className={strong}>Apple:</strong> <Ext href="https://www.apple.com/legal/privacy/" />
                    </li>
                  </ul>
                </div>
              </div>

              {/* 9 – unchanged from the previous version */}
              <div className="border-b border-white/10 pb-8">
                <h2 className={h2}>9. Children&apos;s Privacy</h2>
                <div className={body}>
                  <p>We are committed to protecting children&apos;s privacy. Our applications:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Do not knowingly collect personal data from children under the age of 13</li>
                    <li>Do not contain content inappropriate for minors</li>
                    <li>Display ads that comply with children&apos;s advertising regulations (COPPA compliant)</li>
                    <li>Require Google Play / Apple ID account authentication for in-app purchases</li>
                  </ul>
                  <p>
                    <strong className={strong}>For parents:</strong> we recommend enabling parental controls on the
                    device and supervising in-app purchases. You can configure authentication for every purchase in your
                    Google Play / App Store settings.
                  </p>
                  <p>
                    If you are a parent and believe your child has provided us with personal information, please contact
                    us and we will promptly delete it.
                  </p>
                </div>
              </div>

              {/* 10 */}
              <div className="pb-8">
                <h2 className={h2}>10. Changes</h2>
                <div className={body}>
                  <p>We may update this policy; the latest version is always on this page.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
