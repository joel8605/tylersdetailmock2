import { business } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#070b14]/92 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md gap-2.5">
        <div className="min-w-0 flex-1">
          <ButtonLink href={business.tel} variant="secondary" className="min-h-12 w-full min-w-0 rounded-xl px-2 text-[0.68rem]">
            Call/Text
          </ButtonLink>
        </div>
        <div className="min-w-0 flex-1">
          <ButtonLink href="/contact" variant="primary" className="min-h-12 w-full min-w-0 rounded-xl px-2 text-[0.68rem]">
            Get Quote
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
