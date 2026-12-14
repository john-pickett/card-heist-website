import Link from 'next/link';

import { CardBack, PlayingCard } from '@/components/PlayingCard';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="flex justify-center gap-3">
        <PlayingCard rank="K" suit="hearts" size={64} label={false} className="-rotate-12" />
        <CardBack size={64} className="rotate-12" />
      </div>
      <h1 className="title mt-8 text-5xl text-gold">Busted.</h1>
      <p className="mt-4 text-xl font-semibold text-white/80">That page went over the number.</p>
      <Link href="/" className="mt-8 inline-block rounded-xl bg-green px-6 py-3 font-black tracking-wider uppercase shadow-raised hover:bg-green-light">
        Back to the hideout
      </Link>
    </section>
  );
}
