import { useMemo, useState } from "react";
import { ArrowRight, Heart } from "lucide-react";
import type { GiftRecommendation, PageId, SavedGift } from "../types";
import { GiftCard } from "../components/GiftCard";

interface SavedGiftsPageProps {
  savedGifts: SavedGift[];
  onNavigate: (page: PageId) => void;
  onViewDetails: (gift: GiftRecommendation) => void;
  onRemoveGift: (gift: GiftRecommendation) => void;
  onClearAll: () => void;
  onCopy: (gift: GiftRecommendation) => void;
  onWriteMessage: (gift: GiftRecommendation) => void;
}

export function SavedGiftsPage({
  savedGifts,
  onNavigate,
  onViewDetails,
  onRemoveGift,
  onClearAll,
  onCopy,
  onWriteMessage,
}: SavedGiftsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [confirmingClear, setConfirmingClear] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(savedGifts.map((g) => g.category)));
    return ["All", ...unique];
  }, [savedGifts]);

  const effectiveCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const visibleGifts = useMemo(() => {
    if (effectiveCategory === "All") return savedGifts;
    return savedGifts.filter((g) => g.category === effectiveCategory);
  }, [savedGifts, effectiveCategory]);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 hairline-b">
        <div>
          <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-2">
            Saved Gifts
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#241F1D]">
            Your favorites collection.
          </h1>
          <p className="mt-2.5 text-[15px] text-[#594F4A]">
            {savedGifts.length > 0
              ? `${savedGifts.length} ${
                  savedGifts.length === 1 ? "gift idea" : "gift ideas"
                } saved locally on this device.`
              : "Keep track of meaningful ideas you want to revisit or share."}
          </p>
        </div>

        {savedGifts.length > 0 && (
          <div className="flex items-center gap-3 shrink-0">
            {confirmingClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmingClear(false);
                  }}
                  className="px-4 py-2 rounded-full bg-[#6D283A] text-white text-xs font-medium hover:bg-[#531D2B] transition-colors cursor-pointer"
                >
                  Confirm clear all
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="px-4 py-2 rounded-full hairline-border text-xs font-medium text-[#241F1D] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="px-4 py-2 rounded-full hairline-border text-xs font-medium text-[#594F4A] hover:text-[#6D283A] hover:border-[#6D283A]/40 transition-colors cursor-pointer"
              >
                Clear all saved
              </button>
            )}
          </div>
        )}
      </div>

      {savedGifts.length === 0 ? (
        <div className="my-14 max-w-lg mx-auto text-center bg-white rounded-2xl hairline-border p-10 sm:p-12">
          <div className="w-12 h-12 rounded-full bg-[#F3E9EC] text-[#6D283A] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
            No gifts saved yet
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#594F4A]">
            Explore personalized suggestions through the Gift Finder and tap the
            heart on any idea you want to remember. Everything stays saved in
            your browser even after refreshing.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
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
              onClick={() => onNavigate("occasions")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full hairline-border text-sm font-medium text-[#241F1D] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
            >
              <span>Browse Occasions</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {categories.length > 2 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-7">
              {categories.map((cat) => {
                const active = effectiveCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-[#241F1D] text-[#FAF8F4]"
                        : "text-[#594F4A] hover:bg-[#EFE9DF] hover:text-[#241F1D]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleGifts.map((gift) => (
              <GiftCard
                key={gift.id}
                gift={gift}
                isSaved
                showRemoveLabel
                onViewDetails={onViewDetails}
                onToggleSave={onRemoveGift}
                onCopy={onCopy}
                onWriteMessage={onWriteMessage}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
