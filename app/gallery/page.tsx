import { CTASection } from "@/components/CTASection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "View Tyler’s Detailing work photos including detailed vehicles, exterior details, and glossy paint finishes.",
  path: "/gallery"
});

export default function GalleryPage() {
  return (
    <>
      <section className="section-shell py-14 md:py-20">
        <p className="eyebrow">Our Work</p>
        <h1 className="mt-3 font-display text-5xl font-bold uppercase text-white md:text-6xl">Detailing Gallery</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          A collection of current Tyler’s Detailing work photos from the public website.
        </p>
      </section>
      <section className="section-shell pb-16 md:pb-24">
        <GalleryGrid />
      </section>
      <CTASection />
    </>
  );
}
