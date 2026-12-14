// Copy follows the game repo (~/code/games/card-heist): crew from src/data/crew.ts, locations from
// src/data/locations.ts, rules from the act help modals.

export const ACTS = [
  {
    n: 1,
    name: 'Sneak In',
    verb: 'Crack the codes',
    screen: '/screens/sneak-in.png',
    alt: 'Card Heist Act 1, Sneak In: cards placed on the Outer Door, Silent Alarm, Night Watchman and Vault Door codes',
    body: 'Four security locks, four target numbers. Drag two or three cards onto each lock so they add up exactly. Each solved lock opens the next, and the clock is running.',
    tip: 'Fast break-ins pay a time bonus.',
  },
  {
    n: 2,
    name: 'Crack the Vaults',
    verb: 'Hit the numbers',
    screen: '/screens/vaults.png',
    alt: 'Card Heist Act 2, Crack the Vaults: two vaults hit exactly for double gold and an 8 of clubs to place',
    body: 'Three vaults: 13, 18 and 21. Flip one card at a time and choose its vault. Land a vault exactly for double gold, stand when it’s close, and don’t go over.',
    tip: 'Hit all three for a Perfect Crack.',
  },
  {
    n: 3,
    name: 'Escape',
    verb: 'Outrun the police',
    screen: '/screens/escape.png',
    alt: 'Card Heist Act 3, Escape: four kings selected to lay a meld and race toward the exit ahead of the police',
    body: 'Lay sets and runs to race toward the exit while the police close in. A four-card meld moves you two steps. Get caught and you keep only part of the haul.',
    tip: 'Every turn, the alert meter climbs.',
  },
] as const;

export type CrewMember = {
  id: string;
  name: string;
  nickname: string;
  image: string;
  quote: string;
  bio: string;
  skill: string;
  location?: string;
};

export const CREW: CrewMember[] = [
  {
    id: 'knuckles',
    name: 'Knuckles Moran',
    nickname: 'Knuckles',
    image: '/crew/knuckles.jpg',
    quote: 'Inside information is the best kind.',
    bio: 'An old-school enforcer who spent twenty years as a vault door installer before switching sides. Nobody reads a lock like a man who built them.',
    skill: 'Helps you spot the security combinations.',
  },
  {
    id: 'tico',
    name: 'Two-Tap Tico',
    nickname: 'Tico',
    image: '/crew/tico.jpg',
    quote: 'In and out before they know what hit them.',
    bio: 'A former courier for a Lisbon crime syndicate. Nobody knows her real name. Nobody’s asked twice.',
    skill: 'Raises the time bonus for a fast break-in.',
  },
  {
    id: 'bishop',
    name: 'The Bishop',
    nickname: 'Bishop',
    image: '/crew/bishop.jpg',
    quote: 'Every move counts. Make the big one matter.',
    bio: 'Rumored to be a disgraced chess grandmaster turned safecracker. Three unsolved jobs in Vienna share one signature: a single bishop left on the empty vault floor.',
    skill: 'Your biggest perfect vault pays six times.',
  },
  {
    id: 'deadlock',
    name: 'Deadlock Danny',
    nickname: 'Deadlock',
    image: '/crew/danny.jpg',
    quote: 'He doesn’t beat the lock. He convinces it.',
    bio: 'Danny failed out of an engineering PhD after his thesis on vault exploits went missing. He found a more direct way to put his research to use.',
    skill: 'A wider margin for a perfect crack, and perfect cracks pay triple.',
  },
  {
    id: 'fingers',
    name: 'Fingers McGee',
    nickname: 'Fingers',
    image: '/crew/fingers.jpg',
    quote: 'Luck isn’t random if you know how to find it.',
    bio: 'Banned for life from at least three casinos. Two charges that never stuck. Fingers doesn’t explain it. He just grins.',
    skill: 'Extremely lucky. Extremely.',
  },
  {
    id: 'jinx',
    name: 'Jinx',
    nickname: 'Jinx',
    image: '/crew/jinx.jpg',
    quote: 'Getting caught was always part of the plan.',
    bio: 'Arrested eleven times across six countries and convicted exactly zero. The best escape artist alive, or just unnaturally comfortable in handcuffs.',
    skill: 'Walk away with more of the loot when you’re caught.',
  },
  {
    id: 'magpie',
    name: 'Ines “Magpie” Varga',
    nickname: 'Magpie',
    image: '/crew/ines.jpg',
    quote: 'She never forgets a stone.',
    bio: 'A decade appraising estate jewelry before she started appraising the estates. One glance at a tray and she knows where every piece sits.',
    skill: 'A three-second look at every card before the Showroom clock starts.',
    location: 'Ashgrove Fine Jewelers',
  },
  {
    id: 'morrow',
    name: 'Fence Morrow',
    nickname: 'Morrow',
    image: '/crew/morrow.jpg',
    quote: 'Matched sets move faster.',
    bio: 'Has moved stolen jewelry through four countries without touching a stone himself. Always has a buyer waiting.',
    skill: 'At the Jewel Cases, a pair or better pays 1.5×.',
    location: 'Ashgrove Fine Jewelers',
  },
  {
    id: 'spider',
    name: 'Spider Okafor',
    nickname: 'Spider',
    image: '/crew/spider.jpg',
    quote: 'Every ledge is a shortcut.',
    bio: 'A former stunt rigger who found the rooftops paid better than the movies. He sees routes no patrol car can follow.',
    skill: 'On the Rooftop Run, a matching rank covers two steps.',
    location: 'Ashgrove Fine Jewelers',
  },
];

export const LOCATIONS = [
  { name: 'The Bank', level: 1, stars: 1, felt: 'var(--color-felt)', open: true, tagline: 'Where every crew starts. Tellers, time locks and a two-car response.', games: 'Sneak In · Crack the Vaults · Escape' },
  { name: 'Ashgrove Fine Jewelers', level: 5, stars: 2, felt: 'var(--color-jewelry)', open: true, tagline: 'Glass cases, a back-room safe and a fence who answers to the wrong people.', games: 'Showroom · Jewel Cases · Rooftop Run' },
  { name: 'The Golden Meridian', level: 12, stars: 3, felt: 'var(--color-casino)', open: false, tagline: 'A casino with a thousand cameras and a cage full of markers.', games: 'Three new games' },
  { name: 'The Halloway Museum', level: 18, stars: 4, felt: 'var(--color-museum)', open: false, tagline: 'Laser grids, old masters and a painting that hides a door.', games: 'Three new games' },
  { name: 'The Mint', level: 25, stars: 5, felt: 'var(--color-mint-felt)', open: false, tagline: 'Where the Obols are struck. Every job is different.', games: 'Any game, any act' },
] as const;

export const FAQ = [
  {
    q: 'Is Card Heist free?',
    a: 'Yes. Card Heist is free to download and play on iPhone and Android, with no ads.',
  },
  {
    q: 'How do you play Card Heist?',
    a: 'Every heist is three short card games. In Act 1 you place cards on security locks so each adds up to its code. In Act 2 you flip cards into three vaults, trying to hit 13, 18 and 21 exactly without going over. In Act 3 you lay sets and runs to reach the exit before the police catch you. Your gold from the first two acts is the haul you’re trying to escape with.',
  },
  {
    q: 'Is Card Heist like blackjack, rummy or solitaire?',
    a: 'A bit of all three. Cracking the vaults plays like blackjack: get close to the number without busting. The escape is built on rummy melds. And like solitaire, it’s you against the deck, with every choice yours to make. Strung together, they become a heist where a good first act sets up a richer third.',
  },
  {
    q: 'What does the crew do?',
    a: 'Crew members are specialists you hire with the gold you steal. Each has one skill that changes the odds: Bishop makes your best perfect vault pay six times, Jinx saves loot when you’re caught, and Knuckles helps you read the locks.',
  },
  {
    q: 'What is Notoriety?',
    a: 'Every heist earns Notoriety. As it climbs you open the Hideout, perks from the Notary, crew hiring and new, richer targets like Ashgrove Fine Jewelers, each with three card games of its own.',
  },
  {
    q: 'Can I play Card Heist offline?',
    a: 'Yes. The whole game plays without an internet connection, and your progress is saved on your phone.',
  },
] as const;
