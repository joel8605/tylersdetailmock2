import Link from "next/link";
import type { Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  const quoteHref = `/contact?service=${encodeURIComponent(service.name)}`;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.075] to-white/[0.035] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)] transition duration-200 hover:-translate-y-1 hover:border-blue-300/45 hover:bg-white/[0.08] sm:rounded-xl sm:p-5">
      <div className="flex flex-1 flex-col">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blue-200 sm:text-xs">{service.group}</p>
        <h3 className="mt-3 text-balance font-display text-[1.7rem] font-bold uppercase leading-none text-white sm:text-2xl">{service.name}</h3>
        <p className="mt-2 inline-flex w-fit rounded-full border border-blue-300/25 bg-blue-400/10 px-3 py-1 text-sm font-bold text-blue-100">{service.price}</p>
        <p className="mt-4 flex-1 text-[0.95rem] leading-7 text-slate-300 sm:text-sm sm:leading-6">{service.summary}</p>
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:mt-6 sm:gap-2">
        {service.slug ? (
          <Link href={`/${service.slug}`} className="focus-ring inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-semibold text-blue-100 no-underline hover:bg-white/10 hover:text-white sm:min-h-0 sm:justify-start sm:border-0 sm:bg-transparent sm:px-1 sm:py-2 sm:text-blue-200">
            View service details
          </Link>
        ) : null}
        <Link href={quoteHref} className="focus-ring inline-flex min-h-[3.25rem] items-center justify-center rounded-xl bg-electric px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white no-underline shadow-glow transition hover:bg-blue-500 sm:min-h-0 sm:rounded-lg">
          Request quote for this service
        </Link>
      </div>
    </article>
  );
}
