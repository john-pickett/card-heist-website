import Image from 'next/image';
import Link from 'next/link';

import { StoreButtons } from '@/components/StoreButtons';
import { NAV, PUBLISHER, SITE_NAME } from '@/lib/site';

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/icon-512.png"
        alt=""
        width={small ? 36 : 48}
        height={small ? 36 : 48}
        className="rounded-[22%] shadow-raised"
      />
      <span className={`title text-gold ${small ? 'text-lg' : 'text-2xl'}`}>{SITE_NAME}</span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-panel/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <Link href="/" aria-label={`${SITE_NAME} home`}>
          <Logo small />
        </Link>
        <ul className="ml-auto hidden items-center gap-6 text-sm font-extrabold tracking-wide text-white/75 uppercase sm:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-gold">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#download"
          className="ml-auto rounded-xl bg-green px-4 py-2 text-sm font-black tracking-wider text-white uppercase shadow-raised hover:bg-green-light sm:ml-0"
        >
          Play free
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-white/70">
            A strategy card game about pulling the perfect job. Free to play on iPhone and Android.
          </p>
          <StoreButtons location="footer" className="mt-6" />
        </div>
        <div>
          <h2 className="eyebrow text-sm text-gold">The Job</h2>
          <ul className="mt-4 space-y-2 font-bold text-white/80">
            <li><Link href="/#play" className="hover:text-gold">Crack a vault</Link></li>
            <li><Link href="/how-to-play" className="hover:text-gold">How to play</Link></li>
            <li><Link href="/how-to-play#tips" className="hover:text-gold">Tips from the crew</Link></li>
            <li><Link href="/crew" className="hover:text-gold">Meet the crew</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-sm text-gold">Help</h2>
          <ul className="mt-4 space-y-2 font-bold text-white/80">
            <li><Link href="/support" className="hover:text-gold">Support</Link></li>
            <li><Link href="/privacy" className="hover:text-gold">Privacy policy</Link></li>
            <li><Link href="/#faq" className="hover:text-gold">FAQ</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 pt-6 pb-24 text-center text-sm text-white/50 md:pb-6">
        © 2026 {PUBLISHER}. Nobody saw anything.
      </p>
    </footer>
  );
}
