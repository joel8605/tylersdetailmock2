import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { article, business, pageMetadata, servicePages, type ServiceSlug } from "@/lib/site";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps) {
  const page = servicePages[params.slug as ServiceSlug];
  if (!page) {
    return {};
  }

  return pageMetadata({
    title: page.name,
    description: `${page.name} from Tyler’s Detailing. ${page.intro}`,
    path: `/${params.slug}`,
    image: page.image.src
  });
}

export default function ServicePage({ params }: PageProps) {
  const page = servicePages[params.slug as ServiceSlug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <section className="section-shell grid gap-10 py-14 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="eyebrow">{business.positioning}</p>
          <h1 className="mt-3 font-display text-5xl font-bold uppercase text-white md:text-6xl">{page.name}</h1>
          <p className="mt-4 text-2xl font-bold text-blue-100">{page.price}</p>
          <p className="mt-5 text-lg leading-8 text-slate-300">{page.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact?service=${encodeURIComponent(page.name)}`}>Request Quote</ButtonLink>
            <ButtonLink href={business.tel} variant="secondary">
              Call/Text {business.phone}
            </ButtonLink>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
          <Image src={page.image.src} alt={page.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
        </div>
      </section>

      <section className="bg-panel py-16 md:py-24">
        <div className="section-shell grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-white">Who it is for</h2>
            <ul className="mt-5 grid gap-3">
              {page.who.map((item) => (
                <li key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-white">What is included</h2>
            <ul className="mt-5 grid gap-3">
              {page.included.map((item) => (
                <li key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-shell py-16 md:py-24">
        <FAQ items={page.faqs} />
      </section>

      <CTASection title={`Request ${article(page.name)} ${page.name} quote`} text="Share your vehicle details, condition notes, and appointment preference so Tyler can recommend the right service." />
    </>
  );
}
