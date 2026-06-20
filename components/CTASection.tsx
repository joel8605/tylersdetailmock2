import { business } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

type CTASectionProps = {
  title?: string;
  text?: string;
};

export function CTASection({
  title = "Ready for a cleaner, glossier, better protected vehicle?",
  text = "Request a quote and Tyler will review your vehicle, service needs, and appointment timing."
}: CTASectionProps) {
  return (
    <section className="bg-electric">
      <div className="section-shell grid gap-7 py-14 md:grid-cols-[1fr_auto] md:items-center md:py-12">
        <div>
          <h2 className="text-balance font-display text-[2rem] font-bold uppercase leading-none text-white sm:text-3xl md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-blue-50 sm:mt-3 sm:text-base">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
          <ButtonLink href="/contact" variant="secondary" className="w-full border-white/50 bg-white text-electric hover:bg-blue-50 sm:w-auto">
            Get a Quote
          </ButtonLink>
          <ButtonLink href={business.tel} variant="ghost" className="w-full border border-white/40 text-white hover:bg-white/15 sm:w-auto">
            Call/Text {business.phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
