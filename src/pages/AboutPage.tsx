import { ArrowRight } from "lucide-react";
import type { PageId } from "../types";
import { EditorialImage } from "../components/EditorialImage";

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-3">
            About Tohfaa
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] text-[#241F1D]">
            The quiet art of choosing well.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.7] text-[#594F4A]">
            In Urdu, <em>tohfa</em> means a gift—something carried with care
            from one person to another. We built Tohfaa because finding a gift
            that genuinely reflects someone you love should feel calm, intuitive,
            and deeply human—never like scrolling past endless generic lists.
          </p>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#594F4A]">
            Instead of ranking bestselling merchandise, Tohfaa listens to the
            relationship, occasion, personality, personal notes, and PKR budget
            you share, then reasons through six genuinely distinct ideas—along
            with wrapping touches and a note card written in your voice.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate("finder")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] transition-colors cursor-pointer"
            >
              <span>Find a Gift</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("messages")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full hairline-border text-[#241F1D] text-sm font-medium hover:bg-[#F2EDE5] transition-colors cursor-pointer"
            >
              <span>Write a Gift Message</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full rounded-2xl overflow-hidden hairline-border bg-[#EFEAE1]">
            <EditorialImage
              theme="artisan"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 pt-14 hairline-t grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#241F1D]">
            01. Grounded in context
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A]">
            Recommendations weigh local Pakistani craft and realistic PKR
            price estimates alongside timeless modern essentials—without fake
            store links or inflated promises.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#241F1D]">
            02. Designed for iteration
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A]">
            First ideas are only a starting point. Pivot smoothly toward more
            affordable, handmade, practical, luxury, or sentimental options
            without repeating your recipient profile.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#241F1D]">
            03. Respectful of privacy
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A]">
            Your saved gifts and recent selections stay right inside your
            browser’s local storage. No account creation is required to discover
            meaningful ideas.
          </p>
        </div>
      </div>
    </div>
  );
}
