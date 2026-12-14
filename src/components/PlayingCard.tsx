export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';

const SYMBOL: Record<Suit, string> = { spades: '♠', hearts: '♥', diamonds: '♦', clubs: '♣' };
const NAME: Record<Suit, string> = { spades: 'Spades', hearts: 'Hearts', diamonds: 'Diamonds', clubs: 'Clubs' };
const RANK_NAME: Record<string, string> = { A: 'Ace', J: 'Jack', Q: 'Queen', K: 'King' };

export const isRed = (s: Suit) => s === 'hearts' || s === 'diamonds';

export function cardName(rank: string, suit: Suit) {
  return `${RANK_NAME[rank] ?? rank} of ${NAME[suit]}`;
}

export function PlayingCard({
  rank,
  suit,
  size = 56,
  className = '',
  label = true,
}: {
  rank: string;
  suit: Suit;
  size?: number;
  className?: string;
  label?: boolean;
}) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label ? cardName(rank, suit) : undefined}
      aria-hidden={label ? undefined : true}
      className={`inline-flex shrink-0 flex-col items-center justify-center rounded-[14%] border border-black/15 bg-card leading-none font-black shadow-card ${
        isRed(suit) ? 'text-suit-red' : 'text-card-ink'
      } ${className}`}
      style={{ width: size, height: size * 1.4, fontSize: size * 0.38 }}
    >
      <span>{rank}</span>
      <span style={{ fontSize: size * 0.34 }}>{SYMBOL[suit]}</span>
    </span>
  );
}

export function CardBack({ size = 56, className = '' }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`card-back inline-block shrink-0 rounded-[14%] shadow-card ${className}`}
      style={{ width: size, height: size * 1.4 }}
    />
  );
}
