import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary: "bg-electric text-white shadow-glow hover:bg-blue-500 hover:shadow-blue-500/30",
  secondary: "border border-blue-300/40 bg-white/10 text-white hover:border-blue-200 hover:bg-white/15",
  ghost: "border border-transparent text-blue-100 hover:border-white/15 hover:bg-white/10"
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const classes = `focus-ring inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold uppercase tracking-wide no-underline transition duration-200 sm:min-h-12 sm:rounded-lg sm:py-3 ${variants[variant]} ${className}`;

  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
