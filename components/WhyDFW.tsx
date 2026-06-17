const problems = [
  {
    eyebrow: "Sprinkler etching",
    title: "Hard water spots",
    body: "Sprinkler overspray bakes mineral deposits into the clear coat through Texas summers. Left alone, they etch in permanently."
  },
  {
    eyebrow: "Spring pollen",
    title: "Oak pollen film",
    body: "DFW's yellow pollen season leaves a sticky film a regular wash won't fully lift, dulling the finish within weeks."
  },
  {
    eyebrow: "Texas sun",
    title: "UV fade & oxidation",
    body: "Long days of direct sun fade color and break down wax and sealant months earlier than in milder climates."
  },
  {
    eyebrow: "Highway miles",
    title: "Bug & tar buildup",
    body: "Commutes on the Tollway and 380 leave bonded bug strikes and road tar that a touchless wash just smears around."
  }
] as const;

export function WhyDFW() {
  return (
    <section className="bg-panel py-20 md:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Why DFW Paint Needs Help</p>
          <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
            Texas is hard on a finish.
          </h2>
          <p className="mt-4 text-[0.95rem] leading-7 text-slate-300 sm:text-base">
            Heat, pollen, and hard water do more damage in a Texas summer than most people realize, usually before it&apos;s visible.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-200 hover:border-blue-300/30 hover:bg-white/[0.06] sm:rounded-xl sm:p-5"
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blue-200 sm:text-xs">{problem.eyebrow}</p>
              <h3 className="mt-3 font-display text-xl font-bold uppercase leading-snug text-white">{problem.title}</h3>
              <p className="mt-3 text-[0.92rem] leading-6 text-slate-300">{problem.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
