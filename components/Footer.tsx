import Image from "next/image";
import Link from "next/link";
import { business, navLinks, services } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const linkedServices = services.filter((service) => service.slug);

  return (
    <footer className="border-t border-white/10 bg-[#050813] pb-28 md:pb-0">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Image src="/images/tylers-detailing-logo.png" alt="Tyler’s Detailing logo" width={120} height={98} className="h-20 w-auto" />
          <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
            Mobile detailing services designed to help each car reach its highest potential, with à la carte options and custom solutions based on vehicle needs.
          </p>
          <p className="mt-4 text-sm text-slate-400">{business.hours}</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold uppercase text-white">Explore</h2>
          <div className="mt-4 grid gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold uppercase text-white">Services</h2>
          <div className="mt-4 grid gap-2">
            {linkedServices.slice(0, 6).map((service) => (
              <Link key={service.slug} href={`/${service.slug}`} className="text-sm text-slate-300 hover:text-white">
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Tyler’s Detailing. All rights reserved.</p>
          <p>
            <a href={business.tel} className="hover:text-white">
              {business.phone}
            </a>{" "}
            ·{" "}
            <a href={business.mailto} className="hover:text-white">
              {business.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
