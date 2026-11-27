# hyperboola.com

Website of Hyperboola: OOrbit (one-tap space game for iPhone) and Aperidata (daily charts from ISTAT data).

Next.js 16 (App Router), TypeScript, Tailwind CSS 3. Deployed on Vercel from `main`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Pages

| Route | What |
|---|---|
| `/` | Home: playable mini OOrbit, game features, Aperidata, studio note |
| `/oorbit` | OOrbit: how to play, screenshots, ships, details (old `/products` redirects here) |
| `/aperidata` | How the Aperidata pipeline works (old `/data` redirects here) |
| `/about` | Michele: background, skills, CV |
| `/contact` | Email and links |
| `/privacy`, `/terms` | Legal |

## Where things are

- `src/lib/site.ts`: links, email, App Store ID. Edit here, not in the pages.
- `src/components/OrbitGame.tsx`: the playable canvas demo on the home page.
- `public/oorbit/`: planets, ships and wordmark cut from the real game screenshots.
- `public/og.png`: share image for links (1200×630).
- `src/fonts/`: Parkinsans, self-hosted (SIL Open Font License, see `OFL.txt`).
- Colours in `tailwind.config.js` come from the game: black space, lilac `#D0BCFF` (PLAY button), amber `#FFC107` (stars).
