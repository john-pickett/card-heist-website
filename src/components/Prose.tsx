import Link from 'next/link';

export function ProsePage({ title, crumb, intro, children }: { title: string; crumb: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:pt-16">
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-white/60">
        <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden>/</span> {crumb}
      </nav>
      <h1 className="title mt-6 text-4xl text-gold sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-xl font-semibold text-white/80">{intro}</p>}
      <div className="mt-10 space-y-4 text-lg leading-relaxed text-white/85 [&_a]:font-bold [&_a]:text-gold [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-white [&_li]:ml-6 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
        {children}
      </div>
    </div>
  );
}
