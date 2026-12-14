# Card Heist website

Marketing site for Card Heist (Next.js 16 + Tailwind 4, all static). Its job is to send visitors to the App Store and Google Play.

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
| `NEXT_PUBLIC_POSTHOG_KEY` / `_HOST` | Analytics. Off when the key is empty |

Store URLs live in `src/lib/site.ts` (`STORES`); every store button reads them from there.

## Notes

- Colors come from the game's `src/theme.ts`; see `src/app/globals.css`.
- The demo (`src/components/demo/VaultDemo.tsx`) is Act 2, Crack the Vaults, with the game's rules and no crew or perks.
- Screenshots in `public/screens` were captured from the game's web build at 390×844 @3x by replaying a recorded heist (seed 29, expert bot).
- Analytics events: `store_click` (`store`, `location`), `demo_started`, `demo_finished` (`gold`, `exact`, `busts`).
