// Set NEXT_PUBLIC_SITE_URL once the domain is decided; canonical URLs, the sitemap and OG tags all read it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cardheist.com').replace(/\/$/, '');

export const SITE_NAME = 'Card Heist';
export const TAGLINE = 'Three card games. One perfect heist.';
export const DESCRIPTION =
  'Card Heist is a free strategy card game for iPhone and Android. Every job is three card games: crack the security codes, hit the vault numbers like blackjack, then lay melds to outrun the police. Hire a crew, earn Notoriety and keep the haul.';

export const PUBLISHER = 'Five AM Software';
export const SUPPORT_EMAIL = 'hello@fiveamsoftware.com';

// Store links change with listing names, so they come from the environment, with the live links as fallbacks.
const APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL || 'https://apps.apple.com/us/app/bank-heist-strategy-card-game/id6759626568';
const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL || 'https://play.google.com/store/apps/details?id=com.fiveamsoftware.cardheist';

export const APP_STORE_ID = APP_STORE_URL.match(/\/id(\d+)/)?.[1] ?? '';
export const PLAY_PACKAGE = new URL(PLAY_STORE_URL).searchParams.get('id') ?? '';

export const STORES = {
  apple: { label: 'App Store', url: APP_STORE_URL },
  google: { label: 'Google Play', url: PLAY_STORE_URL },
} as const;

export type Store = keyof typeof STORES;

export const NAV = [
  { href: '/#play', label: 'Play' },
  { href: '/how-to-play', label: 'How to Play' },
  { href: '/crew', label: 'The Crew' },
] as const;

// A page's own openGraph replaces the root one wholesale, so each page gets the shared image and site name back.
export function pageMeta(title: string, description: string, path: string) {
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${SITE_NAME}: ${TAGLINE}` }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website' as const, siteName: SITE_NAME, title, description, url: path, images },
    twitter: { card: 'summary_large_image' as const, title, description, images },
  };
}
