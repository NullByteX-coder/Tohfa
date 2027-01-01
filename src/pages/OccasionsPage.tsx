import { ArrowRight } from "lucide-react";
import { EXPLORE_OCCASIONS } from "../data/giftingData";
import { EditorialImage } from "../components/EditorialImage";

interface OccasionsPageProps {
  onSelectOccasion: (occasionId: string, suggestedStyles?: string[]) => void;
}

export function OccasionsPage({ onSelectOccasion }: OccasionsPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 animate-fade-up">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-3">
          Explore Occasions
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#241F1D]">
          Curated for every moment worth marking.
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#594F4A]">
          Select an occasion below to open the Gift Finder with it already
          chosen, then add a few quiet details about the person you are honoring.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {EXPLORE_OCCASIONS.map((occasion) => (
          <button
            key={occasion.id}
            type="button"
            onClick={() =>
              onSelectOccasion(occasion.id, occasion.suggestedStyles)
            }
            className="card-elevated rounded-2xl overflow-hidden text-left group cursor-pointer flex flex-col"
          >
            <EditorialImage
              theme={occasion.imageTheme}
              aspectClass="aspect-[4/3]"
            />
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-xs text-[#726761]">
                <span>{occasion.subtitle}</span>
              </div>
              <h2 className="mt-1.5 font-serif text-[26px] font-semibold leading-snug text-[#241F1D] group-hover:text-[#6D283A] transition-colors">
                {occasion.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A] flex-1">
                {occasion.description}
              </p>

              <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-3">
                <span className="text-xs text-[#726761] truncate">
                  {occasion.suggestedStyles.slice(0, 2).join(" · ")}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D283A] whitespace-nowrap shrink-0">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
