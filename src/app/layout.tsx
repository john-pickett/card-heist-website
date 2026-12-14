import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import { Footer, Header } from '@/components/Chrome';
import { StickyCta } from '@/components/StickyCta';
import { APP_STORE_ID, DESCRIPTION, PLAY_PACKAGE, SITE_NAME, SITE_URL, STORES, TAGLINE } from '@/lib/site';

import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Strategy Card Game for iPhone & Android`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'Card Heist',
    'heist game',
    'bank heist game',
    'strategy card game',
    'card game app',
    'blackjack strategy game',
    'rummy card game',
    'solitaire style card game',
    'free card game',
    'offline card game',
    'iPhone card game',
    'Android card game',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME}: ${TAGLINE}`,
    description: DESCRIPTION,
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME}: ${TAGLINE}`,
    description: DESCRIPTION,
  },
  itunes: { appId: APP_STORE_ID },
  appLinks: {
    ios: { url: STORES.apple.url, app_store_id: APP_STORE_ID },
    android: { package: PLAY_PACKAGE, url: STORES.google.url },
  },
  category: 'games',
};

export const viewport: Viewport = {
  themeColor: '#1b4332',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:text-black">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
