# Card Heist website

Marketing site for Card Heist (Next.js 16 + Tailwind 4). Every page is static; `/api/e` passes analytics events on to fiveam-api. Its job is to send visitors to the App Store and Google Play.

```sh
npm run dev     # http://localhost:3000
npm run build
```

## Environment

Copy `.env.example` to `.env.local` (or set these in Vercel). Every one has a fallback, so the site builds without any.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_APP_STORE_URL` | App Store listing. The Smart App Banner's app id is read from its `id…` part |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Google Play listing. The package is read from its `id=` parameter |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for canonicals, the sitemap and OG tags (default `https://cardheist.com`) |
| `FIVEAM_EVENTS_KEY` | Analytics. Card Heist's `events_key` from the `apps` table in fiveam-api's database. Off when empty |
| `VISITOR_HASH_SECRET` | Any long random string (`openssl rand -hex 32`), used to count daily visitors without cookies |

Set the last two for Vercel's Production environment only, so previews and local runs send nothing.

Store URLs live in `src/lib/site.ts` (`STORES`); every store button reads them from there.

## Notes

- Colors come from the game's `src/theme.ts`; see `src/app/globals.css`.
- The demo (`src/components/demo/VaultDemo.tsx`) is Act 2, Crack the Vaults, with the game's rules and no crew or perks.
- Screenshots in `public/screens` were captured from the game's web build at 390×844 @3x by replaying a recorded heist (seed 29, expert bot).
- Analytics events: `store_click` (`store`, `location`), `demo_started`, `demo_finished` (`gold`, `exact`, `busts`), `pageview` (with the referrer and UTM tags on the first page of a visit).
