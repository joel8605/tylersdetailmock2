"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business, navLinks } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/92 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md" aria-label="Tyler’s Detailing home">
          <Image src="/images/tylers-detailing-logo.png" alt="Tyler’s Detailing logo" width={86} height={70} priority className="h-11 w-auto drop-shadow-[0_0_16px_rgba(47,124,255,0.35)] sm:h-14" />
          <div className="hidden sm:block">
            <p className="font-display text-xl font-bold uppercase leading-none text-white">Tyler’s Detailing</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-blue-200">Mobile Auto Detailing</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`focus-ring rounded-lg px-4 py-2 text-sm font-semibold no-underline transition ${
                pathname === link.href ? "bg-white/10 text-white shadow-inner" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={business.tel} variant="secondary" className="min-h-11 px-4">
            Call/Text {business.phone}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          aria-label="Open mobile navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="relative h-4 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-5 bg-white transition ${isOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-4 h-0.5 w-5 bg-white transition ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[#070b14] shadow-2xl lg:hidden">
          <nav className="section-shell grid gap-2 py-5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-base font-semibold text-slate-100 no-underline hover:bg-white/10"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href={business.tel} variant="primary" className="mt-2 w-full">
              Call/Text {business.phone}
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
