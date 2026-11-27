import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Parkinsans (SIL Open Font License), self-hosted from src/fonts.
const parkinsans = localFont({
  src: [
    { path: '../fonts/parkinsans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/parkinsans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/parkinsans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/parkinsans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-parkinsans',
  display: 'swap',
})

const description =
  'Hyperboola makes OOrbit, a one-tap space game for iPhone, and Aperidata, daily charts from official ISTAT data.'

export const metadata: Metadata = {
  metadataBase: new URL('https://hyperboola.com'),
  title: {
    default: 'Hyperboola: OOrbit, a one-tap space game for iPhone',
    template: '%s | Hyperboola',
  },
  description,
  openGraph: {
    title: 'OOrbit, a one-tap space game for iPhone',
    description,
    type: 'website',
    url: 'https://hyperboola.com',
    siteName: 'Hyperboola',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'OOrbit: one tap, next planet' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OOrbit, a one-tap space game for iPhone',
    description,
    images: ['/og.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={parkinsans.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
