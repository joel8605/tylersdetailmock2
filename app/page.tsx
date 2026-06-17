import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PricingSection } from "@/components/PricingSection";
import { ServiceArea } from "@/components/ServiceArea";
import { Trust } from "@/components/Trust";
import { WhyDFW } from "@/components/WhyDFW";
import { business } from "@/lib/site";

const benefits = ["Mobile Service", "By Appointment", "Paint Correction", "Ceramic Coatings", "Interior Care"];

const steps = [
  "Request a quote",
  "Tyler reviews your vehicle and service needs",
  "Tyler comes to your home or office by appointment",
  "Your vehicle is detailed, restored, and protected"
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_15%_10%,rgba(47,124,255,0.22),transparent_30%),linear-gradient(135deg,#050813_0%,#07101f_48%,#0f172a_100%)] sm:bg-[radial-gradient(circle_at_15%_10%,rgba(47,124,255,0.28),transparent_30%),linear-gradient(135deg,#050813_0%,#07101f_48%,#0f172a_100%)]">
        <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent" />
        <div className="section-shell grid min-h-[calc(100svh-4rem)] items-center gap-8 py-14 pb-16 sm:gap-10 sm:py-16 md:min-h-[760px] lg:grid-cols-[0.92fr_1.08fr] lg:py-20">
          <div className="relative z-10 min-w-0">
            <div className="mb-5 inline-flex max-w-full items-center rounded-full border border-blue-300/20 bg-white/[0.06] px-3.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-blue-100 shadow-glow sm:mb-7 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
              <span className="sm:hidden">Mobile Detailing & Paint Correction</span>
              <span className="hidden sm:inline">{business.positioning}</span>
            </div>
            <h1 className="max-w-4xl text-balance font-display text-[2.15rem] font-bold uppercase leading-[0.96] text-white min-[390px]:text-[2.35rem] sm:text-6xl lg:text-7xl">
              <span className="sm:hidden">
                Mobile Detailing
                <br />
                in DFW
              </span>
              <span className="hidden sm:inline">Premium Mobile Auto Detailing in DFW</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-7 text-slate-200 sm:mt-6 sm:text-lg sm:leading-8 md:text-xl">
              <span className="sm:hidden">
                Interior, exterior, coatings,
                <br />
                correction, and odor removal
                <br />
                by appointment.
              </span>
              <span className="hidden sm:inline">Professional interior detailing, exterior detailing, paint correction, ceramic coatings, odor removal, and more - by appointment and brought to you.</span>
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <ButtonLink href="/contact" className="w-full sm:w-auto sm:min-w-44">
                Get a Quote
              </ButtonLink>
              <ButtonLink href={business.tel} variant="secondary" className="w-full sm:w-auto">
                Call/Text {business.phone}
              </ButtonLink>
            </div>
            <div className="mt-6 hidden max-w-xl grid-cols-2 gap-3 sm:grid sm:grid-cols-3">
              {["Starting at $150", "Mobile service", "Quote-based correction"].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-1 min-w-0 sm:mt-0">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-blue-500/15 blur-3xl" />
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-2.5 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:aspect-[16/11]">
                <Image
                  src="/images/blue-lexus-hero.jpg"
                  alt="Blue Lexus after mobile detailing"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl border border-white/15 bg-black/45 p-3 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:gap-4 sm:p-4">
                  <Image src="/images/tylers-detailing-logo.png" alt={`${business.name} logo`} width={92} height={75} className="h-10 w-auto shrink-0 sm:h-14" />
                  <p className="text-xs font-semibold leading-5 text-white sm:text-sm">
                    <span className="sm:hidden">Mobile service by appointment.</span>
                    <span className="hidden sm:inline">Mobile detailing, paint correction, and ceramic coating services by appointment.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b1220]">
        <div className="section-shell grid grid-cols-2 gap-3 py-6 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit, index) => (
            <div key={benefit} className={`rounded-xl border border-white/10 bg-white/[0.045] px-3 py-4 text-center text-[0.76rem] font-bold uppercase tracking-wide text-blue-100 sm:px-4 sm:text-sm ${index === 4 ? "hidden lg:block" : ""}`}>
              {benefit}
            </div>
          ))}
        </div>
      </section>

      <WhyDFW />

      <section className="section-shell py-20 md:py-24">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Featured Services</p>
            <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
              <span className="sm:hidden">Featured Services</span>
              <span className="hidden sm:inline">Detailing, correction, and protection</span>
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-300 sm:text-base">Choose the service you need or request a recommendation based on the vehicle condition.</p>
          </div>
          <Link href="/services" className="focus-ring inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-bold uppercase tracking-wide text-blue-100 no-underline transition hover:bg-white/10 hover:text-white sm:w-fit sm:rounded-lg">
            View all services
          </Link>
        </div>
        <PricingSection featuredOnly />
      </section>

      <section className="bg-[#0b1220] py-20 md:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="eyebrow">How It Works</p>
            <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
              <span className="sm:hidden">Simple Process</span>
              <span className="hidden sm:inline">Mobile service, simple process</span>
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-300 sm:text-base">A quote-first workflow keeps the service matched to the vehicle.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step} className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.2)]">
                <p className="text-sm font-bold text-blue-200">Step {index + 1}</p>
                <h3 className="mt-4 text-xl font-bold leading-snug text-white">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[linear-gradient(135deg,rgba(47,124,255,0.18),rgba(255,255,255,0.045))] p-6 shadow-glow sm:p-7">
            <p className="eyebrow">Premium Services</p>
            <h2 className="mt-3 font-display text-[2rem] font-bold uppercase leading-none text-white sm:text-4xl">Paint Correction</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-300 sm:text-base">Reduce visible defects and restore gloss. Pricing is quoted because each vehicle paint condition is different.</p>
            <ButtonLink href="/paint-correction" variant="secondary" className="mt-6 w-full sm:w-auto">
              View Paint Correction
            </ButtonLink>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.075),rgba(47,124,255,0.14))] p-6 shadow-glow sm:p-7">
            <p className="eyebrow">Premium Services</p>
            <h2 className="mt-3 font-display text-[2rem] font-bold uppercase leading-none text-white sm:text-4xl">Ceramic Coatings</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-300 sm:text-base">Protection-focused service starting at $500 for longer-lasting gloss and easier maintenance.</p>
            <ButtonLink href="/ceramic-coating" variant="secondary" className="mt-6 w-full sm:w-auto">
              View Ceramic Coating
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-[#0b1220] py-20 md:py-24">
        <div className="section-shell">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Our Work</p>
              <h2 className="mt-3 text-balance font-display text-[2.15rem] font-bold uppercase leading-none text-white sm:text-4xl md:text-5xl">
                <span className="sm:hidden">Gallery Preview</span>
                <span className="hidden sm:inline">Recent details and finishes</span>
              </h2>
            </div>
            <Link href="/gallery" className="focus-ring inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-bold uppercase tracking-wide text-blue-100 no-underline transition hover:bg-white/10 hover:text-white sm:w-fit sm:rounded-lg">
              View Gallery
            </Link>
          </div>
          <GalleryGrid limit={3} mobileLimit={2} />
        </div>
      </section>

      <Trust />

      <ServiceArea />

      {/* Client preview note: testimonials now use real Yelp rating + sample quotes
          (swap samples for permissioned customer quotes -- see lib/site.ts);
          service area list is a reasonable default pending Tyler's confirmation;
          form backend can be enabled via NEXT_PUBLIC_FORM_ENDPOINT (see QuoteForm.tsx),
          falls back to the mailto draft until then. */}

      <CTASection />
    </>
  );
}
