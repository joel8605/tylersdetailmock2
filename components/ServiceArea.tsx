import { serviceArea } from "@/lib/site";

export function ServiceArea() {
  return (
    <section className="bg-[#0b1220] py-20 md:py-24">
      <div className="section-shell">
        <p className="eyebrow">Where Tyler Shows Up</p>
        <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
          Based in {serviceArea.base}. Working all over DFW.
        </h2>
        <p className="mt-4 max-w-2xl text-[0.95rem] leading-7 text-slate-300 sm:text-base">{serviceArea.note}</p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {serviceArea.cities.map((city) => (
            <span key={city} className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-blue-100">
              {city}
            </span>
          ))}
          <span className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-400">+ surrounding DFW</span>
        </div>
      </div>
    </section>
  );
}
