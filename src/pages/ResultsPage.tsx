import { useMemo, useState } from "react";
import {
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  SlidersHorizontal,
} from "lucide-react";
import type {
  GiftFinderForm,
  GiftRecommendation,
  GiftRecommendationResponse,
} from "../types";
import { REFINEMENT_OPTIONS } from "../data/giftingData";
import { GiftCard } from "../components/GiftCard";

interface ResultsPageProps {
  form: GiftFinderForm;
  response: GiftRecommendationResponse | null;
  activeRefinement: string | null;
  isLoading: boolean;
  error: string | null;
  savedIds: Set<string>;
  savedNames: Set<string>;
  onEditProfile: () => void;
  onRetry: () => void;
  onRefine: (refinement: string) => void;
  onGenerateMore: () => void;
  onViewDetails: (gift: GiftRecommendation) => void;
  onToggleSave: (gift: GiftRecommendation) => void;
  onCopy: (gift: GiftRecommendation) => void;
  onWriteMessage: (gift: GiftRecommendation) => void;
}

type SortOption = "recommended" | "price-asc" | "price-desc";

export function ResultsPage({
  form,
  response,
  activeRefinement,
  isLoading,
  error,
  savedIds,
  savedNames,
  onEditProfile,
  onRetry,
  onRefine,
  onGenerateMore,
  onViewDetails,
  onToggleSave,
  onCopy,
  onWriteMessage,
}: ResultsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const categories = useMemo(() => {
    if (!response) return ["All"];
    const unique = Array.from(new Set(response.gifts.map((g) => g.category)));
    return ["All", ...unique];
  }, [response]);

  const effectiveCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const filteredGifts = useMemo(() => {
    if (!response) return [];
    let list = [...response.gifts];
    if (effectiveCategory !== "All") {
      list = list.filter((g) => g.category === effectiveCategory);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.estimatedPricePkr - b.estimatedPricePkr);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.estimatedPricePkr - a.estimatedPricePkr);
    }
    return list;
  }, [response, effectiveCategory, sortBy]);

  const budgetDisplay = form.customBudgetPkr.trim()
    ? `Up to PKR ${Number(form.customBudgetPkr).toLocaleString("en-US")}`
    : form.budgetRange;

  const isGiftSaved = (gift: GiftRecommendation) =>
    savedIds.has(gift.id) || savedNames.has(gift.name.toLowerCase());

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 lg:py-14 animate-fade-up">
      {/* Top context row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
        <div>
          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center gap-1.5 text-sm text-[#594F4A] hover:text-[#6D283A] transition-colors mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Edit recipient details</span>
          </button>

          <h1 className="font-serif text-[clamp(2.15rem,3.8vw,3.25rem)] font-semibold leading-[1.08] text-[#241F1D]">
            {form.recipientName.trim()
              ? `Curated for ${form.recipientName.trim()}`
              : `Curated for your ${form.relationship.toLowerCase()}`}
          </h1>

          {/* Unboxed profile metadata line */}
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#726761]">
            <span>{form.occasion}</span>
            <span aria-hidden="true">·</span>
            <span>{form.relationship}</span>
            {form.age.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{form.age} years old</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="text-[#6D283A] font-medium tabular-nums">
              {budgetDisplay}
            </span>
            {activeRefinement && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#241F1D] font-medium">
                  Refined: {activeRefinement}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGenerateMore}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] disabled:opacity-60 disabled:cursor-wait transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
            />
            <span>Generate More Ideas</span>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="py-10">
          <div className="mb-8">
            <p className="font-serif text-2xl text-[#241F1D]">
              {activeRefinement
                ? `Reimagining ideas with “${activeRefinement}”…`
                : "Selecting thoughtful recommendations…"}
            </p>
            <p className="mt-1 text-sm text-[#594F4A]">
              Weighing personality, occasion, and realistic PKR estimates.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl hairline-border overflow-hidden"
              >
                <div className="aspect-[4/3] skeleton-shimmer" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-1/3 rounded skeleton-shimmer" />
                  <div className="h-6 w-3/4 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-5/6 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div className="my-12 max-w-xl mx-auto text-center bg-white rounded-2xl hairline-border p-10">
          <div className="w-12 h-12 rounded-full bg-[#F3E9EC] text-[#6D283A] flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#241F1D]">
            We couldn’t gather recommendations just now
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#594F4A]">
            {error}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
            <button
              type="button"
              onClick={onEditProfile}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full hairline-border text-sm font-medium text-[#241F1D] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
            >
              <span>Adjust Brief</span>
            </button>
          </div>
        </div>
      )}

      {/* Successful Results */}
      {!isLoading && !error && response && (
        <>
          {/* Curator Note */}
          <div className="py-7 max-w-3xl">
            <p className="text-[16px] leading-relaxed text-[#241F1D]">
              {response.curatorSummary}
            </p>
            <p className="mt-2 text-xs text-[#726761]">{response.budgetNote}</p>
          </div>

          {/* Refinement & Alternatives Strip */}
          <div className="mb-8 p-5 rounded-2xl bg-[#F4EFE7] hairline-border">
            <p className="text-xs font-semibold text-[#241F1D] mb-3">
              Refine without starting over
            </p>
            <div className="flex flex-wrap gap-2">
              {REFINEMENT_OPTIONS.map((option) => {
                const isActive = activeRefinement === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onRefine(option)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#6D283A] text-white"
                        : "bg-white hairline-border text-[#241F1D] hover:border-[#6D283A] hover:text-[#6D283A]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter + Sort Bar */}
          <div className="mb-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter recommendations by category"
            >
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

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#726761]" />
              <label htmlFor="sort-select" className="sr-only">
                Sort gift recommendations
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3.5 py-2 rounded-xl bg-white hairline-border text-xs font-medium text-[#241F1D] cursor-pointer"
              >
                <option value="recommended">Curated order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Gifts Grid */}
          {filteredGifts.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl hairline-border">
              <p className="font-serif text-2xl text-[#241F1D]">
                No gifts match this category filter.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="mt-4 px-5 py-2 rounded-full hairline-border text-sm font-medium text-[#6D283A] hover:bg-[#F3E9EC] cursor-pointer"
              >
                Show all recommendations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredGifts.map((gift) => (
                <GiftCard
                  key={gift.id}
                  gift={gift}
                  isSaved={isGiftSaved(gift)}
                  onViewDetails={onViewDetails}
                  onToggleSave={onToggleSave}
                  onCopy={onCopy}
                  onWriteMessage={onWriteMessage}
                />
              ))}
            </div>
          )}

          {/* Quick Bottom Refinement Actions */}
          <div className="mt-14 pt-8 hairline-t flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#594F4A]">
            <p>
              Want a different direction? Keep your recipient profile and pivot
              in one click.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRefine("More affordable gifts")}
                className="px-4 py-2 rounded-full hairline-border text-[#241F1D] hover:bg-[#F2EDE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Find Cheaper Alternatives
              </button>
              <button
                type="button"
                onClick={() => onRefine("More creative gifts")}
                className="px-4 py-2 rounded-full hairline-border text-[#241F1D] hover:bg-[#F2EDE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show More Creative Gifts
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
