import { Heart, Copy, PenLine, ArrowUpRight, Trash2 } from "lucide-react";
import type { GiftRecommendation } from "../types";
import { EditorialImage } from "./EditorialImage";

interface GiftCardProps {
  gift: GiftRecommendation;
  isSaved: boolean;
  onViewDetails: (gift: GiftRecommendation) => void;
  onToggleSave: (gift: GiftRecommendation) => void;
  onCopy: (gift: GiftRecommendation) => void;
  onWriteMessage: (gift: GiftRecommendation) => void;
  showRemoveLabel?: boolean;
}

export function GiftCard({
  gift,
  isSaved,
  onViewDetails,
  onToggleSave,
  onCopy,
  onWriteMessage,
  showRemoveLabel = false,
}: GiftCardProps) {
  return (
    <article className="card-elevated rounded-2xl overflow-hidden flex flex-col group">
      <button
        type="button"
        onClick={() => onViewDetails(gift)}
        className="text-left block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        <EditorialImage theme={gift.imageTheme} aspectClass="aspect-[4/3]" />
      </button>

      <div className="p-6 flex flex-col flex-1">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-3 text-xs text-[#726761] mb-2">
          <span className="truncate">{gift.category}</span>
          <span className="tabular-nums font-medium text-[#6D283A] whitespace-nowrap shrink-0">
            {gift.priceRangeLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(gift)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-serif text-[23px] font-semibold leading-snug text-[#241F1D] group-hover:text-[#6D283A] transition-colors">
            {gift.name}
          </h3>
        </button>

        <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A] line-clamp-3">
          {gift.shortDescription}
        </p>

        {/* Match rationale */}
        <div className="mt-4 pt-4 hairline-t space-y-2 text-[13px] leading-relaxed flex-1">
          <p className="text-[#241F1D]">
            <span className="font-semibold">Why it fits: </span>
            <span className="text-[#594F4A]">{gift.whySuitable}</span>
          </p>
          <p className="text-[#594F4A] line-clamp-2">
            <span className="font-medium text-[#241F1D]">Personal touch: </span>
            {gift.personalizationIdea}
          </p>
        </div>

        {/* Clean action row */}
        <div className="mt-6 pt-4 hairline-t flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(gift)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D283A] hover:text-[#531D2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onWriteMessage(gift)}
              title="Write a gift message for this item"
              aria-label={`Write a gift message for ${gift.name}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#594F4A] hover:bg-[#F3E9EC] hover:text-[#6D283A] transition-colors cursor-pointer"
            >
              <PenLine className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => onCopy(gift)}
              title="Copy gift idea"
              aria-label={`Copy ${gift.name}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#594F4A] hover:bg-[#F2EDE5] hover:text-[#241F1D] transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(gift)}
              title={isSaved ? "Remove from saved gifts" : "Save to favorites"}
              aria-label={isSaved ? `Remove ${gift.name} from saved gifts` : `Save ${gift.name} to favorites`}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
                isSaved
                  ? showRemoveLabel
                    ? "text-[#726761] hover:bg-[#F3E9EC] hover:text-[#6D283A]"
                    : "bg-[#F3E9EC] text-[#6D283A]"
                  : "text-[#594F4A] hover:bg-[#F3E9EC] hover:text-[#6D283A]"
              }`}
            >
              {showRemoveLabel ? (
                <Trash2 className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.75}
                  fill={isSaved ? "currentColor" : "none"}
                />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
