import { reviews } from "@/lib/site";

export function Trust() {
  return (
    <section className="section-shell py-20 md:py-24">
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow">Trust</p>
        <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
          Five stars isn&apos;t the pitch. Twenty-one of them is.
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.075] to-white/[0.035] p-7 shadow-glow">
          <p className="font-display text-6xl font-bold leading-none text-white">{reviews.rating.toFixed(1)}</p>
          <p className="mt-2 text-xl text-amber-400" aria-hidden="true">
            ★★★★★
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Average rating across {reviews.count} verified reviews on {reviews.source}, dating back to {reviews.since}.
          </p>
          <a
            href={reviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring mt-5 inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-bold uppercase tracking-wide text-blue-100 no-underline transition hover:bg-white/10 hover:text-white"
          >
            Read the reviews on {reviews.source}
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* TODO (pending Tyler): replace with real, permissioned customer quotes. See lib/site.ts -> reviews.samples. */}
          {reviews.samples.map((sample) => (
            <div key={sample.quote} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <p className="flex-1 text-lg leading-7 text-white">&ldquo;{sample.quote}&rdquo;</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-slate-400">{sample.attribution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
