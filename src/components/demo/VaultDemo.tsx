'use client';

import { useState } from 'react';

import { CardBack, PlayingCard, type Suit } from '@/components/PlayingCard';
import { StoreButtons } from '@/components/StoreButtons';
import { track } from '@/lib/analytics';

// The game's Crack the Vaults rules (src/store/vaultStore.ts, src/utils/vaultRules.ts), without crew or perks:
// vaults pay their total × 10, double on an exact hit, nothing if busted.
const TARGETS = [13, 18, 21] as const;
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const;
const SUITS: Suit[] = ['spades', 'hearts', 'diamonds', 'clubs'];

type Card = { rank: (typeof RANKS)[number]; suit: Suit; id: string };
type Placed = Card & { value: number };
type Vault = { target: number; cards: Placed[]; stood: boolean };

const value = (rank: Card['rank']) => (rank === 'A' ? 11 : ['J', 'Q', 'K'].includes(rank) ? 10 : Number(rank));
const sum = (v: Vault) => v.cards.reduce((t, c) => t + c.value, 0);
const busted = (v: Vault) => sum(v) > v.target;
const exact = (v: Vault) => sum(v) === v.target;
const done = (v: Vault) => v.stood || busted(v) || exact(v);
const gold = (v: Vault) => (busted(v) ? 0 : sum(v) * 10 * (exact(v) ? 2 : 1));

function shuffled(): Card[] {
  const deck = SUITS.flatMap((suit) => RANKS.map((rank) => ({ rank, suit, id: `${rank}-${suit}` })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const fresh = () => TARGETS.map((target) => ({ target, cards: [], stood: false }));

export function VaultDemo() {
  const [deck, setDeck] = useState<Card[]>([]);
  const [vaults, setVaults] = useState<Vault[]>(fresh);
  const [card, setCard] = useState<Card | null>(null);
  const [ace, setAce] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const [games, setGames] = useState(0);

  const over = vaults.every(done) || (started && !card && deck.length === 0);
  const total = vaults.reduce((t, v) => t + gold(v), 0);
  const perfect = vaults.every(exact);

  function flip(from = deck) {
    if (!from.length) return;
    setCard(from[0]);
    setDeck(from.slice(1));
    if (!started) {
      setStarted(true);
      track('demo_started', { game: games + 1 });
    }
  }

  function place(i: number, v: number) {
    if (!card) return;
    const next = vaults.map((vault, j) => (j === i ? { ...vault, cards: [...vault.cards, { ...card, value: v }] } : vault));
    setVaults(next);
    setCard(null);
    setAce(null);
    if (next.every(done) || deck.length === 0) {
      const finalGold = next.reduce((t, x) => t + gold(x), 0);
      track('demo_finished', { gold: finalGold, exact: next.filter(exact).length, busts: next.filter(busted).length });
    } else {
      setTimeout(() => flip(deck), 350);
    }
  }

  function choose(i: number) {
    if (!card || done(vaults[i])) return;
    if (card.rank === 'A') setAce(i);
    else place(i, value(card.rank));
  }

  function stand(i: number) {
    const next = vaults.map((v, j) => (j === i ? { ...v, stood: true } : v));
    setVaults(next);
    if (next.every(done)) {
      if (card) setDeck([card, ...deck]);
      setCard(null);
      track('demo_finished', { gold: next.reduce((t, x) => t + gold(x), 0), exact: next.filter(exact).length, busts: next.filter(busted).length });
    }
  }

  function again() {
    setDeck([]);
    setVaults(fresh());
    setCard(null);
    setAce(null);
    setStarted(false);
    setGames((g) => g + 1);
  }

  return (
    <div className="relative select-none">
      <div className="flex items-center justify-between">
        <h3 className="title text-xl text-white">Vaults</h3>
        <span className="rounded-lg bg-green px-2.5 py-1 text-sm font-black tabular-nums" aria-live="polite">
          Gold: {total.toLocaleString()}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {vaults.map((v, i) => {
          const s = sum(v);
          const isExact = exact(v);
          const isBust = busted(v);
          const canTake = !!card && !done(v) && ace === null;
          return (
            <div
              key={v.target}
              className={`relative flex min-h-72 flex-col rounded-xl border-2 p-2 transition-colors sm:min-h-80 ${
                isExact
                  ? 'border-gold bg-[#4e5a2c]'
                  : isBust
                    ? 'border-red/70 bg-[#3a2420]'
                    : canTake
                      ? 'border-green-light/60 bg-panel'
                      : 'border-white/10 bg-panel'
              }`}
            >
              <button
                type="button"
                onClick={() => choose(i)}
                disabled={!canTake}
                aria-label={`Vault ${i + 1}: target ${v.target}, total ${s}${canTake ? '. Place the card here' : ''}`}
                className="absolute inset-0 z-10 rounded-xl enabled:cursor-pointer disabled:cursor-default"
              />
              <span className="w-fit rounded-md bg-white/15 px-1.5 text-xs font-black">{v.target}</span>
              <p className={`mt-1 text-2xl font-black tabular-nums ${isExact ? 'text-gold' : isBust ? 'text-red' : ''}`}>
                {s}
                {isExact && <span className="text-sm"> ×2</span>}
              </p>
              <ul className="mt-1 space-y-1">
                {v.cards.map((c) => (
                  <li
                    key={c.id}
                    className={`animate-deal rounded-md px-1.5 py-0.5 text-xs font-black ${isExact ? 'bg-[#fdf3c4]' : 'bg-white'} ${
                      c.suit === 'hearts' || c.suit === 'diamonds' ? 'text-suit-red' : 'text-card-ink'
                    }`}
                  >
                    {c.rank === 'A' ? `A(${c.value})` : c.rank} {{ spades: '♠', hearts: '♥', diamonds: '♦', clubs: '♣' }[c.suit]}
                  </li>
                ))}
              </ul>
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                {isExact && (
                  <>
                    <span className="eyebrow text-[11px] text-gold">Exact ×2</span>
                    <span className="text-3xl font-black text-gold tabular-nums">{gold(v)}</span>
                  </>
                )}
                {isBust && <span className="eyebrow text-sm text-red">Busted</span>}
                {v.stood && !isExact && !isBust && (
                  <>
                    <span className="eyebrow text-[11px] text-white/60">Stood</span>
                    <span className="text-2xl font-black tabular-nums">{gold(v)}</span>
                  </>
                )}
              </div>
              {!done(v) && started && (
                <button
                  type="button"
                  onClick={() => stand(i)}
                  className="relative z-20 rounded-lg border border-white/20 bg-white/10 py-1.5 text-xs font-black tracking-wider uppercase hover:bg-white/20"
                >
                  Stand
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <div className="flex h-[92px] items-center">
          {card ? (
            <PlayingCard key={card.id} rank={card.rank} suit={card.suit} size={64} className="animate-deal" />
          ) : (
            !over && <CardBack size={64} />
          )}
        </div>
        {ace !== null ? (
          <div className="flex items-center gap-2" role="group" aria-label="Count the ace as">
            <span className="text-sm font-bold text-white/80">Count the ace as</span>
            {[1, 11].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => place(ace, n)}
                className="rounded-lg bg-gold px-4 py-2 font-black text-card-ink hover:bg-gold-bright"
              >
                {n}
              </button>
            ))}
          </div>
        ) : over ? null : card ? (
          <p className="text-sm text-white/70 italic">Tap a vault to place the card</p>
        ) : (
          <>
            <p className="text-sm text-white/70 italic">{started ? 'Dealing…' : 'Tap FLIP CARD to draw'}</p>
            {!started && (
              <button
                type="button"
                onClick={() => flip(shuffled())}
                className="rounded-xl bg-green px-10 py-3 font-black tracking-wider uppercase shadow-raised hover:bg-green-light"
              >
                Flip card
              </button>
            )}
          </>
        )}
      </div>

      {over && (
        <div className="absolute inset-x-0 bottom-0 z-30 rounded-2xl border-2 border-gold bg-deep/95 p-5 text-center shadow-card backdrop-blur" role="status">
          <p className="title text-2xl text-gold">{perfect ? 'Perfect crack!' : total >= 700 ? 'Vaults open' : total > 0 ? 'Not bad' : 'Busted'}</p>
          <p className="mt-1 font-semibold text-white/85">
            {perfect
              ? 'Exact on all three vaults.'
              : `${vaults.filter(exact).length} of 3 vaults exact.`}{' '}
            You’re carrying <strong className="text-gold">{total.toLocaleString()} gold</strong>. Now get out with it.
          </p>
          <p className="mt-3 text-sm text-white/70">The escape, the crew and every heist are in the app.</p>
          <StoreButtons location="demo" className="mt-4 justify-center" />
          <button type="button" onClick={again} className="mt-4 text-sm font-black tracking-wider text-gold uppercase hover:underline">
            Crack another
          </button>
        </div>
      )}
    </div>
  );
}
