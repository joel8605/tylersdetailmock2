import { QuoteForm } from "@/components/QuoteForm";
import { business, pageMetadata, services } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact and Quote Request",
  description: "Request a quote from Tyler’s Detailing for mobile auto detailing, paint correction, ceramic coatings, odor removal, and more by appointment.",
  path: "/contact"
});

export default function ContactPage({ searchParams }: { searchParams?: { service?: string } }) {
  const selectedService = services.find((service) => service.name === searchParams?.service)?.name ?? "";

  return (
    <section className="section-shell grid gap-10 py-16 pb-24 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-3 text-balance font-display text-[2.65rem] font-bold uppercase leading-none text-white sm:text-5xl md:text-6xl">Request a Quote</h1>
        <p className="mt-5 text-[1rem] leading-7 text-slate-300 sm:text-lg sm:leading-8">
          We’ll contact you to go over what you want and recommend the right service.
        </p>

        <div className="mt-8 grid gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:rounded-lg sm:p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">Call or Text</p>
            <a href={business.tel} className="mt-1 block text-2xl font-bold text-white hover:text-blue-200">
              {business.phone}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">Email</p>
            <a href={business.mailto} className="mt-1 block text-lg font-semibold text-white hover:text-blue-200">
              {business.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">Hours</p>
            <p className="mt-1 text-lg font-semibold text-white">{business.hours}</p>
          </div>
        </div>
      </div>

      <QuoteForm initialService={selectedService} />
    </section>
  );
}
