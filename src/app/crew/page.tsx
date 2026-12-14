import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { StoreButtons } from '@/components/StoreButtons';
import { CREW, type CrewMember } from '@/lib/content';
import { pageMeta, SITE_NAME } from '@/lib/site';

const TITLE = 'The Crew of Card Heist: Every Specialist and Their Skill';
const DESCRIPTION =
  'Meet the Card Heist crew: Knuckles, Two-Tap Tico, The Bishop, Deadlock Danny, Fingers McGee, Jinx and the Ashgrove specialists. Their stories, their records and the skill each one brings to a heist.';

export const metadata: Metadata = pageMeta(TITLE, DESCRIPTION, '/crew');

function Dossier({ c }: { c: CrewMember }) {
  return (
    <article id={c.id} className="flex scroll-mt-20 flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-card sm:flex-row">
      <Image
        src={c.image}
        alt={`${c.name}, ${SITE_NAME} crew member`}
        width={480}
        height={480}
        sizes="(min-width: 640px) 200px, 100vw"
        className="aspect-square w-full object-cover sm:w-52"
      />
      <div className="flex-1 p-6">
        <h3 className="text-2xl font-black">{c.name}</h3>
        <p className="mt-1 font-bold text-white/60 italic">“{c.quote}”</p>
        <p className="mt-3 font-medium text-white/80">{c.bio}</p>
        <p className="mt-4 rounded-xl bg-deep px-4 py-2 font-bold">
          <span className="eyebrow mr-2 text-xs text-gold">Skill</span>
          {c.skill}
        </p>
      </div>
    </article>
  );
}

export default function Crew() {
  const regulars = CREW.filter((c) => !c.location);
  const specialists = CREW.filter((c) => c.location);
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 pb-20 sm:pt-16">
      <JsonLd data={breadcrumbs('The Crew', '/crew')} />
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-white/60">
        <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden>/</span> The Crew
      </nav>
      <h1 className="title mt-6 text-4xl text-gold sm:text-5xl">The crew</h1>
      <p className="mt-4 max-w-2xl text-xl font-semibold text-white/80">
        Nobody pulls a job alone. Hire specialists with the gold you steal, and pick who comes along before each heist.
        Every one of them has a skill that tips one game your way.
      </p>

      <h2 className="title mt-14 text-2xl">The regulars</h2>
      <div className="mt-6 grid gap-5">
        {regulars.map((c) => (
          <Dossier key={c.id} c={c} />
        ))}
      </div>

      <h2 className="title mt-16 text-2xl">Ashgrove specialists</h2>
      <p className="mt-2 max-w-2xl font-medium text-white/75">
        Specialists know one place inside out. These three come on board once you’ve scouted Ashgrove Fine Jewelers, and
        their skills work in its games.
      </p>
      <div className="mt-6 grid gap-5">
        {specialists.map((c) => (
          <Dossier key={c.id} c={c} />
        ))}
      </div>

      <div className="mt-16 rounded-[2rem] border-2 border-gold bg-deep px-6 py-12 text-center shadow-card">
        <h2 className="title text-3xl text-gold">Put the crew to work</h2>
        <p className="mx-auto mt-4 max-w-md text-lg font-semibold text-white/85">Card Heist is free on iPhone and Android.</p>
        <StoreButtons location="crew" className="mt-8 justify-center" />
      </div>
    </div>
  );
}
