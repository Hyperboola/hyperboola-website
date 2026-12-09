/** @type {import('tailwindcss').Config} */

// Palette taken from OOrbit itself: the game's black space, the cyan of the
// PLAY button and the amber of the star counter.
const palette = {
  void: '#000000', // page background, same black as the game
  ink: '#F3F7FF', // headings and primary text
  haze: '#A3ABC2', // body text
  dim: '#787F96', // captions, secondary details
  line: '#1F2538', // hairlines and orbit rings
  orbit: '#6CD3FF', // primary action (OOrbit PLAY button, middle of its cyan-blue fade)
  'orbit-ink': '#0D0F26', // text on orbit, same navy as the PLAY label
  star: '#FFC107', // star counts
}

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ...palette,
        // Legacy names still used by the privacy and terms pages.
        neo: {
          black: palette.void,
          dark: '#0A0C16',
          gray: '#131728',
          light: palette.line,
          muted: palette.dim,
        },
        accent: {
          cyan: palette.orbit,
          purple: palette.orbit,
          pink: palette.orbit,
          blue: palette.orbit,
        },
      },
      fontFamily: {
        sans: ['var(--font-parkinsans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-parkinsans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-parkinsans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        measure: '62ch',
      },
    },
  },
  plugins: [],
}
