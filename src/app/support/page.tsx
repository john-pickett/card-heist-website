import type { Metadata } from 'next';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { ProsePage } from '@/components/Prose';
import { pageMeta, SITE_NAME, SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  `Support | ${SITE_NAME}`,
  `Get help with ${SITE_NAME}: your saved progress, a new phone, getting unstuck and contacting us.`,
  '/support',
);

const HELP = [
  {
    q: 'Where is my progress saved?',
    a: 'Your gold, crew and Notoriety are saved on your phone. There’s no account to sign in to.',
  },
  {
    q: 'Can I move my progress to a new phone?',
    a: 'Not yet. Progress lives on the device you play on, so deleting the app or switching phones starts a new game. Cloud saves are on our list.',
  },
  {
    q: 'I keep getting caught in the Escape.',
    a: 'Build four-card melds when you can, since they move you two steps. Discarding early, while the alert meter is low, is safer than late. Jinx keeps more of the loot when it goes wrong.',
  },
  {
    q: 'I keep busting vaults.',
    a: 'Stand on a near miss: 17 of 18 still pays. Save small cards for the 13 vault and face cards for 21.',
  },
];

export default function Support() {
  return (
    <ProsePage title="Support" crumb="Support" intro="Something not right with the job? We’re here to help.">
      <JsonLd data={breadcrumbs('Support', '/support')} />
      <div className="rounded-2xl border border-white/10 bg-panel p-6 shadow-card">
        <p className="text-xl font-black text-white">Email us</p>
        <p className="mt-1">
          <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} support`)}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p className="mt-2 text-base text-white/70">Tell us your phone model and what happened.</p>
      </div>

      <h2>Common questions</h2>
      {HELP.map((h) => (
        <section key={h.q}>
          <h3 className="mt-6 text-xl font-black text-white">{h.q}</h3>
          <p className="mt-1 text-white/75">{h.a}</p>
        </section>
      ))}
      <p className="pt-4">
        New to the game? Read <Link href="/how-to-play">how to play</Link>.
      </p>
    </ProsePage>
  );
}
