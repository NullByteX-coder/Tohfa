import { useEffect } from "react";
import { X, Heart, Copy, PenLine } from "lucide-react";
import type { GiftRecommendation } from "../types";
import { EditorialImage } from "./EditorialImage";
import { formatPkr } from "../data/giftingData";

interface GiftDetailModalProps {
  gift: GiftRecommendation | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (gift: GiftRecommendation) => void;
  onCopy: (gift: GiftRecommendation) => void;
  onWriteMessage: (gift: GiftRecommendation) => void;
}

export function GiftDetailModal({
  gift,
  isSaved,
  onClose,
  onToggleSave,
  onCopy,
  onWriteMessage,
}: GiftDetailModalProps) {
  useEffect(() => {
    if (!gift) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [gift, onClose]);

  if (!gift) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241F1D]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-detail-title"
    >
      <div
        className="bg-[#FAF8F4] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl hairline-border animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left visual column */}
          <div className="md:col-span-5 bg-[#EFEAE1] flex flex-col">
            <EditorialImage
              theme={gift.imageTheme}
              aspectClass="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px]"
            />
          </div>

          {/* Right details column */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs text-[#726761] flex items-center gap-2">
                <span>{gift.category}</span>
                <span aria-hidden="true">·</span>
                <span>Estimated Guide Price</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gift details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#594F4A] hover:bg-[#EAE2D6] hover:text-[#241F1D] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2
              id="gift-detail-title"
              className="mt-2 font-serif text-3xl sm:text-[34px] font-semibold leading-tight text-[#241F1D]"
            >
              {gift.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-lg font-semibold text-[#6D283A] tabular-nums">
                {gift.priceRangeLabel}
              </span>
              <span className="text-xs text-[#726761] tabular-nums">
                (Approx. midpoint {formatPkr(gift.estimatedPricePkr)} — estimate only)
              </span>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#594F4A]">
              {gift.shortDescription}
            </p>

            <div className="mt-6 space-y-4 pt-6 hairline-t text-sm leading-relaxed">
              <div>
                <h3 className="font-sans text-xs font-semibold text-[#241F1D] mb-1">
                  Why this gift is suitable
                </h3>
                <p className="text-[#594F4A]">{gift.whySuitable}</p>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold text-[#241F1D] mb-1">
                  Personality compatibility
                </h3>
                <p className="text-[#594F4A]">{gift.personalityMatch}</p>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold text-[#241F1D] mb-1">
                  Occasion relevance
                </h3>
                <p className="text-[#594F4A]">{gift.occasionRelevance}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 hairline-t">
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#241F1D] mb-1">
                    Personalization idea
                  </h3>
                  <p className="text-[#594F4A]">{gift.personalizationIdea}</p>
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#241F1D] mb-1">
                    Presentation &amp; wrapping
                  </h3>
                  <p className="text-[#594F4A]">{gift.presentationIdea}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 hairline-t flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(gift)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSaved
                    ? "bg-[#F3E9EC] text-[#6D283A] hover:bg-[#EAD8DE]"
                    : "bg-[#6D283A] text-white hover:bg-[#531D2B]"
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={isSaved ? "currentColor" : "none"}
                />
                <span>{isSaved ? "Saved to Favorites" : "Save to Favorites"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onWriteMessage(gift);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#241F1D] text-[#FAF8F4] hover:bg-[#3A322F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PenLine className="w-4 h-4" />
                <span>Write Gift Message</span>
              </button>

              <button
                type="button"
                onClick={() => onCopy(gift)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium hairline-border text-[#241F1D] hover:bg-[#EFE9DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Idea</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
