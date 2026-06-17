import Image from "next/image";
import { galleryImages } from "@/lib/site";

export function GalleryGrid({ limit, mobileLimit }: { limit?: number; mobileLimit?: number }) {
  const images = typeof limit === "number" ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <figure
          key={image.src}
          className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_18px_60px_rgba(0,0,0,0.22)] sm:rounded-xl ${
            typeof mobileLimit === "number" && index >= mobileLimit ? "hidden sm:block" : ""
          }`}
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
              priority={index < 2}
            />
          </div>
          <figcaption className="px-4 py-3.5 text-sm font-semibold text-slate-200 sm:py-3">{image.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
