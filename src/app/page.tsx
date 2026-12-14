import Image from 'next/image';
import Link from 'next/link';

import { VaultDemo } from '@/components/demo/VaultDemo';
import { JsonLd } from '@/components/JsonLd';
import { Phone } from '@/components/Phone';
import { CardBack, PlayingCard } from '@/components/PlayingCard';
import { StoreButtons } from '@/components/StoreButtons';
import { ACTS, CREW, FAQ, LOCATIONS } from '@/lib/content';
import { DESCRIPTION, PUBLISHER, SITE_NAME, SITE_URL, STORES } from '@/lib/site';

const SCREENS = [
  { src: '/screens/home.png', alt: 'Card Heist home screen with the Notoriety ladder and the three acts of the bank job', caption: 'Plan the job' },
  { src: '/screens/sneak-in.png', alt: ACTS[0].alt, caption: 'Crack the security codes' },
  { src: '/screens/perfect-crack.png', alt: 'Card Heist Perfect Crack: exact hits on all three vaults', caption: 'Hit every vault exactly' },
  { src: '/screens/escape.png', alt: ACTS[2].alt, caption: 'Lay melds to outrun the police' },
  { src: '/screens/escaped.png', alt: 'Card Heist Escaped! screen: a 1,540 gold heist payout with Notoriety earned', caption: 'Keep the haul' },
];

const FEATURES = [
  { title: 'Three games per heist', body: 'Every job strings three card games together, and what you take in the first two is what you’re running with in the third.', cards: [['7', 'hearts'], ['7', 'spades']] },
  { title: 'Hire a crew', body: 'Safecrackers, drivers and a man with suspicious luck. Each one bends the rules of one game in your favor.', cards: [['K', 'clubs'], ['Q', 'hearts']] },
  { title: 'Bigger targets', body: 'Earn Notoriety to unlock new locations with new card games, steeper fees and richer hauls.', cards: [['A', 'diamonds'], ['10', 'diamonds']] },
  { title: 'Quick jobs, real choices', body: 'A heist takes a few minutes. Every flip is a decision: take the safe number, or push for double.', cards: [['8', 'clubs'], ['5', 'spades']] },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': ['MobileApplication', 'VideoGame'],
              '@id': `${SITE_URL}/#app`,
              name: SITE_NAME,
              description: DESCRIPTION,
              url: SITE_URL,
              image: `${SITE_URL}/icon-512.png`,
              screenshot: SCREENS.map((s) => `${SITE_URL}${s.src}`),
              applicationCategory: 'GameApplication',
              applicationSubCategory: 'Card',
              genre: ['Card', 'Strategy', 'Puzzle'],
              gamePlatform: ['iOS', 'Android'],
              operatingSystem: 'iOS, Android',
              playMode: 'SinglePlayer',
              numberOfPlayers: { '@type': 'QuantitativeValue', value: 1 },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              installUrl: [STORES.apple.url, STORES.google.url],
              publisher: { '@type': 'Organization', name: PUBLISHER },
              sameAs: [STORES.apple.url, STORES.google.url],
            },
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: SITE_URL,
              publisher: { '@type': 'Organization', name: PUBLISHER },
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQ.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ],
        }}
      />

      {/* Hero */}
      <section className="felt relative overflow-hidden">
        <div className="suits absolute inset-0" aria-hidden />
        <FloatingCards />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow text-sm text-green-pastel">Strategy card game · iPhone &amp; Android</p>
            <h1 className="title mt-3 text-4xl leading-[0.95] text-gold sm:text-5xl lg:text-6xl">
              <span className="block">Three card games.</span> <span className="block text-white">One perfect heist.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold text-white/85 sm:text-xl">
              Crack the codes, hit the vault numbers like blackjack, then lay melds to outrun the police. Card Heist is
              free to play, with no ads.
            </p>
            <StoreButtons location="hero" className="mt-8" />
            <Link
              href="#play"
              className="mt-6 inline-flex items-center gap-2 font-black text-green-pastel underline-offset-4 hover:underline"
            >
              Or crack a vault right here
              <span aria-hidden>↓</span>
            </Link>
          </div>
          <div className="relative mx-auto w-64 sm:w-72">
            <div className="absolute -inset-10 -z-10 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <Phone
              src="/screens/vaults.png"
              alt="Card Heist on iPhone: cracking the vaults, two hit exactly for double gold"
              preload
              className="-rotate-3"
            />
          </div>
        </div>
      </section>

      {/* The three acts */}
      <section className="bg-panel py-20" aria-labelledby="acts-title">
        <div className="mx-auto max-w-6xl px-4">
          <p className="eyebrow text-center text-sm text-gold">How a heist works</p>
          <h2 id="acts-title" className="title mt-3 text-center text-3xl sm:text-5xl">
            In. Crack. Out.
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {ACTS.map((a) => (
              <li key={a.n} className="flex flex-col rounded-2xl border border-white/10 bg-deep p-6 shadow-card">
                <p className="eyebrow text-sm text-gold">
                  Act {a.n} — {a.name}
                </p>
                <h3 className="mt-2 text-2xl font-black">{a.verb}</h3>
                <p className="mt-2 font-medium text-white/80">{a.body}</p>
                <p className="mt-3 text-sm font-bold text-green-pastel">{a.tip}</p>
                <div className="mx-auto mt-6 w-44">
                  <Phone src={a.screen} alt={a.alt} sizes="176px" className="rounded-[1.8rem] border-[6px]" />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center">
            <Link href="/how-to-play" className="font-black text-gold underline-offset-4 hover:underline">
              Read the full rules and strategy →
            </Link>
          </p>
        </div>
      </section>

      {/* Demo */}
      <section id="play" className="felt scroll-mt-16 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1fr_440px]">
          <div>
            <p className="eyebrow text-sm text-green-pastel">Free demo · No download</p>
            <h2 className="title mt-3 text-3xl text-gold sm:text-5xl">Crack the vaults</h2>
            <p className="mt-4 max-w-lg text-lg font-semibold text-white/85">
              This is Act 2 of the bank job, played by the same rules as the app. Three vaults, one deck, no do-overs.
            </p>
            <ul className="mt-8 grid max-w-lg gap-5">
              {[
                ['Flip a card', 'Each card goes into one of three vaults: 13, 18 and 21. Faces count 10, aces 1 or 11.'],
                ['Hit it exactly', 'A vault that lands on its number pays double. Go over and it’s busted: nothing.'],
                ['Know when to stand', 'Close enough? Stand to lock a vault in. It pays its total × 10 gold.'],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <PlayingCard rank={['A', '2', '3'][i]} suit={(['spades', 'hearts', 'diamonds'] as const)[i]} size={34} label={false} className="mt-1" />
                  <div>
                    <h3 className="text-xl font-black">{t}</h3>
                    <p className="font-medium text-white/80">{b}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="-mx-1 rounded-[2.2rem] border-[6px] border-black bg-[#25573f] p-3 shadow-[0_24px_48px_rgb(0_0_0/0.45)] sm:mx-0 sm:rounded-[2.5rem] sm:border-[10px] sm:p-5">
            <VaultDemo />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow text-center text-sm text-gold">Why you’ll keep pulling jobs</p>
        <h2 className="title mt-3 text-center text-3xl sm:text-5xl">More than a card game</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <article key={f.title} className="rounded-2xl border border-white/10 bg-panel p-6 shadow-card">
              <div className="flex">
                {f.cards.map(([rank, suit], i) => (
                  <PlayingCard key={i} rank={rank} suit={suit} size={36} label={false} className={i ? '-ml-2 rotate-6' : '-rotate-6'} />
                ))}
              </div>
              <h3 className="mt-5 text-xl font-black">{f.title}</h3>
              <p className="mt-2 font-medium text-white/75">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Screenshots */}
      <section className="bg-deep py-20" aria-labelledby="screens-title">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="screens-title" className="title text-3xl text-gold sm:text-5xl">
            Case the joint
          </h2>
          <p className="mt-3 max-w-xl text-lg font-semibold text-white/75">A whole heist, from the plan to the payout.</p>
        </div>
        <ul className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6">
          {SCREENS.map((s) => (
            <li key={s.src} className="w-56 shrink-0 snap-center sm:w-60">
              <figure>
                <Phone src={s.src} alt={s.alt} sizes="240px" />
                <figcaption className="mt-3 text-center font-black">{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Crew */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="eyebrow text-sm text-gold">The crew</p>
          <h2 className="title mt-3 text-3xl sm:text-5xl">Nobody pulls a job alone</h2>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-white/80">
            Spend your take on specialists. Every one of them has a skill, a record and a reason not to talk about it.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CREW.filter((c) => !c.location).map((c) => (
              <li key={c.id} className="overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-card">
                <Image src={c.image} alt={`${c.name}, Card Heist crew member`} width={480} height={480} sizes="(min-width: 1024px) 180px, 45vw" className="aspect-square w-full" />
                <div className="p-3">
                  <h3 className="font-black text-gold">{c.nickname}</h3>
                  <p className="mt-1 text-sm font-medium text-white/75">{c.skill}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/crew" className="mt-10 inline-block font-black text-gold underline-offset-4 hover:underline">
            Read the crew’s files →
          </Link>
        </div>
      </section>

      {/* Locations */}
      <section className="bg-panel py-20" aria-labelledby="jobs-title">
        <div className="mx-auto max-w-6xl px-4">
          <p className="eyebrow text-sm text-gold">The job board</p>
          <h2 id="jobs-title" className="title mt-3 text-3xl sm:text-5xl">Start at the bank. Work your way up.</h2>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-white/80">
            Every heist earns Notoriety. Climb the ladder to open richer targets, each with three card games of its own.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-5">
            {LOCATIONS.map((l) => (
              <li key={l.name} className="flex flex-col rounded-2xl border border-white/10 p-5 shadow-card" style={{ background: l.felt }}>
                <p className="text-sm font-black tracking-widest text-gold" aria-label={`Risk ${l.stars} of 5`}>
                  {'★'.repeat(l.stars)}
                  <span className="text-white/25">{'★'.repeat(5 - l.stars)}</span>
                </p>
                <h3 className="mt-2 text-lg leading-tight font-black">{l.name}</h3>
                <p className="mt-2 flex-1 text-sm font-medium text-white/75">{l.tagline}</p>
                <p className="mt-4 text-xs font-black tracking-wider text-white/60 uppercase">
                  {l.open ? `Notoriety ${l.level}` : 'Coming soon'}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-20">
        <h2 className="title text-center text-3xl text-gold sm:text-5xl">Questions before the job</h2>
        <div className="mt-10 grid gap-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white/10 bg-panel p-5 shadow-card open:pb-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black">
                {f.q}
                <span className="text-2xl text-gold transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 font-medium text-white/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-16 px-4 pb-24">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border-2 border-gold bg-deep text-center shadow-card">
          <div className="suits absolute inset-0" aria-hidden />
          <div className="relative px-6 pt-12 pb-12">
            <Image src="/icon-512.png" alt="Card Heist app icon" width={112} height={112} className="mx-auto rounded-[22%] shadow-card" />
            <h2 className="title mt-6 text-4xl text-gold sm:text-6xl">Card Heist</h2>
            <p className="eyebrow mt-2 text-sm text-green-pastel">Free to play · No ads</p>
            <p className="mx-auto mt-6 max-w-md text-lg font-semibold text-white/85">
              The crew is waiting and the vault won’t crack itself. Download free and pull your first job tonight.
            </p>
            <StoreButtons location="download" className="mt-8 justify-center" />
          </div>
        </div>
      </section>
    </>
  );
}

function FloatingCards() {
  const cards = [
    { rank: 'A', suit: 'spades', size: 58, className: 'left-[3%] top-[14%] hidden sm:block', tilt: '-14deg', delay: '0s' },
    { rank: 'K', suit: 'hearts', size: 44, className: 'left-[46%] top-[6%] hidden md:block', tilt: '12deg', delay: '1.4s' },
    { rank: '7', suit: 'diamonds', size: 50, className: 'right-[5%] bottom-[10%]', tilt: '9deg', delay: '0.7s' },
  ] as const;
  return (
    <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden>
      {cards.map((c, i) => (
        <span key={i} className={`absolute animate-float ${c.className}`} style={{ '--tilt': c.tilt, animationDelay: c.delay } as React.CSSProperties}>
          <PlayingCard rank={c.rank} suit={c.suit} size={c.size} label={false} />
        </span>
      ))}
      <span className="absolute bottom-[16%] left-[44%] hidden animate-float md:block" style={{ '--tilt': '-8deg', animationDelay: '2s' } as React.CSSProperties}>
        <CardBack size={40} />
      </span>
    </div>
  );
}
