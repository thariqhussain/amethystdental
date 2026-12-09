# Amethyst Dental & Aesthetics, new website

React 19 + Vite + TypeScript + Tailwind CSS 4 + Motion. Same page order as the old WordPress site
(header, hero, about, doctor, clinic photo, services, contact + booking, stats, testimonials, call to action, footer),
rebuilt as a dynamic single-page app with components from [React Bits](https://github.com/DavidHDev/react-bits).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Where to edit things

| What | File |
| --- | --- |
| Phone, address, email, WhatsApp, social links, hero words, stats, doctor bio | `src/data/clinic.ts` |
| The 8 treatments (text, category, steps) | `src/data/services.ts` |
| Patient reviews | `src/data/reviews.ts` (currently clearly-marked samples) |
| Photos | `src/data/images.ts` |

## Booking form

Three steps (treatment, date, details) with validation. Without configuration it opens WhatsApp with the request filled in.
To send requests to a server or inbox instead, copy `.env.example` to `.env` and set `VITE_BOOKING_ENDPOINT`.

## Before launch

- Replace the sample reviews with real Google reviews.
- Confirm real stats (years, patients) if the client wants them.
- Add the Facebook / Instagram URLs and the Google reviews link in `src/data/clinic.ts`.
- Photos are still loaded from the old site. Run `npm run fetch-images`, then set `BASE = '/images/'` in `src/data/images.ts`.
- The old WordPress site contains hidden gambling spam (injected after the footer). Do not migrate that install.

## React Bits components used (`src/components/reactbits`)

BlurText, RotatingText, ShinyText, CountUp, SpotlightCard, Magnet, ScrollVelocity.
