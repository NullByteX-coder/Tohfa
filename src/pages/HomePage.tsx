import { ArrowRight } from "lucide-react";
import type { PageId } from "../types";
import { EditorialImage } from "../components/EditorialImage";
import { EXPLORE_OCCASIONS, POPULAR_CATEGORIES } from "../data/giftingData";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onStartWithOccasion: (occasion: string) => void;
}

const FEATURED_OCCASION_IDS = ["Birthday", "Anniversary", "Eid", "Graduation"];

export function HomePage({ onNavigate, onStartWithOccasion }: HomePageProps) {
  const featuredOccasions = EXPLORE_OCCASIONS.filter((o) =>
    FEATURED_OCCASION_IDS.includes(o.id)
  );

  return (
    <div className="animate-fade-up">
      {/* Hero Section: Balanced 2-Column Editorial Split */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-4">
              Thoughtful Gifting, Made Personal
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#241F1D]">
              Find a Gift That Speaks from the Heart.
            </h1>
            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.65] text-[#594F4A] max-w-xl">
              Every person is different. Every gift should be too. Let AI help
              you discover something meaningful, personal, and unforgettable.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate("finder")}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Find the Perfect Gift</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("occasions")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full hairline-border text-[#241F1D] text-sm font-medium hover:bg-[#F2EDE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Gift Ideas</span>
              </button>
            </div>

            <p className="mt-8 pt-6 hairline-t text-xs text-[#726761] max-w-md leading-relaxed">
              Curated around personality, relationship, occasion, and realistic
              PKR budgets — paired with handwritten-style note cards.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl overflow-hidden hairline-border bg-[#EFEAE1]">
              <EditorialImage
                theme="gifting"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Occasions */}
      <section className="bg-[#F4EFE7] py-16 lg:py-24 hairline-t hairline-b">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-[38px] font-semibold text-[#241F1D] leading-tight">
                Featured Occasions
              </h2>
              <p className="mt-2 text-[15px] text-[#594F4A] max-w-lg">
                Start from the moment you are celebrating and tailor every detail
                around the person receiving it.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("occasions")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D283A] hover:text-[#531D2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>View all occasions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredOccasions.map((occasion) => (
              <button
                key={occasion.id}
                type="button"
                onClick={() => onStartWithOccasion(occasion.id)}
                className="card-elevated rounded-2xl overflow-hidden text-left group cursor-pointer flex flex-col"
              >
                <EditorialImage
                  theme={occasion.imageTheme}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs text-[#726761]">
                    {occasion.subtitle}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#241F1D] group-hover:text-[#6D283A] transition-colors">
                    {occasion.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#594F4A] leading-relaxed flex-1">
                    {occasion.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#6D283A]">
                    <span>Choose gift ideas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How Tohfaa Works + Why Personalized Gifting Matters */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-[38px] font-semibold text-[#241F1D] leading-tight">
              How Tohfaa Works
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#594F4A] max-w-md">
              A quiet, guided consultation that listens before it suggests —
              giving you ideas that feel considered rather than algorithmic.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("messages")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#6D283A] hover:text-[#531D2B] transition-colors cursor-pointer"
            >
              <span>Try the Gift Message Generator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#241F1D]/10 hairline-t hairline-b">
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-serif text-xl font-semibold text-[#6D283A]">
                01. Share their story
              </span>
              <p className="sm:col-span-8 text-[15px] leading-relaxed text-[#594F4A]">
                Tell us their age, relationship to you, occasion, interests,
                personality traits, and your own personal notes in plain words.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-serif text-xl font-semibold text-[#6D283A]">
                02. Set a PKR budget
              </span>
              <p className="sm:col-span-8 text-[15px] leading-relaxed text-[#594F4A]">
                Choose a suggested range from under PKR 1,000 to PKR 20,000+ or
                enter an exact ceiling so every recommendation stays grounded.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-serif text-xl font-semibold text-[#6D283A]">
                03. Refine &amp; write
              </span>
              <p className="sm:col-span-8 text-[15px] leading-relaxed text-[#594F4A]">
                Receive six distinct recommendations with personalization and
                wrapping notes. Pivot for cheaper, handmade, or more creative
                alternatives, then craft a heartfelt card message.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Gift Categories */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 lg:pb-24">
        <div className="mb-10">
          <h2 className="font-serif text-3xl sm:text-[38px] font-semibold text-[#241F1D] leading-tight">
            Popular Gift Directions
          </h2>
          <p className="mt-2 text-[15px] text-[#594F4A] max-w-xl">
            From handcrafted Pakistani ceramics and Kashmiri weaves to modern
            desk companions and timeless books.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {POPULAR_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => onStartWithOccasion(cat.occasionTarget)}
              className="group text-left cursor-pointer flex flex-col"
            >
              <div className="rounded-2xl overflow-hidden hairline-border bg-[#EFEAE1]">
                <EditorialImage
                  theme={cat.imageTheme}
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#241F1D] group-hover:text-[#6D283A] transition-colors">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#594F4A]">
                {cat.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Why Personalized Gifting Matters + Secondary CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-8">
        <div className="rounded-3xl bg-[#241F1D] text-[#FAF8F4] px-7 py-14 sm:px-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#E3BAC2] tracking-wide mb-3">
              Because the thought truly shows
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] font-semibold leading-[1.12] text-[#FAF8F4]">
              Because the best gifts are not just given; they are thoughtfully chosen.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#D8CEC6] max-w-xl">
              Generic lists treat every birthday or anniversary the same. Tohfaa
              weighs the quiet details—how they spend a Sunday, what makes them
              laugh, and what you want to say—so the gift feels unmistakably meant
              for them.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <button
              type="button"
              onClick={() => onNavigate("finder")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF8F4] text-[#241F1D] text-sm font-medium hover:bg-[#EAE2D6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start Finding a Gift</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#E3BAC2] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read about Tohfaa</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
