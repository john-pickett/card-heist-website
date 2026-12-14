import type { Metadata } from 'next';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { Phone } from '@/components/Phone';
import { PlayingCard, type Suit } from '@/components/PlayingCard';
import { StoreButtons } from '@/components/StoreButtons';
import { ACTS } from '@/lib/content';
import { pageMeta, SITE_NAME, SITE_URL } from '@/lib/site';

const TITLE = 'How to Play Card Heist: Rules & Strategy for All Three Acts';
const DESCRIPTION =
  'Learn how to play Card Heist: crack the security codes in Sneak In, hit 13, 18 and 21 exactly in Crack the Vaults, and lay sets and runs to outrun the police in the Escape. Rules, scoring and tips for a perfect heist.';

export const metadata: Metadata = pageMeta(TITLE, DESCRIPTION, '/how-to-play');

type Hand = [string, Suit][];

const RULES: { act: (typeof ACTS)[number]; id: string; rules: string[]; example: { cards: Hand; caption: string } }[] = [
  {
    act: ACTS[0],
    id: 'sneak-in',
    rules: [
      'You’re dealt ten cards and face four security locks: the Outer Door, the Silent Alarm, the Night Watchman and the Vault Door. Each shows a code number.',
      'Drag two or three cards onto a lock. When they add up exactly to its code, the lock is solved and the next one opens. Aces count 1, and face cards 10.',
      'You can move cards between locks or back to your hand at any time. The two-minute clock starts with your first card and stops when the Vault Door opens.',
      'Every lock you open banks gold, and a fast break-in pays a time bonus on top.',
    ],
    example: { cards: [['6', 'hearts'], ['2', 'spades']], caption: 'Outer Door 8: a 6 and a 2' },
  },
  {
    act: ACTS[1],
    id: 'crack-the-vaults',
    rules: [
      'Three vaults with targets of 13, 18 and 21. Tap FLIP CARD and put each card into the vault of your choice. Face cards count 10, and you choose whether an ace is 1 or 11.',
      'A vault pays its total × 10 in gold. Land on the target exactly and it pays double, and the vault locks itself.',
      'Go over the target and the vault is busted: it pays nothing. Tap STAND to lock a vault in before that happens.',
      'Hit all three vaults exactly for a Perfect Crack.',
    ],
    example: { cards: [['8', 'spades'], ['Q', 'hearts']], caption: 'Vault 18: exact, so 360 gold' },
  },
  {
    act: ACTS[2],
    id: 'escape',
    rules: [
      'Your gold from the first two acts is the haul. Now get it out. Your token starts partway down the escape route with the police behind you.',
      'Each turn, lay a meld to move one step toward the exit: a set (three or four of the same rank) or a run (three or four ranks in a row, any suit, aces low). A four-card meld moves you two steps.',
      'Nothing to lay? Discard any cards to draw new ones, but you stay put and the police still move.',
      'The alert meter climbs every turn, and the police close in when it fills. Reach the exit to keep the whole haul. Get caught and you keep only part of it.',
    ],
    example: { cards: [['9', 'diamonds'], ['10', 'spades'], ['J', 'hearts']], caption: 'A run: 9, 10, Jack' },
  },
];

const TIPS = [
  { title: 'Plan the big locks first', body: 'In Sneak In, look at the Vault Door’s number before you spend your high cards on the Outer Door. The last lock is where hands run dry.' },
  { title: 'Feed 21 your face cards', body: 'Two tens make 20 and leave a vault one ace from exact. Keep the small cards for 13, where they fit.' },
  { title: 'Stand on the near misses', body: 'A vault at 17 of 18 still pays 170. Pushing it costs everything if the next card is a face.' },
  { title: 'Count what’s gone', body: 'There are sixteen tens in the deck. Once a few are out, the odds of an exact hit shift your way.' },
  { title: 'Build four-card melds', body: 'In the Escape, a four-card set or run moves you two steps. Early turns are safer, so it can pay to discard once and build one.' },
  { title: 'Hire for your weak act', body: 'Busting vaults? Deadlock Danny widens the perfect-crack margin. Getting caught? Jinx keeps more of the loot.' },
];

export default function HowToPlay() {
  return (
    <div className="pb-20">
      <JsonLd data={breadcrumbs('How to Play', '/how-to-play')} />
      <JsonLd
        data={{
              '@context': 'https://schema.org',
              '@type': 'HowTo',
              name: `How to play ${SITE_NAME}`,
              description: DESCRIPTION,
              image: `${SITE_URL}/screens/vaults.png`,
              totalTime: 'PT5M',
              step: RULES.map((r, i) => ({
                '@type': 'HowToStep',
                position: i + 1,
                name: `Act ${r.act.n}: ${r.act.name}`,
                text: r.rules.join(' '),
                url: `${SITE_URL}/how-to-play#${r.id}`,
                image: `${SITE_URL}${r.act.screen}`,
              })),
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm font-bold text-white/60">
          <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden>/</span> How to Play
        </nav>
        <h1 className="title mt-6 max-w-3xl text-4xl text-gold sm:text-5xl">How to play Card Heist</h1>
        <p className="mt-4 max-w-2xl text-xl font-semibold text-white/80">
          Every heist is three short card games played back to back. The gold you take in the first two is the haul you
          try to escape with in the third. A whole job takes about five minutes.
        </p>
        <nav aria-label="Acts" className="mt-8 flex flex-wrap gap-3">
          {RULES.map((r) => (
            <a key={r.id} href={`#${r.id}`} className="rounded-xl border border-white/15 bg-panel px-4 py-2 font-black hover:border-gold">
              Act {r.act.n}: {r.act.name}
            </a>
          ))}
          <a href="#tips" className="rounded-xl border border-white/15 bg-panel px-4 py-2 font-black hover:border-gold">
            Tips
          </a>
        </nav>
      </div>

      {RULES.map((r, i) => (
        <section key={r.id} id={r.id} className={`scroll-mt-16 py-16 ${i % 2 ? '' : 'bg-panel'} ${i ? '' : 'mt-12'}`}>
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1fr_280px]">
            <div>
              <p className="eyebrow text-sm text-gold">Act {r.act.n}</p>
              <h2 className="title mt-2 text-3xl sm:text-4xl">{r.act.name}</h2>
              <ol className="mt-6 space-y-4">
                {r.rules.map((rule, j) => (
                  <li key={j} className="flex gap-4 text-lg font-medium text-white/85">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-green font-black">{j + 1}</span>
                    <p>{rule}</p>
                  </li>
                ))}
              </ol>
              <figure className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-deep px-5 py-4">
                <span className="flex gap-1.5">
                  {r.example.cards.map(([rank, suit]) => (
                    <PlayingCard key={rank + suit} rank={rank} suit={suit} size={40} />
                  ))}
                </span>
                <figcaption className="font-black text-gold">{r.example.caption}</figcaption>
              </figure>
            </div>
            <div className="mx-auto w-60 md:w-full">
              <Phone src={r.act.screen} alt={r.act.alt} sizes="280px" />
            </div>
          </div>
        </section>
      ))}

      <section id="tips" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-20">
        <p className="eyebrow text-sm text-gold">From the crew</p>
        <h2 className="title mt-2 text-3xl sm:text-4xl">Tips for a perfect heist</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TIPS.map((t) => (
            <article key={t.title} className="rounded-2xl border border-white/10 bg-panel p-6 shadow-card">
              <h3 className="text-xl font-black text-gold">{t.title}</h3>
              <p className="mt-2 font-medium text-white/80">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-4xl px-4">
        <div className="rounded-[2rem] border-2 border-gold bg-deep px-6 py-12 text-center shadow-card">
          <h2 className="title text-3xl text-gold sm:text-4xl">Ready for the real job?</h2>
          <p className="mx-auto mt-4 max-w-md text-lg font-semibold text-white/85">
            Card Heist is free on iPhone and Android. Or <Link href="/#play" className="text-gold underline underline-offset-4">crack a vault here first</Link>.
          </p>
          <StoreButtons location="how-to-play" className="mt-8 justify-center" />
        </div>
      </section>
    </div>
  );
}
