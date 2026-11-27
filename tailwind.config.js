/** @type {import('tailwindcss').Config} */

// Palette taken from OOrbit itself: the game's black space, the lilac of the
// PLAY button and the amber of the star counter.
const palette = {
  void: '#000000', // page background, same black as the game
  ink: '#F5F3FF', // headings and primary text
  haze: '#A8A3BD', // body text
  dim: '#7D7990', // captions, secondary details
  line: '#26242F', // hairlines and orbit rings
  lilac: '#D0BCFF', // primary action (OOrbit PLAY button)
  'lilac-ink': '#21183F', // text on lilac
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
          dark: '#0C0B10',
          gray: '#16151C',
          light: palette.line,
          muted: palette.dim,
        },
        accent: {
          cyan: palette.lilac,
          purple: palette.lilac,
          pink: palette.lilac,
          blue: palette.lilac,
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
