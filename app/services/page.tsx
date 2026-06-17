import { CTASection } from "@/components/CTASection";
import { PricingSection } from "@/components/PricingSection";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services and Pricing",
  description:
    "View Tyler’s Detailing service pricing for interior detailing, exterior detailing, paint correction, ceramic coatings, odor removal, headlight restoration, wheel-off detailing, and engine bay cleaning.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <section className="section-shell py-14 md:py-20">
        <p className="eyebrow">Services</p>
        <h1 className="mt-3 font-display text-5xl font-bold uppercase text-white md:text-6xl">Services and Pricing</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Starting prices are shown clearly. Final pricing depends on vehicle condition, service goals, and what Tyler recommends after reviewing your needs.
        </p>
      </section>
      <section className="section-shell pb-16 md:pb-24">
        <PricingSection />
      </section>
      <CTASection title="Need help choosing the right service?" text="Send the vehicle details and Tyler will recommend the right à la carte option or custom solution." />
    </>
  );
}
